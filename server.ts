import express from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI, GenerateVideosOperation } from '@google/genai';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Initialize Gemini API
const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY || '',
  httpOptions: {
    headers: {
      'User-Agent': 'aistudio-build',
    }
  }
});

// Basic fallback data when Shopify isn't connected
const fallbackProducts = [
  {
    id: 'aura-sand-lamp',
    title: 'Aura™ Flowing Sand Art Desk Lamp | Kinetic 3D Landscape Night Light',
    price: '39.99',
    currency: 'GBP',
    description: 'Transform Your Desk Into a Sanctuary.\n\nUnwind and de-stress with the Aura™ Flowing Sand Art Lamp. With every turn, the fine sand slowly cascades, creating a mesmerizing, never-repeating 3D landscape of mountains, valleys, and dunes. Encased in sleek glass and illuminated by a soft LED ring, it is the perfect aesthetic addition to any modern workspace, bedroom, or living room.',
    features: [
      'Stress Relief: Watch the sand fall to instantly calm your mind.',
      'Unique Every Time: No two sandscapes are ever the same.',
      'Premium Build: High-transparency glass and a sturdy, minimalist base.'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1558486012-817176f84c6d?q=80&w=2000&auto=format&fit=crop',
    media: [
      { type: 'image', url: 'https://images.unsplash.com/photo-1558486012-817176f84c6d?q=80&w=2000&auto=format&fit=crop' }
    ],
    affiliateUrl: 'https://amazon.com/s?k=flowing+sand+art',
    badges: ['Best Seller'],
  }
];

// In-memory store for generated videos linked to products (so they persist across reloads in dev)
const productVideos: Record<string, string> = {}; // { productId: videoUri }

// API: Get Products
app.get('/api/products', async (req, res) => {
  // If Shopify config is provided, we would fetch from Shopify API here.
  const shopifyDomain = process.env.SHOPIFY_STORE_DOMAIN;
  const shopifyToken = process.env.SHOPIFY_STOREFRONT_ACCESS_TOKEN;
  
  if (shopifyDomain && shopifyToken) {
    try {
      const shopifyRes = await fetch(`https://${shopifyDomain}/api/2023-10/graphql.json`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'X-Shopify-Storefront-Access-Token': shopifyToken
        },
        body: JSON.stringify({
          query: `
            query {
              products(first: 10) {
                edges {
                  node {
                    id
                    title
                    description
                    images(first: 3) { edges { node { url } } }
                    variants(first: 1) { edges { node { price { amount currencyCode } } } }
                    onlineStoreUrl
                  }
                }
              }
            }
          `
        })
      });
      const data = await shopifyRes.json();
      
      const products = data.data?.products.edges.map((edge: any) => {
        const node = edge.node;
        const imageUrl = node.images.edges[0]?.node.url || '';
        const pid = node.id.split('/').pop() || node.id;
        
        const media = node.images.edges.map((imgEdge: any) => ({
          type: 'image',
          url: imgEdge.node.url
        }));
        
        // Append generated video if we have one
        if (productVideos[pid]) {
          media.push({ type: 'video', url: productVideos[pid] });
        }
        
        return {
          id: pid,
          title: node.title,
          price: node.variants.edges[0]?.node.price.amount || '0.00',
          currency: node.variants.edges[0]?.node.price.currencyCode || 'USD',
          description: node.description,
          features: [],
          imageUrl: imageUrl,
          media: media,
          affiliateUrl: node.onlineStoreUrl || '#',
          badges: []
        };
      });
      return res.json(products);
    } catch (e) {
      console.error('Error fetching from Shopify:', e);
      // fallback
    }
  }

  // Fallback if no Shopify integration
  const productsWithVideos = fallbackProducts.map(p => {
    if (productVideos[p.id]) {
       return { ...p, media: [...(p.media || []), { type: 'video', url: productVideos[p.id] }] };
    }
    return p;
  });
  
  res.json(productsWithVideos);
});

// API: Start Video Generation
app.post('/api/generate-video', async (req, res) => {
  if (!process.env.GEMINI_API_KEY) {
    return res.status(500).json({ error: 'GEMINI_API_KEY is not set' });
  }

  const { productId, prompt, imageUrl } = req.body;
  
  try {
    let imagePayload = undefined;
    
    if (imageUrl) {
      // Fetch the image to send as base64
      const imageRes = await fetch(imageUrl);
      const arrayBuffer = await imageRes.arrayBuffer();
      const buffer = Buffer.from(arrayBuffer);
      const mimeType = imageRes.headers.get('content-type') || 'image/jpeg';
      
      imagePayload = {
        imageBytes: buffer.toString('base64'),
        mimeType
      };
    }

    const operation = await ai.models.generateVideos({
      model: 'veo-3.1-lite-generate-preview',
      prompt: prompt || 'A cinematic, high quality product showcase video, slow smooth panning',
      ...(imagePayload ? { image: imagePayload } : {}),
      config: {
        numberOfVideos: 1,
        resolution: '1080p',
        aspectRatio: '16:9'
      }
    });

    res.json({ operationName: operation.name, productId });
  } catch (error: any) {
    console.error('Video generation error:', error);
    res.status(500).json({ error: error.message });
  }
});

// API: Poll Video Status
app.post('/api/video-status', async (req, res) => {
  try {
    const { operationName } = req.body;
    const op = new GenerateVideosOperation();
    op.name = operationName;
    const updated = await ai.operations.getVideosOperation({ operation: op });
    res.json({ done: updated.done });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

// API: Retrieve Video URL and store mapping
app.post('/api/video-download', async (req, res) => {
  try {
    const { operationName, productId } = req.body;
    const op = new GenerateVideosOperation();
    op.name = operationName;
    const updated = await ai.operations.getVideosOperation({ operation: op });
    
    const uri = updated.response?.generatedVideos?.[0]?.video?.uri;
    if (uri && productId) {
      // Store the video URI locally so we can serve it back in /api/products
      productVideos[productId] = '/api/video-proxy?uri=' + encodeURIComponent(uri);
    }
    
    res.json({ uri: productVideos[productId] || uri });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

// API: Proxy Video (because the raw URI requires the API key)
app.get('/api/video-proxy', async (req, res) => {
  try {
    const uri = req.query.uri as string;
    if (!uri) return res.status(400).send('Missing uri');
    
    const videoRes = await fetch(uri, {
      headers: { 'x-goog-api-key': process.env.GEMINI_API_KEY || '' },
    });
    
    res.setHeader('Content-Type', 'video/mp4');
    
    // Node.js stream piping for Web Streams
    if (videoRes.body) {
      const reader = videoRes.body.getReader();
      while (true) {
        const { done, value } = await reader.read();
        if (done) {
          res.end();
          break;
        }
        res.write(Buffer.from(value));
      }
    } else {
      res.status(500).send('No video body');
    }
  } catch (error: any) {
    res.status(500).send(error.message);
  }
});


async function startServer() {
  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();

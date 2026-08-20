import { Product } from './types';

export const products: Product[] = [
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
      { type: 'image', url: 'https://images.unsplash.com/photo-1558486012-817176f84c6d?q=80&w=2000&auto=format&fit=crop' },
      { type: 'image', url: 'https://images.unsplash.com/photo-1542044801-38d5f4705501?q=80&w=2000&auto=format&fit=crop' },
      { type: 'video', url: 'https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerMeltdowns.mp4' }
    ],
    affiliateUrl: 'https://amazon.com/s?k=flowing+sand+art',
    badges: ['Best Seller'],
  },
  {
    id: 'minimalist-clock',
    title: 'Void™ Minimalist Wall Clock | Silent Sweep Movement',
    price: '45.00',
    currency: 'GBP',
    description: 'A striking statement piece for any minimalist space. The Void™ wall clock removes all unnecessary numbers and markings, focusing purely on form and the silent passage of time.',
    features: [
      'Silent Movement: Completely soundless operation for distraction-free spaces.',
      'Matte Finish: High-quality powder-coated aluminum.',
      'Easy Install: Includes all necessary mounting hardware.'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1563861826100-9cb868fdbe1c?q=80&w=2000&auto=format&fit=crop',
    media: [
      { type: 'image', url: 'https://images.unsplash.com/photo-1563861826100-9cb868fdbe1c?q=80&w=2000&auto=format&fit=crop' },
      { type: 'image', url: 'https://images.unsplash.com/photo-1501162946741-4960f9136458?q=80&w=2000&auto=format&fit=crop' },
      { type: 'video', url: 'https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4' }
    ],
    affiliateUrl: 'https://amazon.com/s?k=minimalist+wall+clock',
  },
  {
    id: 'geometric-planter',
    title: 'Terra™ Geometric Concrete Planter Set',
    price: '28.50',
    currency: 'GBP',
    description: 'Bring a touch of brutalist nature indoors. Hand-poured concrete with geometric faceting, perfect for succulents, cacti, or small air plants.',
    features: [
      'Drainage Hole: Promotes healthy root growth.',
      'Handmade: Each piece has unique textural variations.',
      'Protective Base: Cork bottom prevents scratching surfaces.'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1485955900006-10f4d324d411?q=80&w=2000&auto=format&fit=crop',
    media: [
      { type: 'image', url: 'https://images.unsplash.com/photo-1485955900006-10f4d324d411?q=80&w=2000&auto=format&fit=crop' },
      { type: 'image', url: 'https://images.unsplash.com/photo-1459411552884-841db9b3cc2a?q=80&w=2000&auto=format&fit=crop' },
      { type: 'video', url: 'https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4' }
    ],
    affiliateUrl: 'https://amazon.com/s?k=concrete+planter',
    badges: ['New Arrival'],
  },
  {
    id: 'levitating-bulb',
    title: 'Lumina™ Magnetic Levitating Light Bulb',
    price: '89.99',
    currency: 'GBP',
    description: 'Defy gravity with the Lumina™ levitating bulb. Using magnetic induction, this functional piece of art floats and spins effortlessly in mid-air while casting a warm, ambient glow.',
    features: [
      'Magnetic Levitation: Floats completely unattached.',
      'Wireless Power: Transmits power through the air.',
      'Warm LED: Energy-efficient and lasts for up to 50,000 hours.'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1517999161586-4f35e839211c?q=80&w=2000&auto=format&fit=crop',
    media: [
      { type: 'image', url: 'https://images.unsplash.com/photo-1517999161586-4f35e839211c?q=80&w=2000&auto=format&fit=crop' },
      { type: 'image', url: 'https://images.unsplash.com/photo-1501601983405-7c7cabaa1581?q=80&w=2000&auto=format&fit=crop' },
      { type: 'video', url: 'https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4' }
    ],
    affiliateUrl: 'https://amazon.com/s?k=levitating+light+bulb',
  }
];

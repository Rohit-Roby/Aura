import { Product } from '../types';
import { Heart, Crown, Gem, Shirt, Minus, Plus } from 'lucide-react';
import { useState, useEffect } from 'react';

interface ProductDetailProps {
  product: Product;
}

export function ProductDetail({ product }: ProductDetailProps) {
  const [quantity, setQuantity] = useState(1);
  const [activeMediaIndex, setActiveMediaIndex] = useState(0);

  useEffect(() => {
    setActiveMediaIndex(0);
  }, [product.id]);

  const increase = () => setQuantity(q => q + 1);
  const decrease = () => setQuantity(q => (q > 1 ? q - 1 : 1));

  const formattedDescription = product.description.split('\n\n');
  const mediaList = product.media || [{ type: 'image', url: product.imageUrl }];
  const activeMedia = mediaList[activeMediaIndex] || mediaList[0];

  return (
    <div className="bg-[#F9FAFB] min-h-screen text-[#111827]">
      <div className="max-w-[1600px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 lg:h-[calc(100vh-64px)]">
          
          {/* Left Column: Details */}
          <div className="flex flex-col justify-center px-6 py-12 lg:px-16 xl:px-24">
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-light tracking-tight mb-4 leading-tight">
              {product.title}
            </h1>
            
            <p className="text-xl font-medium text-gray-600 mb-8">
              {product.currency === 'GBP' ? '£' : '$'}{product.price} {product.currency}
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mb-3">
              {/* Quantity Selector */}
              <div className="flex items-center justify-between border border-gray-200 rounded-none px-4 py-3 sm:w-32 bg-white">
                <button onClick={decrease} className="text-gray-500 hover:text-black transition-colors focus:outline-none">
                  <Minus className="h-4 w-4" />
                </button>
                <span className="text-sm font-medium">{quantity}</span>
                <button onClick={increase} className="text-gray-500 hover:text-black transition-colors focus:outline-none">
                  <Plus className="h-4 w-4" />
                </button>
              </div>

              {/* Add to Cart / Primary CTA */}
              <button 
                className="flex-1 border border-gray-300 hover:border-black rounded-none py-3 px-6 flex items-center justify-center text-xs font-semibold uppercase tracking-widest text-black bg-white transition-colors"
                onClick={() => window.open(product.affiliateUrl, '_blank')}
              >
                View on Amazon
              </button>

              {/* Shop Pay Button */}
              <button 
                className="flex-1 bg-black hover:bg-gray-800 text-white rounded-none py-3 px-6 flex items-center justify-center text-xs font-semibold uppercase tracking-widest transition-colors"
                onClick={() => window.open(product.affiliateUrl, '_blank')}
              >
                Buy with <span className="font-bold ml-1 tracking-tighter text-lg leading-none lowercase">shop</span>
              </button>
            </div>
            
            <div className="flex justify-center sm:justify-end mb-10">
              <a href={product.affiliateUrl} target="_blank" rel="noreferrer" className="text-xs text-gray-400 underline underline-offset-2 hover:text-gray-600 transition-colors">
                More payment options
              </a>
            </div>

            <div className="prose max-w-none">
              {formattedDescription.map((paragraph, idx) => (
                <p key={idx} className={idx === 0 ? "font-semibold text-black mb-4" : "text-gray-600 text-sm md:text-base leading-relaxed mb-4"}>
                  {paragraph}
                </p>
              ))}
              
              <ul className="text-gray-600 text-sm md:text-base leading-relaxed space-y-2 mt-4 list-disc pl-5">
                {product.features.map((feature, idx) => {
                  const colonIndex = feature.indexOf(':');
                  if (colonIndex > -1) {
                    const boldPart = feature.substring(0, colonIndex + 1);
                    const rest = feature.substring(colonIndex + 1);
                    return (
                      <li key={idx}>
                        <span className="font-semibold text-black">{boldPart}</span>{rest}
                      </li>
                    );
                  }
                  return <li key={idx}>{feature}</li>;
                })}
              </ul>
            </div>

            {/* Features Row */}
            <div className="grid grid-cols-4 gap-2 mt-12 pt-8 border-t border-gray-200">
              <div className="flex flex-col items-center text-center px-2">
                <Heart className="h-6 w-6 text-gray-400 mb-3 stroke-[1.5]" />
                <span className="text-[10px] md:text-xs font-semibold tracking-wider text-gray-500 uppercase">Made with care</span>
              </div>
              <div className="flex flex-col items-center text-center px-2 border-l border-gray-200">
                <Crown className="h-6 w-6 text-gray-400 mb-3 stroke-[1.5]" />
                <span className="text-[10px] md:text-xs font-semibold tracking-wider text-gray-500 uppercase">Heirloom quality</span>
              </div>
              <div className="flex flex-col items-center text-center px-2 border-l border-gray-200">
                <Gem className="h-6 w-6 text-gray-400 mb-3 stroke-[1.5]" />
                <span className="text-[10px] md:text-xs font-semibold tracking-wider text-gray-500 uppercase">Premium materials</span>
              </div>
              <div className="flex flex-col items-center text-center px-2 border-l border-gray-200">
                <Shirt className="h-6 w-6 text-gray-400 mb-3 stroke-[1.5]" />
                <span className="text-[10px] md:text-xs font-semibold tracking-wider text-gray-500 uppercase">Classic styling</span>
              </div>
            </div>

          </div>

          {/* Right Column: Media */}
          <div className="flex flex-col h-[50vh] lg:h-full w-full border-t lg:border-t-0 lg:border-l border-gray-100 bg-white">
            <div className="relative flex-1 flex items-center justify-center p-8 lg:p-16 min-h-[40vh]">
              {activeMedia.type === 'video' ? (
                <video 
                  src={activeMedia.url} 
                  autoPlay 
                  loop 
                  muted 
                  playsInline
                  className="w-full h-full object-contain max-h-[800px]"
                />
              ) : (
                <img 
                  src={activeMedia.url} 
                  alt={product.title}
                  className="w-full h-full object-contain max-h-[800px]"
                />
              )}
            </div>
            
            {/* Thumbnails */}
            {mediaList.length > 1 && (
              <div className="flex gap-4 p-4 lg:p-6 overflow-x-auto border-t border-gray-100 bg-gray-50/50 shrink-0">
                {mediaList.map((media, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveMediaIndex(idx)}
                    className={`relative flex-shrink-0 w-16 h-16 sm:w-20 sm:h-20 overflow-hidden transition-all duration-200 ${
                      activeMediaIndex === idx ? 'ring-2 ring-black ring-offset-2' : 'hover:opacity-75'
                    }`}
                  >
                    {media.type === 'video' ? (
                       <div className="w-full h-full bg-gray-200 flex flex-col items-center justify-center border border-gray-200">
                         <div className="w-6 h-6 sm:w-8 sm:h-8 rounded-full bg-black/10 flex items-center justify-center mb-1">
                           <div className="w-0 h-0 border-t-[3px] border-t-transparent border-l-[5px] border-l-black border-b-[3px] border-b-transparent ml-1"></div>
                         </div>
                         <span className="text-[8px] sm:text-[9px] font-bold uppercase tracking-wider text-black">Video</span>
                       </div>
                    ) : (
                       <img src={media.url} className="w-full h-full object-cover border border-gray-200" alt={`Thumbnail ${idx + 1}`} />
                    )}
                  </button>
                ))}
              </div>
            )}
          </div>

        </div>
      </div>
    </div>
  );
}

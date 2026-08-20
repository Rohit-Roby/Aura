import { Product } from '../types';

interface ProductCardProps {
  product: Product;
  onClick: (id: string) => void;
}

export function ProductCard({ product, onClick }: ProductCardProps) {
  return (
    <div 
      className="group cursor-pointer flex flex-col bg-white border border-gray-100 p-4 sm:p-6"
      onClick={() => onClick(product.id)}
    >
      <div className="relative aspect-square overflow-hidden bg-[#F3F4F6] mb-4 flex items-center justify-center">
        {product.badges && product.badges.length > 0 && (
          <div className="absolute top-2 right-2 z-10 flex gap-2">
            {product.badges.map((badge, idx) => (
              <span key={idx} className="bg-white px-2 py-1 text-[9px] font-bold uppercase tracking-tighter border border-gray-100">
                {badge}
              </span>
            ))}
          </div>
        )}
        <img
          src={product.imageUrl}
          alt={product.title}
          className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-colors duration-300" />
      </div>
      
      <div className="flex flex-col flex-grow">
        <h3 className="text-xs font-medium text-black truncate mb-1">
          {product.title}
        </h3>
        <p className="mt-auto text-xs font-medium text-gray-500">
          {product.currency === 'GBP' ? '£' : '$'}{product.price} {product.currency}
        </p>
        <a 
          href={product.affiliateUrl} 
          target="_blank" 
          rel="noreferrer" 
          className="mt-2 text-[10px] font-bold uppercase tracking-wider text-blue-600 hover:underline inline-block"
          onClick={(e) => e.stopPropagation()}
        >
          Shop on Amazon &rarr;
        </a>
      </div>
    </div>
  );
}

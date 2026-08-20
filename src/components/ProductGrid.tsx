import { Product } from '../types';
import { ProductCard } from './ProductCard';

interface ProductGridProps {
  title: string;
  products: Product[];
  onProductClick: (id: string) => void;
}

export function ProductGrid({ title, products, onProductClick }: ProductGridProps) {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24 bg-[#F9FAFB]">
      <div className="flex justify-between items-end mb-10">
        <h2 className="text-2xl md:text-3xl font-medium text-black tracking-tight">{title}</h2>
        <a href="#" className="text-xs font-medium text-black hover:text-gray-600 transition-colors border-b border-black pb-0.5">
          View all
        </a>
      </div>
      
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-6 gap-y-10 sm:gap-x-8">
        {products.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            onClick={onProductClick}
          />
        ))}
      </div>
    </section>
  );
}

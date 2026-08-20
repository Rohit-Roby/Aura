import { useState, useEffect, useRef } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ProductGrid } from './components/ProductGrid';
import { ProductDetail } from './components/ProductDetail';
import { products } from './data';
import { Product } from './types';

export default function App() {
  const [currentProductId, setCurrentProductId] = useState<string | null>(null);
  const productsRef = useRef<HTMLDivElement>(null);
  
  const [recentlyViewedIds, setRecentlyViewedIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('recentlyViewed');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // Scroll to top when view changes
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [currentProductId]);

  useEffect(() => {
    if (currentProductId) {
      setRecentlyViewedIds(prev => {
        const filtered = prev.filter(id => id !== currentProductId);
        const updated = [currentProductId, ...filtered].slice(0, 4);
        localStorage.setItem('recentlyViewed', JSON.stringify(updated));
        return updated;
      });
    }
  }, [currentProductId]);

  const scrollToProducts = () => {
    productsRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const currentProduct = currentProductId 
    ? products.find(p => p.id === currentProductId) 
    : null;
    
  const recentlyViewedProducts = recentlyViewedIds
    .filter(id => id !== currentProductId)
    .map(id => products.find(p => p.id === id))
    .filter((p): p is Product => p !== undefined);

  return (
    <div className="min-h-screen bg-[#F9FAFB] font-sans text-[#111827]">
      <Navbar onGoHome={() => setCurrentProductId(null)} />
      
      <main>
        {currentProduct ? (
          <>
            <ProductDetail product={currentProduct} />
            {recentlyViewedProducts.length > 0 && (
              <div className="border-t border-gray-200">
                <ProductGrid 
                  title="Recently Viewed" 
                  products={recentlyViewedProducts} 
                  onProductClick={(id) => setCurrentProductId(id)} 
                />
              </div>
            )}
          </>
        ) : (
          <>
            <Hero onShopClick={scrollToProducts} />
            <div ref={productsRef}>
              <ProductGrid 
                title="Featured Collection" 
                products={products} 
                onProductClick={(id) => setCurrentProductId(id)} 
              />
            </div>
          </>
        )}
      </main>

      {/* Simple Footer */}
      {!currentProduct && (
        <footer className="mt-auto py-8 px-4 sm:px-6 lg:px-8 bg-white border-t border-gray-100 flex flex-col sm:flex-row justify-between items-center shrink-0">
          <p className="text-[10px] sm:text-xs text-gray-400">© {new Date().getFullYear()} Aesthetica Curated. Affiliate partner of Amazon.</p>
          <div className="flex gap-6 mt-4 sm:mt-0 text-[10px] sm:text-xs uppercase tracking-widest font-bold text-gray-500">
            <a href="#" className="hover:text-black transition-colors">Shipping</a>
            <a href="#" className="hover:text-black transition-colors">Returns</a>
            <a href="#" className="hover:text-black transition-colors">Contact</a>
          </div>
        </footer>
      )}
    </div>
  );
}

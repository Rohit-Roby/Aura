import { ArrowRight } from 'lucide-react';

interface HeroProps {
  onShopClick?: () => void;
}

export function Hero({ onShopClick }: HeroProps) {
  return (
    <div className="relative overflow-hidden bg-[#E5E7EB]">
      {/* Background Image/Overlay */}
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1616046229478-9901c5536a45?q=80&w=2000&auto=format&fit=crop"
          alt="Aesthetic interior"
          className="w-full h-full object-cover opacity-30 mix-blend-multiply"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-white/80 via-white/40 to-transparent" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 lg:py-32 flex flex-col items-center text-center">
        <span className="text-[10px] uppercase tracking-[0.2em] text-gray-500 font-bold mb-4 block">Curated Essentials</span>
        <h1 className="text-4xl md:text-5xl lg:text-7xl font-light tracking-tight text-black mb-6">
          Enhance your space <br className="hidden md:block" />
          <span className="italic font-medium">with minimal design.</span>
        </h1>
        <p className="mt-4 max-w-2xl text-lg md:text-xl text-gray-700 mb-10">
          Discover a collection of premium, aesthetic products designed to elevate your everyday spaces. Hand-selected for quality and style.
        </p>
        <div className="flex flex-col sm:flex-row gap-4">
          <button 
            onClick={onShopClick}
            className="inline-flex justify-center items-center px-8 py-3.5 border border-transparent text-xs font-semibold uppercase tracking-widest text-white bg-black hover:bg-gray-800 transition-colors duration-200"
          >
            Shop Collection
          </button>
          <button 
            onClick={onShopClick}
            className="inline-flex justify-center items-center px-8 py-3.5 border border-gray-300 text-xs font-semibold uppercase tracking-widest text-black bg-white hover:bg-gray-50 transition-colors duration-200"
          >
            View Bestsellers
            <ArrowRight className="ml-2 -mr-1 h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
}

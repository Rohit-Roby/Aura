import { Search, User, ShoppingBag, Menu, X } from 'lucide-react';
import { useState } from 'react';

interface NavbarProps {
  onGoHome: () => void;
}

export function Navbar({ onGoHome }: NavbarProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  return (
    <nav className="sticky top-0 z-50 w-full bg-white border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex-shrink-0 cursor-pointer" onClick={onGoHome}>
            <span className="text-black font-bold text-xl tracking-tighter uppercase">Aura™.</span>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-8">
              <a href="#" onClick={(e) => { e.preventDefault(); onGoHome(); }} className="text-black hover:text-black px-3 py-2 text-sm font-medium transition-colors">Home</a>
              <a href="#" className="text-gray-500 hover:text-black px-3 py-2 text-sm font-medium transition-colors">Shop</a>
              <a href="#" className="text-gray-500 hover:text-black px-3 py-2 text-sm font-medium transition-colors">Collections</a>
              <a href="#" className="text-gray-500 hover:text-black px-3 py-2 text-sm font-medium transition-colors">Journal</a>
            </div>
          </div>

          {/* Search and Icons */}
          <div className="hidden md:flex items-center gap-6">
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Search className="h-4 w-4 text-gray-400" />
              </div>
              <input
                type="text"
                placeholder="Search aesthetic essentials..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="bg-gray-50 border border-gray-200 text-sm rounded-full text-black focus:ring-1 focus:ring-black focus:border-transparent block w-full pl-10 p-2 transition-all duration-300 focus:w-64 w-48"
              />
            </div>
            
            <button className="text-gray-600 hover:text-black transition-colors">
              <User className="h-5 w-5" />
            </button>
            <button className="text-gray-600 hover:text-black transition-colors relative">
              <ShoppingBag className="h-5 w-5" />
              <span className="absolute -top-1 -right-1 bg-black text-white text-[10px] font-bold w-4 h-4 flex items-center justify-center rounded-full">
                0
              </span>
            </button>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center gap-4">
            <button className="text-gray-600 hover:text-black transition-colors relative">
              <ShoppingBag className="h-5 w-5" />
            </button>
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="text-gray-600 hover:text-black focus:outline-none"
            >
              {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-white border-b border-gray-100">
          <div className="px-4 pt-2 pb-4 space-y-3">
            <div className="relative mb-4">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Search className="h-4 w-4 text-gray-400" />
              </div>
              <input
                type="text"
                placeholder="Search..."
                className="bg-gray-50 border border-gray-200 text-sm rounded-full text-black focus:ring-1 focus:ring-black focus:border-transparent block w-full pl-10 p-2.5"
              />
            </div>
            <a href="#" onClick={(e) => { e.preventDefault(); onGoHome(); setIsMobileMenuOpen(false); }} className="text-black block px-3 py-2 rounded-md text-base font-medium">Home</a>
            <a href="#" className="text-gray-500 block px-3 py-2 rounded-md text-base font-medium">Shop</a>
            <a href="#" className="text-gray-500 block px-3 py-2 rounded-md text-base font-medium">Collections</a>
            <a href="#" className="text-gray-500 block px-3 py-2 rounded-md text-base font-medium">Journal</a>
            <div className="pt-2 border-t border-gray-100">
              <a href="#" className="text-gray-500 flex items-center px-3 py-2 rounded-md text-base font-medium">
                <User className="h-5 w-5 mr-3" />
                Account
              </a>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}

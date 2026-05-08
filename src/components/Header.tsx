import React, { useState } from 'react';
import { ShoppingBag, Menu, X } from 'lucide-react';

export function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const links = ['Início', 'Pedidos', 'Perfil'];

  return (
    <header className="sticky top-0 z-50 bg-bakery-bg/95 backdrop-blur-sm border-b border-bakery-border">
      <div className="max-w-7xl mx-auto px-6 max-sm:px-4 h-[84px] flex items-center justify-between">
        
        {/* Logo */}
        <a href="#" className="font-serif text-2xl font-semibold tracking-tight text-bakery-dark">
          SWEET GRUN.
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex flex-1 justify-center items-center space-x-12">
          {links.map((link) => (
            <a 
              key={link} 
              href={`#${link.toLowerCase().replace('í', 'i')}`}
              className="text-[16px] font-bold text-bakery-body hover:text-bakery-dark relative group transition-colors uppercase tracking-wider"
            >
              {link}
              <span className="absolute -bottom-2 left-0 w-0 h-[2px] bg-bakery-dark transition-all duration-300 group-hover:w-full"></span>
            </a>
          ))}
        </nav>

        {/* Right Actions */}
        <div className="hidden lg:flex items-center space-x-5">
          <button className="flex items-center space-x-2 text-[15px] font-bold text-bakery-body hover:text-bakery-dark uppercase tracking-wider transition-colors" aria-label="Cart">
            <ShoppingBag className="w-5 h-5" />
            <span>CARRINHO</span>
          </button>
          <button className="bg-bakery-cta text-bakery-light px-6 py-3 text-[15px] font-semibold hover:bg-bakery-cta-hover transition-colors">
            Order Now
          </button>
        </div>

        {/* Mobile Menu Button */}
        <div className="flex items-center space-x-4 lg:hidden">
          <button className="flex items-center space-x-1.5 text-[13px] font-bold text-bakery-body uppercase" aria-label="Cart">
            <ShoppingBag className="w-5 h-5" />
            <span>CARRINHO</span>
          </button>
          <button 
            className="flex items-center space-x-1.5 text-[13px] font-bold text-bakery-dark uppercase"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? (
              <>
                <X className="w-5 h-5" />
                <span>FECHAR</span>
              </>
            ) : (
              <>
                <Menu className="w-5 h-5" />
                <span>MENU</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="lg:hidden absolute top-[84px] left-0 w-full bg-bakery-bg border-b border-bakery-border shadow-lg py-6 px-6 flex flex-col space-y-4">
          {links.map((link) => (
            <a 
              key={link} 
              href={`#${link.toLowerCase().replace('í', 'i')}`}
              className="text-lg font-bold text-bakery-dark border-b border-transparent hover:border-bakery-border pb-2 uppercase tracking-wide"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              {link}
            </a>
          ))}
          <button className="mt-4 bg-bakery-cta text-bakery-light px-6 py-4 text-base font-semibold text-center hover:bg-bakery-cta-hover transition-colors w-full">
            Order Now
          </button>
        </div>
      )}
    </header>
  );
}

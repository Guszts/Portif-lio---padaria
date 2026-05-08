import React from 'react';

export function Footer() {
  return (
    <footer className="bg-bakery-bg border-t border-bakery-border pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-6 max-sm:px-4">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          <div className="lg:pr-8">
            <span className="font-serif text-2xl font-semibold tracking-tight text-bakery-dark block mb-4">
              SWEET GRUN.
            </span>
            <p className="text-[15px] text-bakery-muted leading-relaxed">
              Handcrafted breads, pastries, and sweet goods baked daily in our kitchen. From our oven to your hands.
            </p>
          </div>

          <div>
            <h4 className="text-[12px] font-bold uppercase tracking-widest text-bakery-dark mb-6">Quick Links</h4>
            <ul className="space-y-4">
              <li><a href="#" className="text-[15px] text-bakery-body hover:text-bakery-cta transition-colors">Home</a></li>
              <li><a href="#about" className="text-[15px] text-bakery-body hover:text-bakery-cta transition-colors">About</a></li>
              <li><a href="#bakery" className="text-[15px] text-bakery-body hover:text-bakery-cta transition-colors">Bakery</a></li>
              <li><a href="#gallery" className="text-[15px] text-bakery-body hover:text-bakery-cta transition-colors">Gallery</a></li>
              <li><a href="#" className="text-[15px] text-bakery-body hover:text-bakery-cta transition-colors">FAQ</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-[12px] font-bold uppercase tracking-widest text-bakery-dark mb-6">Help</h4>
            <ul className="space-y-4">
              <li><a href="#" className="text-[15px] text-bakery-body hover:text-bakery-cta transition-colors">Order Info</a></li>
              <li><a href="#" className="text-[15px] text-bakery-body hover:text-bakery-cta transition-colors">Pickup Policy</a></li>
              <li><a href="#" className="text-[15px] text-bakery-body hover:text-bakery-cta transition-colors">Contact</a></li>
              <li><a href="#" className="text-[15px] text-bakery-body hover:text-bakery-cta transition-colors">Terms of Service</a></li>
              <li><a href="#" className="text-[15px] text-bakery-body hover:text-bakery-cta transition-colors">Privacy Policy</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-[12px] font-bold uppercase tracking-widest text-bakery-dark mb-6">Contact</h4>
            <ul className="space-y-4">
              <li className="text-[15px] text-bakery-body">128 Artisan Way, Portland</li>
              <li className="text-[15px] text-bakery-body">hello@sweetgrun.com</li>
              <li className="text-[15px] text-bakery-body">(503) 555-0198</li>
            </ul>
          </div>

        </div>

        <div className="flex flex-col md:flex-row items-center justify-between border-t border-bakery-border pt-8">
          <p className="text-[14px] text-bakery-muted mb-4 md:mb-0">
            © {new Date().getFullYear()} Sweet Grun Bakery. All rights reserved.
          </p>
          <div className="flex items-center space-x-6">
            <a href="#" className="text-[13px] font-bold tracking-wider uppercase text-bakery-muted hover:text-bakery-dark transition-colors">
              Instagram
            </a>
            <a href="#" className="text-[13px] font-bold tracking-wider uppercase text-bakery-muted hover:text-bakery-dark transition-colors">
              Facebook
            </a>
            <a href="#" className="text-[13px] font-bold tracking-wider uppercase text-bakery-muted hover:text-bakery-dark transition-colors">
              Twitter
            </a>
          </div>
        </div>

      </div>
    </footer>
  );
}

import React from 'react';
import { motion } from 'motion/react';

export function Hero() {
  return (
    <section className="relative w-full overflow-hidden bg-bakery-bg pb-16 md:pb-24">
      {/* Full width Banner Image */}
      <div className="w-full h-[50vh] min-h-[400px] md:h-[70vh] relative mb-16 md:mb-24">
        <img 
          src="https://vcosjojrcnofamjqatgg.supabase.co/storage/v1/object/public/media/1778218109306-k1e1kc-F6Cw6.jpg" 
          alt="Artisan Bakery" 
          className="w-full h-full object-cover" 
        />
        <div className="absolute inset-0 bg-black/40"></div>
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
          >
            <span className="uppercase text-[12px] md:text-[14px] font-bold tracking-[0.2em] text-white/90 mb-4 block">
              Welcome to Sweet Grun
            </span>
            <h1 className="font-serif text-[48px] leading-[1.1] md:text-[72px] lg:text-[88px] text-white mb-8 tracking-tight drop-shadow-xl uppercase">
              Freshly Baked <br className="hidden sm:block" /> Every Morning
            </h1>
            <button className="bg-bakery-cta text-white px-10 py-5 text-[16px] md:text-[18px] font-bold hover:bg-bakery-cta-hover transition-colors rounded-sm shadow-xl tracking-wide uppercase">
              Order Online
            </button>
          </motion.div>
        </div>
      </div>

      {/* Original Editorial Grid below the banner */}
      <div className="max-w-7xl mx-auto px-6 max-sm:px-4">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
          
          {/* Left Column - Text Content */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="lg:col-span-5 flex flex-col justify-center order-2 lg:order-1"
          >
            <div className="flex items-center space-x-2 mb-6">
              <span className="uppercase text-[12px] font-semibold tracking-widest text-bakery-muted">
                The gold standard in artisan baking
              </span>
            </div>
            
            <h2 className="font-serif text-[38px] leading-[1.1] md:text-[48px] lg:text-[56px] text-bakery-dark uppercase tracking-tight mb-6">
              Baked to <br className="hidden md:block"/> delight, served <br className="hidden md:block"/> with love
            </h2>
            
            <p className="text-lg md:text-[18px] text-bakery-body leading-relaxed max-w-md mb-10">
              From oven to heart—handcrafted pastries, breads, and treats made daily with slow care and premium ingredients.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center space-y-4 sm:space-y-0 sm:space-x-4 mb-14">
              <button className="w-full sm:w-auto bg-bakery-cta text-bakery-light px-8 py-4 text-[16px] font-semibold hover:bg-bakery-cta-hover transition-colors">
                Grab a Bite
              </button>
              <button className="w-full sm:w-auto border border-bakery-dark text-bakery-dark px-8 py-4 text-[16px] font-semibold hover:bg-bakery-dark hover:text-bakery-light transition-colors">
                View Menu
              </button>
            </div>

            {/* Mini Row */}
            <div className="flex items-center space-x-6 pt-6 border-t border-bakery-border">
              <button className="flex items-center space-x-3 group">
                <span className="text-[14px] font-medium text-bakery-dark group-hover:underline">Explore Our Story</span>
              </button>
              <div className="w-[1px] h-10 bg-bakery-border"></div>
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 rounded-full overflow-hidden shrink-0 border border-bakery-border">
                <img src="https://vcosjojrcnofamjqatgg.supabase.co/storage/v1/object/public/media/1778218108150-xgotmr-vf3sH.jpg" className="w-full h-full object-cover" alt="Chocolate Bliss" />
                </div>
                <div className="flex flex-col">
                  <span className="text-[13px] font-medium text-bakery-dark">Featured Piece</span>
                  <span className="text-[12px] text-bakery-muted">Chocolate Bliss</span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Center Column - Large Image */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="lg:col-span-4 order-1 lg:order-2"
          >
            <div className="bg-bakery-peach p-6 md:p-8 h-full min-h-[500px] flex items-center justify-center relative overflow-hidden group">
              <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent"></div>
              <img 
                src="https://vcosjojrcnofamjqatgg.supabase.co/storage/v1/object/public/media/1778218105950-syhzgx-xxbl6.jpg" 
                alt="Fresh Croissants" 
                className="w-full h-full object-cover shadow-2xl relative z-10 transition-transform duration-700 group-hover:scale-105"
              />
            </div>
          </motion.div>

          {/* Right Column - Stacked Content */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
            className="lg:col-span-3 flex flex-col space-y-6 lg:space-y-8 order-3"
          >
            {/* Chef Card */}
            <div className="bg-bakery-sec p-8 border border-bakery-border flex flex-col items-center text-center">
              <div className="w-24 h-24 rounded-full overflow-hidden mb-5 border-2 border-bakery-bg">
                <img src="https://images.unsplash.com/photo-1578985545062-69928b1d9587?q=80&w=400&fit=crop" alt="Head Chef" className="w-full h-full object-cover"/>
              </div>
              <h3 className="font-serif text-2xl italic text-bakery-dark mb-1">Elias Vance</h3>
              <span className="uppercase text-[11px] font-bold tracking-widest text-bakery-cta mb-4">Founder & Head Baker</span>
              <p className="text-[14px] text-bakery-muted leading-relaxed">
                "Baking with patience, precision, and heart."
              </p>
            </div>

            {/* Fresh Baked Card */}
            <div className="bg-bakery-panel p-8 border border-bakery-border flex-grow flex flex-col justify-end relative overflow-hidden group">
              <div className="absolute inset-0 z-0">
                <img src="https://vcosjojrcnofamjqatgg.supabase.co/storage/v1/object/public/media/1778218109306-k1e1kc-F6Cw6.jpg" alt="Bread Basket" className="w-full h-full object-cover opacity-30 transition-transform duration-700 group-hover:scale-105"/>
                <div className="absolute inset-0 bg-gradient-to-t from-bakery-panel to-bakery-panel/60"></div>
              </div>
              <div className="relative z-10">
                <h3 className="font-serif text-2xl text-bakery-dark mb-2">Freshly Baked<br/>Every Day</h3>
                <p className="text-[14px] text-bakery-body">
                  Hot from the oven, straight to your hands.<br/> Experience the difference.
                </p>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}

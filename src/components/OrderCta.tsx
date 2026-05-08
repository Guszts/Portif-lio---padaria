import React from 'react';
import { motion } from 'motion/react';

export function OrderCta() {
  return (
    <section className="bg-bakery-bg py-20 md:py-32" id="order">
      <div className="max-w-7xl mx-auto px-6 max-sm:px-4">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="bg-bakery-peach border border-bakery-border p-12 md:p-24 text-center relative overflow-hidden"
        >
          
          {/* Decorative faint background image element */}
          <div className="absolute inset-0 opacity-10 pointer-events-none mix-blend-multiply">
            <img src="https://vcosjojrcnofamjqatgg.supabase.co/storage/v1/object/public/media/1778218109306-k1e1kc-F6Cw6.jpg" alt="" className="w-full h-full object-cover"/>
          </div>

          <div className="relative z-10 max-w-2xl mx-auto">
            <h2 className="font-serif text-[40px] md:text-[56px] leading-[1.1] text-bakery-dark mb-6">
              Ready for Something Fresh?
            </h2>
            <p className="text-[16px] md:text-[18px] text-bakery-body mb-10">
              Order your favorites today and enjoy handcrafted bakery goodness made with care.
            </p>
            
            <div className="flex flex-col sm:flex-row justify-center items-center space-y-4 sm:space-y-0 sm:space-x-4">
              <button className="w-full sm:w-auto bg-bakery-cta text-bakery-light px-8 py-4 text-[16px] font-semibold hover:bg-bakery-cta-hover transition-colors">
                Order Now
              </button>
              <button className="w-full sm:w-auto border border-bakery-dark bg-transparent text-bakery-dark px-8 py-4 text-[16px] font-semibold hover:bg-bakery-dark hover:text-bakery-light transition-colors">
                View Full Menu
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

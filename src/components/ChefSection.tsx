import React from 'react';
import { motion } from 'motion/react';

export function ChefSection() {
  return (
    <section className="bg-bakery-bg py-20 md:py-32">
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8 }}
        className="max-w-4xl mx-auto px-6 max-sm:px-4 text-center"
      >
        
        <div className="w-32 h-32 md:w-40 md:h-40 mx-auto rounded-full overflow-hidden mb-8 border-4 border-bakery-sec shadow-sm relative">
          <img src="https://images.unsplash.com/photo-1578985545062-69928b1d9587?q=80&w=400&fit=crop" alt="Founder & Head Baker" className="w-full h-full object-cover"/>
        </div>

        <h2 className="font-serif text-[40px] md:text-[52px] text-bakery-dark mb-2">Meet the Baker</h2>
        <span className="uppercase text-[13px] font-bold tracking-widest text-bakery-cta mb-10 block">
          Founder & Head Baker
        </span>

        <div className="space-y-6 text-[16px] md:text-[20px] text-bakery-body leading-relaxed mb-12">
          <p>
            "Our kitchen is built around patience, consistency, and respect for the baking process. We believe the best pastries are not rushed, and the best flavors come from care."
          </p>
          <p>
            "When you hold a warm loaf in your hands, you are holding 48 hours of preparation, fermentation, and careful attention. That's the difference you can taste."
          </p>
        </div>

        <div className="flex justify-center">
          <span className="font-serif italic text-4xl text-bakery-dark opacity-80">Elias Vance</span>
        </div>

      </motion.div>
    </section>
  );
}

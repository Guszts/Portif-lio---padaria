import React from 'react';
import { motion } from 'motion/react';

export function BrandStory() {
  return (
    <section className="bg-bakery-sec border-y border-bakery-border py-20 md:py-32" id="about">
      <div className="max-w-7xl mx-auto px-6 max-sm:px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          
          {/* Image */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="relative group overflow-hidden border border-bakery-border"
          >
            <div className="absolute inset-0 bg-bakery-dark/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-10"></div>
            <img 
              src="https://images.unsplash.com/photo-1542691457-cbe4df041eb2?q=80&w=1000&fit=crop" 
              alt="Baker making dough" 
              className="w-full h-auto object-cover transform transition-transform duration-1000 group-hover:scale-105"
            />
          </motion.div>

          {/* Text Content */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
            className="flex flex-col justify-center"
          >
            <span className="uppercase text-[13px] font-semibold tracking-widest text-bakery-cta mb-6">
              Our Story
            </span>
            <h2 className="font-serif text-[40px] md:text-[50px] lg:text-[56px] leading-[1.1] text-bakery-dark mb-8">
              Patience in Every Step, <br/> Craft in Every Bite
            </h2>
            
            <div className="space-y-6 text-[16px] md:text-[18px] text-bakery-body leading-relaxed mb-10">
              <p>
                We believe great baking begins long before the oven. It starts with slower mornings, better ingredients, practiced hands, and a love for the details most people never see. Every loaf, pastry, and cookie is prepared in small batches to preserve flavor, texture, and care.
              </p>
              <p>
                Our bakery was built around the idea that simple things, when made well, become unforgettable. From flaky croissants to rich cookies and rustic breads, each piece is crafted to feel comforting, beautiful, and genuinely handmade.
              </p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 mb-12 py-8 border-y border-bakery-border">
              <div className="flex flex-col">
                <span className="font-serif text-3xl text-bakery-dark mb-1">10+</span>
                <span className="text-[13px] uppercase tracking-wider text-bakery-muted">Years of Baking</span>
              </div>
              <div className="flex flex-col">
                <span className="font-serif text-3xl text-bakery-dark mb-1">40+</span>
                <span className="text-[13px] uppercase tracking-wider text-bakery-muted">Signature Recipes</span>
              </div>
              <div className="flex flex-col">
                <span className="font-serif text-3xl text-bakery-dark mb-1">Daily</span>
                <span className="text-[13px] uppercase tracking-wider text-bakery-muted">Baked Fresh</span>
              </div>
            </div>

            <div>
              <button className="border border-bakery-dark text-bakery-dark px-8 py-4 text-[15px] font-semibold hover:bg-bakery-dark hover:text-bakery-light transition-colors">
                Read Full Story
              </button>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}

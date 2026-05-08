import React from 'react';
import { motion } from 'motion/react';

export function Craftsmanship() {
  const steps = [
    {
      title: "Ingredient Selection",
      desc: "We source high-quality butter, flour, chocolate, and seasonal ingredients to preserve taste and texture."
    },
    {
      title: "Small Batch Preparation",
      desc: "Each recipe is made in smaller quantities for better control, consistency, and freshness."
    },
    {
      title: "Daily Baking",
      desc: "Our ovens start early, ensuring every pastry and loaf reaches the counter at its best."
    }
  ];

  return (
    <section className="bg-bakery-dark text-bakery-bg py-20 md:py-32">
      <div className="max-w-7xl mx-auto px-6 max-sm:px-4">
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 mb-20 lg:mb-32">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
          >
            <span className="uppercase text-[13px] font-semibold tracking-widest text-bakery-warm mb-6 block">
              Craftsmanship
            </span>
            <h2 className="font-serif text-[40px] md:text-[50px] lg:text-[56px] leading-[1.1] text-bakery-light mb-8">
              Slow Craft Honors <br/>Flavor in Every Loaf
            </h2>
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex items-center"
          >
            <p className="text-[16px] md:text-[18px] text-bakery-sec/80 leading-relaxed max-w-lg">
              The secret to exceptional baking isn't a secret at all—it's simply taking the time to do things right, completely ignoring shortcuts, and preserving the integrity of the ingredients.
            </p>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 border-t border-bakery-border/20 pt-16">
          {steps.map((step, idx) => (
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: 0.1 * idx }}
              key={idx} 
              className="flex flex-col"
            >
              <div className="w-12 h-12 rounded-full border border-bakery-border/30 flex items-center justify-center mb-8 text-bakery-warm font-serif text-2xl">
                {idx + 1}
              </div>
              <h3 className="font-serif text-2xl text-bakery-light mb-4">{step.title}</h3>
              <p className="text-[15px] text-bakery-sec/70 leading-relaxed">
                {step.desc}
              </p>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}

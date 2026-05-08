import React from 'react';
import { motion } from 'motion/react';

export function Values() {
  const values = [
    { title: "Freshness First", desc: "Baked from scratch every single morning, guaranteed." },
    { title: "Thoughtful Ingredients", desc: "Sourced locally where possible, always premium quality." },
    { title: "Handmade Quality", desc: "Shaped by real hands, never manufactured by machines." },
    { title: "Warm Service", desc: "A welcoming, genuine experience for every customer." },
  ];

  return (
    <section className="bg-bakery-sec border-y border-bakery-border py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-6 max-sm:px-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
          {values.map((v, idx) => (
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: 0.1 * idx }}
              key={idx} 
              className="flex flex-col items-center text-center"
            >
              <div className="w-14 h-14 bg-bakery-bg border border-bakery-border rounded-full flex items-center justify-center mb-6 text-bakery-cta font-serif text-2xl">
                {idx + 1}
              </div>
              <h3 className="font-serif text-xl text-bakery-dark mb-3">{v.title}</h3>
              <p className="text-[14px] text-bakery-muted leading-relaxed max-w-xs">{v.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

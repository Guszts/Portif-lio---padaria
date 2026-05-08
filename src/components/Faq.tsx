import React, { useState } from 'react';
import { motion } from 'motion/react';

export function Faq() {
  const faqs = [
    { q: "Do you bake fresh every day?", a: "Yes, our team arrives early every morning to ensure all breads and pastries are freshly baked for opening time." },
    { q: "Do you offer same-day pickup?", a: "Absolutely. You can place your order online before 5 PM for same-day pickup, subject to availability." },
    { q: "Can I place custom cake orders?", a: "We do offer custom cakes for special events. Please contact us at least 72 hours in advance to discuss flavors and designs." },
    { q: "Do you have seasonal menu items?", a: "Yes, our menu rotates with the seasons, utilizing local produce to create special limited-time offerings." },
    { q: "Are there vegetarian options?", a: "Almost all of our breads and sweet pastries are vegetarian. We use high-quality butter and eggs in our recipes." },
    { q: "How early should I order for larger quantities?", a: "For orders over a dozen items, please give us 48 hours notice so we can accommodate your request perfectly." }
  ];

  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <section className="bg-bakery-sec py-20 md:py-32">
      <div className="max-w-3xl mx-auto px-6 max-sm:px-4">
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="font-serif text-[40px] md:text-[52px] text-bakery-dark">Frequently Asked Questions</h2>
        </motion.div>

        <div className="border-t border-bakery-border">
          {faqs.map((faq, idx) => (
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.4, delay: 0.05 * idx }}
              key={idx} 
              className="border-b border-bakery-border"
            >
              <button 
                onClick={() => setOpenIdx(openIdx === idx ? null : idx)}
                className="w-full py-6 flex items-center justify-between text-left focus:outline-none"
              >
                <span className="font-serif text-xl text-bakery-dark pr-8">{faq.q}</span>
                {openIdx === idx ? (
                  <span className="text-2xl font-bold flex-shrink-0 text-bakery-cta leading-none">&minus;</span>
                ) : (
                  <span className="text-2xl font-bold flex-shrink-0 text-bakery-muted leading-none">+</span>
                )}
              </button>
              <div 
                className={`overflow-hidden transition-all duration-300 ${openIdx === idx ? 'max-h-40 pb-6 opacity-100' : 'max-h-0 opacity-0'}`}
              >
                <p className="text-[16px] text-bakery-body leading-relaxed">{faq.a}</p>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}

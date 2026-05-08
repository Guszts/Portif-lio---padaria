import React from 'react';
import { motion } from 'motion/react';

export function Testimonials() {
  const reviews = [
    {
      quote: "The croissants are buttery, delicate, and beautifully baked. Everything tastes like it was made with absolute intention.",
      name: "Claire L.",
      role: "Local Regular",
      ava: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=150&fit=crop"
    },
    {
      quote: "This is the kind of bakery that turns a quick morning visit into a grounding weekly ritual. The rustic loaf is incredible.",
      name: "Marcus T.",
      role: "Food Critic",
      ava: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=150&fit=crop"
    },
    {
      quote: "The quality feels remarkably premium, but the experience is warm, genuine, and completely unpretentious.",
      name: "Sarah V.",
      role: "Pastry Enthusiast",
      ava: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=150&fit=crop"
    }
  ];

  return (
    <section className="bg-bakery-panel border-y border-bakery-border py-20 md:py-32">
      <div className="max-w-7xl mx-auto px-6 max-sm:px-4">
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="font-serif text-[40px] md:text-[52px] text-bakery-dark">What Our Customers Say</h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {reviews.map((review, idx) => (
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: 0.1 * idx }}
              key={idx} 
              className="bg-bakery-bg border border-bakery-border p-8 flex flex-col relative"
            >
              <div className="flex text-bakery-warm mb-6">
                {"★★★★★"}
              </div>
              <p className="text-[16px] md:text-[18px] text-bakery-body leading-relaxed mb-8 flex-grow">
                "{review.quote}"
              </p>
              <div className="flex items-center space-x-4 border-t border-bakery-border pt-6">
                <div className="w-12 h-12 rounded-full overflow-hidden border border-bakery-border">
                  <img src={review.ava} alt={review.name} className="w-full h-full object-cover"/>
                </div>
                <div className="flex flex-col">
                  <span className="font-serif text-[18px] text-bakery-dark">{review.name}</span>
                  <span className="text-[13px] text-bakery-muted">{review.role}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}

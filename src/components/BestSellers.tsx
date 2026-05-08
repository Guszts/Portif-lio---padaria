import React from 'react';
import { motion } from 'motion/react';

export function BestSellers() {
  const bestSellers = [
    { name: "Almond Croissant", desc: "Twice-baked frangipane", price: "$6.50", tag: "Best Seller", img: "https://vcosjojrcnofamjqatgg.supabase.co/storage/v1/object/public/media/1778218105950-syhzgx-xxbl6.jpg" },
    { name: "Rustic Loaf", desc: "48-hour sourdough", price: "$9.00", tag: "Daily Classic", img: "https://vcosjojrcnofamjqatgg.supabase.co/storage/v1/object/public/media/1778218109306-k1e1kc-F6Cw6.jpg" },
    { name: "Chocolate Bliss", desc: "Sea salt & dark cocoa", price: "$4.00", tag: "Popular", img: "https://vcosjojrcnofamjqatgg.supabase.co/storage/v1/object/public/media/1778218108150-xgotmr-vf3sH.jpg" },
    { name: "Vanilla Tart", desc: "Crisp vanilla bean shell", price: "$8.00", tag: "Seasonal", img: "https://vcosjojrcnofamjqatgg.supabase.co/storage/v1/object/public/media/1778218113452-44rtvq-TY6xm.jpg" },
  ];

  return (
    <section className="bg-bakery-bg py-20 md:py-32">
      <div className="max-w-7xl mx-auto px-6 max-sm:px-4">
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="flex flex-col md:flex-row md:items-end justify-between mb-12 border-b border-bakery-border pb-6"
        >
          <div>
            <h2 className="font-serif text-[40px] md:text-[52px] text-bakery-dark leading-none mb-2">Best Sellers</h2>
            <p className="text-[16px] text-bakery-muted">Loved by regulars, chosen daily</p>
          </div>
          <button className="hidden md:inline-flex border border-bakery-dark text-bakery-dark px-6 py-3 text-[14px] font-semibold hover:bg-bakery-dark hover:text-bakery-light transition-colors">
            View All
          </button>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {bestSellers.map((item, idx) => (
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: 0.1 * idx }}
              key={idx} 
              className="group bg-bakery-sec border border-bakery-border flex flex-col p-4 relative cursor-pointer"
            >
              <div className="absolute top-6 left-6 bg-bakery-bg px-2 py-1 text-[10px] font-bold uppercase tracking-widest text-bakery-dark z-10 border border-bakery-border">
                {item.tag}
              </div>
              <div className="w-full aspect-square overflow-hidden mb-6 border border-bakery-border">
                <img src={item.img} alt={item.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"/>
              </div>
              <div className="flex flex-col flex-grow text-center">
                <h3 className="font-serif text-xl text-bakery-dark mb-1">{item.name}</h3>
                <p className="text-[14px] text-bakery-muted mb-4">{item.desc}</p>
                <div className="mt-auto flex items-center justify-between">
                  <span className="text-[16px] font-medium text-bakery-dark">{item.price}</span>
                  <button className="text-[13px] font-bold text-bakery-cta uppercase tracking-wide hover:underline">
                    Add +
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}

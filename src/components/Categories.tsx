import React from 'react';
import { motion } from 'motion/react';

export function Categories() {
  const cats = [
    { name: "Breads", desc: "Sourdough & classic loaves", img: "https://vcosjojrcnofamjqatgg.supabase.co/storage/v1/object/public/media/1778218109306-k1e1kc-F6Cw6.jpg" },
    { name: "Croissants", desc: "Flaky, buttery layers", img: "https://vcosjojrcnofamjqatgg.supabase.co/storage/v1/object/public/media/1778218105950-syhzgx-xxbl6.jpg" },
    { name: "Cookies", desc: "Soft baked & crispy edges", img: "https://vcosjojrcnofamjqatgg.supabase.co/storage/v1/object/public/media/1778218108150-xgotmr-vf3sH.jpg" },
    { name: "Cakes", desc: "Whole cakes & delicate slices", img: "https://vcosjojrcnofamjqatgg.supabase.co/storage/v1/object/public/media/1778218113452-44rtvq-TY6xm.jpg" },
    { name: "Savory", desc: "Tarts, quiches & filled rolls", img: "https://vcosjojrcnofamjqatgg.supabase.co/storage/v1/object/public/media/1778218110642-z3x36s-1zL4u.jpg" },
    { name: "Seasonal", desc: "Limited time specials", img: "https://vcosjojrcnofamjqatgg.supabase.co/storage/v1/object/public/media/1778218113452-44rtvq-TY6xm.jpg" },
  ];

  return (
    <section className="bg-bakery-sec border-y border-bakery-border py-20 md:py-32" id="categories">
      <div className="max-w-7xl mx-auto px-6 max-sm:px-4">
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16 md:mb-24"
        >
          <h2 className="font-serif text-[40px] md:text-[52px] text-bakery-dark mb-4">Explore by Category</h2>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {cats.map((cat, idx) => (
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: 0.1 * idx }}
              key={idx} 
              className="group relative overflow-hidden h-[300px] border border-bakery-border block cursor-pointer"
            >
              <img src={cat.img} alt={cat.name} className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"/>
              <div className="absolute inset-0 bg-gradient-to-t from-bakery-dark/80 via-bakery-dark/20 to-transparent opacity-90"></div>
              
              <div className="absolute inset-0 p-8 flex flex-col justify-end">
                <div className="transform transition-transform duration-500 group-hover:-translate-y-4">
                  <h3 className="font-serif text-3xl text-bakery-light mb-1">{cat.name}</h3>
                  <p className="text-[14px] text-bakery-sec/80 mb-6 group-hover:opacity-100 opacity-90 transition-opacity">
                    {cat.desc}
                  </p>
                  
                  <div className="flex items-center text-[13px] font-bold uppercase tracking-widest text-bakery-light opacity-0 group-hover:opacity-100 transition-all duration-500 transform translate-y-4 group-hover:translate-y-0">
                    <span>EXPLORE</span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}

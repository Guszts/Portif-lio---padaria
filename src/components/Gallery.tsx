import React from 'react';
import { motion } from 'motion/react';

export function Gallery() {
  const images = [
    "https://vcosjojrcnofamjqatgg.supabase.co/storage/v1/object/public/media/1778218105950-syhzgx-xxbl6.jpg",
    "https://vcosjojrcnofamjqatgg.supabase.co/storage/v1/object/public/media/1778218108150-xgotmr-vf3sH.jpg",
    "https://vcosjojrcnofamjqatgg.supabase.co/storage/v1/object/public/media/1778218109306-k1e1kc-F6Cw6.jpg",
    "https://vcosjojrcnofamjqatgg.supabase.co/storage/v1/object/public/media/1778218110642-z3x36s-1zL4u.jpg",
    "https://vcosjojrcnofamjqatgg.supabase.co/storage/v1/object/public/media/1778218113452-44rtvq-TY6xm.jpg",
    "https://vcosjojrcnofamjqatgg.supabase.co/storage/v1/object/public/media/1778218113452-44rtvq-TY6xm.jpg"
  ];

  return (
    <section className="bg-bakery-bg py-20 md:py-32" id="gallery">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
        className="max-w-7xl mx-auto px-6 max-sm:px-4 text-center mb-12"
      >
        <h2 className="font-serif text-[40px] md:text-[52px] text-bakery-dark mb-4">From Our Oven to Your Feed</h2>
        <a href="#" className="inline-flex items-center text-[15px] font-semibold text-bakery-cta hover:text-bakery-cta-hover transition-colors">
          Follow on Instagram
        </a>
      </motion.div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-0 border-y border-bakery-border">
        {images.map((src, idx) => (
          <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5, delay: 0.1 * idx }}
            key={idx} 
            className="aspect-square relative group overflow-hidden border-r border-bakery-border last:border-r-0"
          >
            <img src={src} alt="Bakery Gallery" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"/>
            <div className="absolute inset-0 bg-bakery-dark/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
              <span className="text-white text-[13px] font-bold uppercase tracking-widest">VER INSTAGRAM</span>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

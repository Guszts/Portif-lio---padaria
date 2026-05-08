import React from 'react';
import { motion } from 'motion/react';

export function SignatureProducts() {
  const products = [
    { name: "Almond Croissant", cat: "Pastry", desc: "Twice-baked with rich almond frangipane", price: "$6.50", img: "https://vcosjojrcnofamjqatgg.supabase.co/storage/v1/object/public/media/1778218105950-syhzgx-xxbl6.jpg" },
    { name: "Chocolate Bliss Cookie", cat: "Cookie", desc: "Dark chunk chocolate with sea salt", price: "$4.00", img: "https://vcosjojrcnofamjqatgg.supabase.co/storage/v1/object/public/media/1778218108150-xgotmr-vf3sH.jpg" },
    { name: "Rustic Country Loaf", cat: "Bread", desc: "Sourdough naturally leavened for 48 hours", price: "$9.00", img: "https://vcosjojrcnofamjqatgg.supabase.co/storage/v1/object/public/media/1778218109306-k1e1kc-F6Cw6.jpg" },
    { name: "Honey Butter Roll", cat: "Bread", desc: "Soft, pull-apart milk bread topped with glaze", price: "$5.50", img: "https://vcosjojrcnofamjqatgg.supabase.co/storage/v1/object/public/media/1778218110642-z3x36s-1zL4u.jpg" },
    { name: "Vanilla Berry Tart", cat: "Cake", desc: "Crisp shell filled with vanilla bean cream", price: "$8.00", img: "https://vcosjojrcnofamjqatgg.supabase.co/storage/v1/object/public/media/1778218113452-44rtvq-TY6xm.jpg" },
    { name: "Midnight Cocoa Muffin", cat: "Pastry", desc: "Deep dutch cocoa with a tender crumb", price: "$4.80", img: "https://vcosjojrcnofamjqatgg.supabase.co/storage/v1/object/public/media/1778218113452-44rtvq-TY6xm.jpg" },
  ];

  return (
    <section className="max-w-7xl mx-auto px-6 max-sm:px-4 py-20 md:py-32" id="pastries">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
        className="text-center mb-16 md:mb-24"
      >
        <h2 className="font-serif text-[40px] md:text-[52px] text-bakery-dark mb-4">Signature Favorites</h2>
        <p className="text-[16px] text-bakery-muted max-w-lg mx-auto">
          A curated selection of our most loved handmade creations.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-x-12 md:gap-y-16">
        {products.map((product, idx) => (
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.1 * idx }}
            key={idx} 
            className="group flex flex-col"
          >
            <div className="border border-bakery-border bg-bakery-sec overflow-hidden relative mb-6 aspect-[4/5]">
              <img src={product.img} alt={product.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"/>
              <div className="absolute top-4 left-4 bg-bakery-bg/90 backdrop-blur px-3 py-1 text-[11px] font-bold uppercase tracking-widest text-bakery-dark border border-bakery-border">
                {product.cat}
              </div>
            </div>
            
            <div className="flex flex-col flex-grow">
              <div className="flex justify-between items-start mb-2">
                <h3 className="font-serif text-2xl text-bakery-dark group-hover:text-bakery-cta transition-colors">{product.name}</h3>
                <span className="text-[16px] font-medium text-bakery-dark">{product.price}</span>
              </div>
              <p className="text-[14px] text-bakery-muted mb-6 flex-grow">{product.desc}</p>
              
              <button className="w-full border border-bakery-border text-bakery-dark py-3 text-[14px] font-semibold hover:bg-bakery-dark hover:text-bakery-light hover:border-bakery-dark transition-all">
                Add to Order
              </button>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

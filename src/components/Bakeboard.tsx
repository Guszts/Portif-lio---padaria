import React from 'react';
import { motion } from 'motion/react';

export function Bakeboard() {
  const products = [
    { name: "Midnight Melt", desc: "Dark, velvety chocolate pastry", price: "$3.50", img: "https://vcosjojrcnofamjqatgg.supabase.co/storage/v1/object/public/media/1778218113452-44rtvq-TY6xm.jpg" },
    { name: "Sausage Fold", desc: "Soft bread with savory filling", price: "$6.20", img: "https://vcosjojrcnofamjqatgg.supabase.co/storage/v1/object/public/media/1778218109306-k1e1kc-F6Cw6.jpg" },
    { name: "Butter Cloud Croissant", desc: "Flaky laminated layers", price: "$4.50", img: "https://vcosjojrcnofamjqatgg.supabase.co/storage/v1/object/public/media/1778218105950-syhzgx-xxbl6.jpg" },
    { name: "Cinnamon Swirl", desc: "Warm spice and glaze", price: "$4.90", img: "https://vcosjojrcnofamjqatgg.supabase.co/storage/v1/object/public/media/1778218110642-z3x36s-1zL4u.jpg" },
  ];

  return (
    <section className="max-w-7xl mx-auto px-6 max-sm:px-4 py-20 md:py-28" id="bakery">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
        className="flex justify-between items-end mb-12 border-b border-bakery-border pb-6"
      >
        <h2 className="font-serif text-[40px] md:text-[52px] text-bakery-dark leading-none">Bakeboard</h2>
        <span className="uppercase text-[13px] font-medium tracking-widest text-bakery-muted mb-2">Treats All</span>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
        {/* Left - List */}
        <div className="lg:col-span-5 flex flex-col space-y-6">
          {products.map((item, idx) => (
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              key={idx} 
              className="flex items-center space-x-4 p-4 hover:bg-bakery-sec transition-colors border border-transparent hover:border-bakery-border group cursor-pointer"
            >
              <div className="w-16 h-16 shrink-0 bg-bakery-sec overflow-hidden">
                <img src={item.img} alt={item.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"/>
              </div>
              <div className="flex-grow">
                <h4 className="font-serif text-xl text-bakery-dark mb-1">{item.name}</h4>
                <p className="text-[14px] text-bakery-muted">{item.desc}</p>
              </div>
              <div className="text-[16px] font-semibold text-bakery-dark tracking-wide">
                {item.price}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Center - Promo Card 1 */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7 }}
          className="lg:col-span-4 bg-bakery-sec border border-bakery-border p-8 flex flex-col items-center text-center group cursor-pointer relative overflow-hidden"
        >
          <div className="absolute top-6 left-6 px-3 py-1 bg-bakery-badge text-bakery-cta text-[11px] font-bold uppercase tracking-wider rounded-sm z-10">
            Now Baking
          </div>
          <h3 className="font-serif text-[28px] leading-tight text-bakery-dark mt-8 mb-8 relative z-10">
            Soft on the inside, <br/> wow on the outside
          </h3>
          <div className="flex-grow w-full flex items-center justify-center mb-6 relative z-10">
            <div className="w-48 h-48 sm:w-64 sm:h-64 rounded-t-full overflow-hidden border border-bakery-border relative">
              <img src="https://vcosjojrcnofamjqatgg.supabase.co/storage/v1/object/public/media/1778218105950-syhzgx-xxbl6.jpg" alt="Soft Bread" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"/>
            </div>
          </div>
          <p className="text-[14px] text-bakery-muted relative z-10">
            Baked to perfection with a golden crust.
          </p>
        </motion.div>

        {/* Right - Promo Card 2 */}
        <motion.div 
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="lg:col-span-3 flex flex-col gap-8"
        >
          <div className="bg-bakery-panel border border-bakery-border p-8 h-full flex flex-col justify-between group cursor-pointer">
            <div>
              <div className="w-32 h-32 rounded-full overflow-hidden mx-auto mb-8 border-4 border-bakery-bg shadow-sm">
                <img src="https://vcosjojrcnofamjqatgg.supabase.co/storage/v1/object/public/media/1778218113452-44rtvq-TY6xm.jpg" alt="Sweet Tart" className="w-full h-full object-cover group-hover:rotate-3 transition-transform duration-700"/>
              </div>
              <h3 className="font-serif text-[26px] leading-tight text-bakery-dark text-center mb-4">
                Soft, sweet, and<br/> gone in seconds
              </h3>
              <p className="text-[14px] text-bakery-body text-center mb-8">
                Our signature tarts vanish as soon as they hit the shelf.
              </p>
            </div>
            <div className="text-center pb-2">
              <a href="#order" className="inline-flex items-center text-[15px] font-semibold text-bakery-cta hover:text-bakery-cta-hover transition-colors group-hover:gap-2">
                Grab Yours Now <span className="ml-1 transition-all duration-300 transform group-hover:translate-x-2">→</span>
              </a>
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
}

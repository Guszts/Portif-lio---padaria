import React from 'react';
import { motion } from 'motion/react';

export function Location() {
  return (
    <section className="bg-bakery-sec border-t border-bakery-border py-20 md:py-32">
      <div className="max-w-7xl mx-auto px-6 max-sm:px-4">
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
          
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="flex flex-col justify-center"
          >
            <h2 className="font-serif text-[40px] md:text-[52px] text-bakery-dark mb-12">Visit Us</h2>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-10">
              <div>
                <h4 className="text-[13px] font-bold uppercase tracking-widest text-bakery-muted mb-3">Location</h4>
                <p className="text-[16px] text-bakery-body leading-relaxed mb-1">128 Artisan Way</p>
                <p className="text-[16px] text-bakery-body leading-relaxed">Portland, OR 97204</p>
              </div>

              <div>
                <h4 className="text-[13px] font-bold uppercase tracking-widest text-bakery-muted mb-3">Contact</h4>
                <p className="text-[16px] text-bakery-body leading-relaxed mb-1">hello@sweetgrun.com</p>
                <p className="text-[16px] text-bakery-body leading-relaxed">(503) 555-0198</p>
              </div>

              <div>
                <h4 className="text-[13px] font-bold uppercase tracking-widest text-bakery-muted mb-3">Opening Hours</h4>
                <p className="text-[16px] text-bakery-body flex justify-between max-w-[180px] mb-1">
                  <span>Mon – Fri</span>
                  <span>7:00 AM – 7:00 PM</span>
                </p>
                <p className="text-[16px] text-bakery-body flex justify-between max-w-[180px] mb-1">
                  <span>Saturday</span>
                  <span>8:00 AM – 6:00 PM</span>
                </p>
                <p className="text-[16px] text-bakery-body flex justify-between max-w-[180px]">
                  <span>Sunday</span>
                  <span>8:00 AM – 2:00 PM</span>
                </p>
              </div>

              <div>
                <h4 className="text-[13px] font-bold uppercase tracking-widest text-bakery-muted mb-3">Pickup & Orders</h4>
                <p className="text-[16px] text-bakery-body leading-relaxed">
                  Pick up available daily. Orders must be placed by 5 PM for same-day service.
                </p>
              </div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="border border-bakery-border bg-bakery-panel h-[400px] lg:h-auto min-h-[400px] relative flex items-center justify-center p-4"
          >
             {/* Map Placeholder */}
             <div className="absolute inset-0 bg-[url('https://vcosjojrcnofamjqatgg.supabase.co/storage/v1/object/public/media/1778218105950-syhzgx-xxbl6.jpg')] bg-cover bg-center opacity-40 mix-blend-multiply filter grayscale"></div>
             <div className="relative z-10 bg-bakery-bg border border-bakery-border p-6 shadow-xl max-w-sm text-center">
                <span className="font-serif text-2xl text-bakery-dark block mb-2">Sweet Grun.</span>
                <span className="text-[15px] text-bakery-body">128 Artisan Way</span>
             </div>
          </motion.div>

        </div>

      </div>
    </section>
  );
}

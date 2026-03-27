import React from 'react';
import { motion } from 'motion/react';
import { Shield, Zap, Globe, Clock, Smartphone, Calculator as CalcIcon } from 'lucide-react';

export default function About() {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="bg-black text-white pt-32 pb-24"
    >
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto text-center mb-24">
          <motion.span 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-block px-3 py-1 bg-amber-500 text-black text-[10px] font-bold tracking-widest uppercase mb-6"
          >
            Our Legacy
          </motion.span>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-5xl md:text-8xl font-black uppercase tracking-tighter leading-none mb-8"
          >
            Al-Majid <br />
            <span className="text-amber-500 italic">Automotive</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-zinc-500 text-xl leading-relaxed"
          >
            Since 1985, Al-Majid Automotive Group has been the definitive destination for luxury and performance vehicles in the Middle East. Our commitment to excellence is woven into every interaction, every service, and every vehicle we deliver.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center mb-32">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <h2 className="text-4xl font-black uppercase tracking-tighter">A Vision of <span className="text-amber-500">Perfection</span></h2>
            <p className="text-zinc-400 leading-relaxed">
              Founded on the principles of integrity and innovation, Al-Majid has grown from a single showroom to a regional powerhouse. We represent the world's most prestigious brands, bringing global engineering standards to the local market.
            </p>
            <div className="grid grid-cols-2 gap-8 pt-8">
              <div>
                <div className="text-4xl font-black text-amber-500 mb-2">40+</div>
                <div className="text-[10px] uppercase tracking-widest text-zinc-500 font-bold">Years Experience</div>
              </div>
              <div>
                <div className="text-4xl font-black text-amber-500 mb-2">15</div>
                <div className="text-[10px] uppercase tracking-widest text-zinc-500 font-bold">Showrooms</div>
              </div>
            </div>
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="aspect-square rounded-3xl overflow-hidden border border-zinc-800 bg-zinc-900"
          >
            <img src="https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&q=80&w=800" alt="Al-Majid Luxury Showroom" loading="lazy" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {[
            { title: 'Excellence', desc: 'We settle for nothing less than perfection in every detail of our service.', icon: <Shield size={24} /> },
            { title: 'Innovation', desc: 'Leading the digital transformation of the automotive industry in the region.', icon: <Zap size={24} /> },
            { title: 'Integrity', desc: 'Building lasting relationships through transparency and trust.', icon: <Globe size={24} /> },
          ].map((item, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="p-12 bg-zinc-900/50 border border-zinc-800 rounded-3xl space-y-6"
            >
              <div className="w-12 h-12 rounded-xl bg-amber-500 flex items-center justify-center text-black">
                {item.icon}
              </div>
              <h3 className="text-2xl font-black uppercase tracking-tight">{item.title}</h3>
              <p className="text-zinc-500 leading-relaxed">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

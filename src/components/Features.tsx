import React from 'react';
import { motion } from 'motion/react';
import { Calculator, Shield, Zap, Globe, Clock, Smartphone } from 'lucide-react';

const FEATURES = [
  {
    icon: <Zap className="text-amber-500" />,
    title: "Innovation First",
    desc: "Pioneering automotive technology to deliver a future-ready driving experience."
  },
  {
    icon: <Smartphone className="text-amber-500" />,
    title: "Digital Showroom",
    desc: "Experience our entire fleet in stunning 3D from the comfort of your home."
  },
  {
    icon: <Calculator className="text-amber-500" />,
    title: "Tailored Finance",
    desc: "Bespoke financial solutions designed to match your unique lifestyle."
  },
  {
    icon: <Shield className="text-amber-500" />,
    title: "Unmatched Legacy",
    desc: "Over 40 years of excellence in the Middle Eastern automotive market."
  }
];

export default function Features() {
  return (
    <section className="py-24 bg-black border-y border-zinc-900">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {FEATURES.map((f, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="space-y-4"
            >
              <div className="w-12 h-12 rounded-xl bg-zinc-900 flex items-center justify-center border border-zinc-800">
                {f.icon}
              </div>
              <h3 className="text-xl font-bold text-white uppercase tracking-tight">{f.title}</h3>
              <p className="text-zinc-500 text-sm leading-relaxed">
                {f.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

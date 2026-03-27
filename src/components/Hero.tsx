import React, { Suspense, lazy } from 'react';
import { motion } from 'motion/react';
import { ChevronRight, Play, ArrowRight } from 'lucide-react';

const Hero3D = lazy(() => import('./Hero3D'));

export default function Hero() {
  return (
    <section className="relative h-screen w-full flex items-center overflow-hidden bg-black">
      <Suspense fallback={<div className="absolute inset-0 bg-black" />}>
        <Hero3D />
      </Suspense>
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-4xl">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="pt-20 md:pt-0"
          >
            <span className="inline-block px-3 py-1 bg-amber-500 text-black text-[8px] md:text-[10px] font-bold tracking-[0.2em] uppercase mb-6">
              Al-Majid Automotive Group
            </span>
            <h1 className="text-4xl sm:text-6xl md:text-8xl font-black text-white leading-[0.9] tracking-tighter uppercase">
              Excellence <br />
              <span className="text-amber-500 italic">In Motion</span> <br />
              Since 1985
            </h1>
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="mt-6 text-zinc-400 text-base md:text-xl max-w-2xl leading-relaxed"
          >
            Al-Majid Automotive Group represents the pinnacle of luxury and performance in the Middle East. We don't just sell cars; we deliver a legacy of engineering perfection.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.8 }}
            className="mt-10 flex flex-wrap gap-4 md:gap-6"
          >
            <button 
              onClick={() => document.getElementById('gallery')?.scrollIntoView({ behavior: 'smooth' })}
              className="group relative px-8 md:px-10 py-4 md:py-5 bg-white text-black font-black uppercase tracking-[0.2em] overflow-hidden transition-all hover:bg-amber-500 text-[10px] md:text-xs flex items-center gap-4"
            >
              <span className="relative z-10">Explore Gallery</span>
              <ChevronRight className="relative z-10 transition-transform group-hover:translate-x-2" size={18} />
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-black/5 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
            </button>
            <button 
              onClick={() => window.dispatchEvent(new CustomEvent('open-booking'))}
              className="flex items-center gap-3 text-white font-bold uppercase tracking-widest hover:text-amber-500 transition-colors group"
            >
              <div className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center group-hover:border-amber-500">
                <Play size={16} fill="currentColor" />
              </div>
              Book Test Drive
            </button>
          </motion.div>
        </div>
      </div>

      {/* Stats Overlay */}
      <div className="absolute bottom-12 right-6 md:right-12 hidden lg:flex gap-12">
        {[
          { val: '40+', label: 'Years of Excellence' },
          { val: '15', label: 'Global Showrooms' },
          { val: '50k+', label: 'Happy Clients' },
          { val: '24/7', label: 'Premium Support' },
        ].map((stat, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1 + i * 0.1 }}
            className="text-right"
          >
            <div className="text-4xl font-black text-white">{stat.val}</div>
            <div className="text-[10px] uppercase tracking-widest text-zinc-500">{stat.label}</div>
          </motion.div>
        ))}
      </div>

      {/* Grid Pattern Overlay */}
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10 pointer-events-none" />
    </section>
  );
}

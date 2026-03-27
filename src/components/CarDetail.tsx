import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowLeft, CheckCircle2, Zap, Shield, Smartphone, Calculator as CalcIcon } from 'lucide-react';
import { CARS } from '../constants';
import FinanceCalculator from './FinanceCalculator';

export default function CarDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const car = CARS.find(c => c.id === id);
  const [activeImage, setActiveImage] = useState(car?.image || '');

  useEffect(() => {
    window.scrollTo(0, 0);
    if (car) setActiveImage(car.image);
  }, [car]);

  if (!car) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-black text-white">
        <div className="text-center">
          <h1 className="text-4xl font-bold mb-4">Vehicle Not Found</h1>
          <button onClick={() => navigate('/')} className="text-amber-500 font-bold uppercase tracking-widest">Back to Showroom</button>
        </div>
      </div>
    );
  }

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="bg-black text-white pt-32 pb-24"
    >
      <div className="container mx-auto px-6">
        <button 
          onClick={() => navigate('/')}
          className="flex items-center gap-2 text-zinc-500 hover:text-white transition-colors mb-12 uppercase text-[10px] font-bold tracking-widest"
        >
          <ArrowLeft size={16} /> Back to Showroom
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          {/* Image Section */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            <div className="aspect-[16/10] rounded-3xl overflow-hidden border border-zinc-800 shadow-2xl bg-zinc-900">
              <motion.img 
                key={activeImage}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                src={activeImage} 
                alt={car.name} 
                loading="lazy"
                className="w-full h-full object-cover" 
                referrerPolicy="no-referrer" 
              />
            </div>
          </motion.div>

          {/* Details Section */}
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-12"
          >
            <div>
              <span className="inline-block px-3 py-1 bg-amber-500 text-black text-[10px] font-bold tracking-widest uppercase mb-4">
                {car.type}
              </span>
              <h1 className="text-5xl md:text-7xl font-black uppercase tracking-tighter leading-none mb-4">
                {car.name}
              </h1>
              <p className="text-zinc-500 text-xl font-medium">{car.brand} Excellence</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 py-8 border-y border-zinc-900">
              <div className="space-y-1">
                <div className="text-[10px] text-zinc-600 uppercase tracking-[0.2em] font-bold">Starting From</div>
                <div className="flex items-baseline gap-2">
                  <span className="text-lg font-black text-amber-500/50 uppercase">AED</span>
                  <span className="text-4xl md:text-5xl font-black text-amber-500 tracking-tighter">{car.price.toLocaleString()}</span>
                </div>
              </div>
              <div className="sm:text-right space-y-1">
                <div className="text-[10px] text-zinc-600 uppercase tracking-[0.2em] font-bold">Monthly Installment</div>
                <div className="flex items-baseline gap-2 sm:justify-end">
                  <span className="text-lg font-black text-white/30 uppercase">AED</span>
                  <span className="text-4xl md:text-5xl font-black text-white tracking-tighter">{car.monthlyPayment.toLocaleString()}</span>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {[
                { label: 'Power Output', val: car.specs.power, icon: <Zap size={18} /> },
                { label: '0-100 KM/H', val: car.specs.acceleration, icon: <CalcIcon size={18} /> },
                { label: 'Warranty', val: '5 Years', icon: <Shield size={18} /> },
              ].map((spec, i) => (
                <div key={i} className="p-6 bg-zinc-900/50 rounded-2xl border border-zinc-800 flex items-center gap-6 sm:flex-col sm:items-start sm:gap-4 transition-colors hover:bg-zinc-900">
                  <div className="w-12 h-12 rounded-xl bg-black flex items-center justify-center text-amber-500 border border-zinc-800 shrink-0">
                    {spec.icon}
                  </div>
                  <div>
                    <div className="text-[10px] text-zinc-500 uppercase tracking-[0.2em] font-bold mb-1">{spec.label}</div>
                    <div className="text-xl font-black text-white tracking-tight">{spec.val}</div>
                  </div>
                </div>
              ))}
            </div>

            <div className="space-y-4">
              <h3 className="text-sm font-bold uppercase tracking-widest text-zinc-400">Key Features</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {['Advanced Aerodynamics', 'Premium Leather Interior', 'Al-Majid Smart Connect', 'Performance Exhaust System'].map((feat, i) => (
                  <div key={i} className="flex items-center gap-3 text-zinc-300">
                    <CheckCircle2 size={18} className="text-amber-500" />
                    <span className="text-sm font-medium">{feat}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 pt-8">
              <button 
                onClick={() => window.dispatchEvent(new CustomEvent('open-quote', { detail: { model: car.name } }))}
                className="flex-1 py-5 bg-white text-black font-black uppercase tracking-widest hover:bg-amber-500 transition-all"
              >
                Request a Quote
              </button>
              <button 
                onClick={() => window.dispatchEvent(new CustomEvent('open-booking'))}
                className="flex-1 py-5 border border-zinc-800 text-white font-black uppercase tracking-widest hover:bg-zinc-800 transition-all"
              >
                Book Test Drive
              </button>
            </div>
          </motion.div>
        </div>

        {/* Finance Section */}
        <div className="mt-32">
          <FinanceCalculator initialPrice={car.price} />
        </div>
      </div>
    </motion.div>
  );
}

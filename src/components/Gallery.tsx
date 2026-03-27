import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { Filter, Search, ArrowUpRight, Maximize2, Heart } from 'lucide-react';
import { CARS, Car } from '../constants';
import { cn } from '../lib/utils';

export default function Gallery({ limit }: { limit?: number }) {
  const navigate = useNavigate();
  const [filter, setFilter] = useState<string>('All');
  const types = ['All', 'Sports', 'SUV', 'Luxury'];

  const filteredCars = filter === 'All' ? CARS : CARS.filter(c => c.type === filter);
  const displayCars = limit ? filteredCars.slice(0, limit) : filteredCars;

  return (
    <section id="gallery" className="py-24 bg-zinc-950">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end gap-8 mb-16">
          <div>
            <h2 className="text-4xl md:text-6xl font-black text-white uppercase tracking-tighter">
              {limit ? 'Featured' : 'Our'} <span className="text-amber-500">Fleet</span>
            </h2>
            <p className="text-zinc-500 mt-4 max-w-md">
              {limit 
                ? 'Discover our top-tier selections for this season. Excellence redefined in every detail.'
                : 'Explore the Al-Majid lineup. From high-performance sports cars to luxury SUVs.'}
            </p>
          </div>

          {!limit && (
            <div className="flex gap-2 bg-zinc-900 p-1 rounded-lg">
              {types.map(t => (
                <button
                  key={t}
                  onClick={() => setFilter(t)}
                  className={cn(
                    "px-6 py-2 rounded-md text-xs font-bold uppercase tracking-widest transition-all",
                    filter === t ? "bg-amber-500 text-black" : "text-zinc-500 hover:text-white"
                  )}
                >
                  {t}
                </button>
              ))}
            </div>
          )}
        </div>

        <div className={cn(
          "grid gap-8",
          limit === 1 ? "max-w-2xl mx-auto grid-cols-1" : "grid-cols-1 md:grid-cols-2 lg:grid-cols-3"
        )}>
          {displayCars.map((car, i) => (
            <CarCard key={car.id} car={car} index={i} />
          ))}
        </div>

        {limit && (
          <div className="mt-16 text-center">
            <button 
              onClick={() => navigate('/fleet')}
              className="group relative px-12 py-5 bg-zinc-900 border border-zinc-800 text-white font-black uppercase tracking-[0.2em] overflow-hidden transition-all hover:bg-amber-500 hover:text-black hover:border-amber-500 text-[10px]"
            >
              <span className="relative z-10">View Full Fleet</span>
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
            </button>
          </div>
        )}
      </div>
    </section>
  );
}

const CarCard = React.memo(function CarCard({ car, index }: { car: Car; index: number }) {
  const navigate = useNavigate();

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
      className="group bg-zinc-900 border border-zinc-800 overflow-hidden relative"
    >
      <div 
        className="aspect-[16/10] overflow-hidden relative cursor-pointer"
        onClick={() => navigate(`/car/${car.id}`)}
      >
        <img
          src={car.image}
          alt={car.name}
          referrerPolicy="no-referrer"
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-4">
          <button className="p-3 bg-white text-black rounded-full hover:scale-110 transition-transform">
            <Maximize2 size={20} />
          </button>
          <button className="p-3 bg-white text-black rounded-full hover:scale-110 transition-transform">
            <Heart size={20} />
          </button>
        </div>
        <div className="absolute top-4 left-4 px-3 py-1 bg-black/60 backdrop-blur-md text-white text-[10px] font-bold uppercase tracking-widest">
          {car.type}
        </div>
      </div>

      <div className="p-6 md:p-8">
        <div className="flex flex-col sm:flex-row justify-between items-start gap-4 mb-6">
          <div>
            <h3 className="text-xl md:text-2xl font-black text-white uppercase tracking-tight leading-none mb-1">{car.name}</h3>
            <p className="text-zinc-500 text-[10px] md:text-xs uppercase tracking-widest font-bold">{car.brand}</p>
          </div>
          <div className="sm:text-right">
            <div className="text-amber-500 font-black text-xl md:text-2xl leading-none mb-1">AED {car.price.toLocaleString()}</div>
            <div className="text-zinc-600 text-[9px] md:text-[10px] uppercase font-bold tracking-widest">From AED {car.monthlyPayment}/mo</div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 py-5 border-y border-zinc-800/50 mb-6">
          <div className="space-y-1">
            <div className="text-[9px] text-zinc-600 uppercase font-bold tracking-widest">Power Output</div>
            <div className="text-xs md:text-sm text-zinc-300 font-black">{car.specs.power}</div>
          </div>
          <div className="space-y-1 text-right">
            <div className="text-[9px] text-zinc-600 uppercase font-bold tracking-widest">0-100 KM/H</div>
            <div className="text-xs md:text-sm text-zinc-300 font-black">{car.specs.acceleration}</div>
          </div>
        </div>

        <button 
          onClick={() => navigate(`/car/${car.id}`)}
          className="group relative w-full py-5 bg-white text-black font-black uppercase tracking-[0.2em] overflow-hidden transition-all hover:bg-amber-500 text-[10px] flex items-center justify-center gap-3"
        >
          <span className="relative z-10">View Details</span>
          <ArrowUpRight size={16} className="relative z-10 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-black/5 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
        </button>
      </div>
    </motion.div>
  );
});

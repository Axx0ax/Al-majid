import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useNavigate } from 'react-router-dom';
import { Search, Filter, ArrowRight } from 'lucide-react';
import { CARS } from '../constants';

const CarCard = React.memo(function CarCard({ car, onClick }: { car: any, onClick: () => void }) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      transition={{ duration: 0.4 }}
      className="group relative bg-zinc-900/50 rounded-3xl overflow-hidden border border-zinc-800 hover:border-amber-500/50 transition-all cursor-pointer"
      onClick={onClick}
    >
      <div className="aspect-[16/10] overflow-hidden">
        <img 
          src={car.image} 
          alt={car.name} 
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
          referrerPolicy="no-referrer"
        />
      </div>
      
      <div className="p-8">
        <div className="flex justify-between items-start mb-4">
          <div>
            <span className="text-[10px] font-bold uppercase tracking-widest text-amber-500 mb-1 block">
              {car.type}
            </span>
            <h3 className="text-2xl font-black uppercase tracking-tight">{car.name}</h3>
          </div>
          <div className="text-right">
            <div className="text-[10px] font-bold uppercase tracking-widest text-zinc-500 mb-1">Price</div>
            <div className="text-lg font-bold">AED {car.price.toLocaleString()}</div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 pt-6 border-t border-zinc-800">
          <div>
            <div className="text-[10px] font-bold uppercase tracking-widest text-zinc-600 mb-1">Power</div>
            <div className="text-sm font-bold">{car.specs.power}</div>
          </div>
          <div>
            <div className="text-[10px] font-bold uppercase tracking-widest text-zinc-600 mb-1">0-100</div>
            <div className="text-sm font-bold">{car.specs.acceleration}</div>
          </div>
        </div>

        <div className="mt-8 flex items-center justify-between">
          <span className="text-[10px] font-bold uppercase tracking-widest text-zinc-400 group-hover:text-white transition-colors">
            View Details
          </span>
          <div className="w-10 h-10 rounded-full bg-zinc-800 flex items-center justify-center group-hover:bg-amber-500 group-hover:text-black transition-all">
            <ArrowRight size={18} />
          </div>
        </div>
      </div>
    </motion.div>
  );
});

export default function Fleet() {
  const navigate = useNavigate();
  const [filter, setFilter] = useState<'All' | 'SUV' | 'Sedan' | 'Sports' | 'Luxury'>('All');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredCars = useMemo(() => {
    return CARS.filter(car => {
      const matchesFilter = filter === 'All' || car.type === filter;
      const matchesSearch = car.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                           car.brand.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesFilter && matchesSearch;
    });
  }, [filter, searchQuery]);

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="bg-black text-white pt-32 pb-24 min-h-screen"
    >
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
          <div className="max-w-2xl">
            <h1 className="text-6xl md:text-8xl font-black uppercase tracking-tighter leading-none mb-6">
              The <span className="text-amber-500">Fleet</span>
            </h1>
            <p className="text-zinc-500 text-xl font-medium">
              Explore our curated selection of world-class vehicles. From high-performance sports cars to ultra-luxury sedans.
            </p>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-4 w-full md:w-auto">
            <div className="relative group">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500 group-focus-within:text-amber-500 transition-colors" size={18} />
              <input 
                type="text" 
                placeholder="Search models..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="bg-zinc-900 border border-zinc-800 rounded-full py-3 pl-12 pr-6 focus:outline-none focus:border-amber-500 transition-all w-full sm:w-64 text-sm"
              />
            </div>
          </div>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap gap-2 mb-12">
          {['All', 'SUV', 'Sedan', 'Sports', 'Luxury'].map((type) => (
            <button
              key={type}
              onClick={() => setFilter(type as any)}
              className={`px-8 py-2 rounded-full text-[10px] font-bold uppercase tracking-widest transition-all border ${
                filter === type 
                  ? 'bg-amber-500 border-amber-500 text-black' 
                  : 'bg-transparent border-zinc-800 text-zinc-500 hover:border-zinc-600'
              }`}
            >
              {type}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence mode="popLayout">
            {filteredCars.map((car) => (
              <CarCard 
                key={car.id} 
                car={car} 
                onClick={() => navigate(`/car/${car.id}`)} 
              />
            ))}
          </AnimatePresence>
        </div>

        {filteredCars.length === 0 && (
          <div className="text-center py-32">
            <h2 className="text-2xl font-bold text-zinc-500 uppercase tracking-widest">No vehicles match your search</h2>
            <button 
              onClick={() => {setFilter('All'); setSearchQuery('');}}
              className="mt-4 text-amber-500 font-bold uppercase tracking-widest text-sm"
            >
              Reset Filters
            </button>
          </div>
        )}
      </div>
    </motion.div>
  );
}

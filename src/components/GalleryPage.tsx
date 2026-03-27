import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { CARS } from '../constants';
import { ArrowUpRight } from 'lucide-react';

const GalleryItem = React.memo(function GalleryItem({ img, index, onClick }: { img: any, index: number, onClick: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: (index % 10) * 0.05 }}
      className="relative group cursor-pointer overflow-hidden rounded-2xl border border-zinc-800"
      onClick={onClick}
    >
      <img 
        src={img.url} 
        alt={img.carName} 
        loading="lazy"
        className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-110"
        referrerPolicy="no-referrer"
      />
      <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-all duration-300 flex flex-col justify-end p-8">
        <div className="flex justify-between items-end">
          <div>
            <p className="text-amber-500 text-[10px] font-bold uppercase tracking-widest mb-1">{img.brand}</p>
            <h3 className="text-xl font-black uppercase tracking-tight">{img.carName}</h3>
          </div>
          <div className="w-10 h-10 rounded-full bg-white text-black flex items-center justify-center">
            <ArrowUpRight size={18} />
          </div>
        </div>
      </div>
    </motion.div>
  );
});

export default function GalleryPage() {
  const navigate = useNavigate();

  // Flatten all gallery images from all cars into one big array for the visual gallery
  const allImages = React.useMemo(() => CARS.flatMap(car => car.gallery.map(img => ({
    url: img,
    carName: car.name,
    brand: car.brand,
    carId: car.id
  }))), []);

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="bg-black text-white pt-32 pb-24 min-h-screen"
    >
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mb-16">
          <h1 className="text-6xl md:text-8xl font-black uppercase tracking-tighter leading-none mb-6">
            Visual <span className="text-amber-500">Gallery</span>
          </h1>
          <p className="text-zinc-500 text-xl font-medium">
            A curated collection of our finest automotive photography. Click any image to view full vehicle specifications.
          </p>
        </div>

        <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
          {allImages.map((img, index) => (
            <GalleryItem 
              key={index} 
              img={img} 
              index={index} 
              onClick={() => navigate(`/car/${img.carId}`)} 
            />
          ))}
        </div>
      </div>
    </motion.div>
  );
}

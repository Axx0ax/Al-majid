import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';

export default function LoadingPage() {
  const [progress, setProgress] = useState(0);
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(timer);
          setTimeout(() => setIsVisible(false), 500);
          return 100;
        }
        return prev + Math.random() * 15;
      });
    }, 100);

    return () => clearInterval(timer);
  }, []);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8, ease: "easeInOut" }}
          className="fixed inset-0 z-[999] bg-black flex flex-col items-center justify-center overflow-hidden"
        >
          {/* Background Ambient Glow */}
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-amber-500/10 blur-[120px] rounded-full" />
          </div>

          <div className="relative z-10 flex flex-col items-center gap-12">
            {/* Logo Animation */}
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 1, ease: "easeOut" }}
              className="flex items-center gap-4"
            >
              <div className="w-16 h-16 bg-amber-500 rounded-lg flex items-center justify-center font-black text-black text-4xl shadow-[0_0_30px_rgba(245,158,11,0.3)]">
                M
              </div>
              <div className="flex flex-col">
                <span className="text-3xl font-black uppercase tracking-tighter text-white">Al-Majid</span>
                <span className="text-[8px] font-bold uppercase tracking-[0.4em] bg-amber-500 text-black px-2 py-0.5 mt-1">
                  Automotive Group
                </span>
              </div>
            </motion.div>

            {/* Progress Bar Container */}
            <div className="w-64 h-[2px] bg-zinc-900 rounded-full overflow-hidden relative">
              <motion.div
                className="absolute inset-y-0 left-0 bg-amber-500 shadow-[0_0_15px_rgba(245,158,11,0.8)]"
                initial={{ width: 0 }}
                animate={{ width: `${progress}%` }}
                transition={{ ease: "linear" }}
              />
            </div>

            {/* Status Text */}
            <div className="flex flex-col items-center gap-2">
              <motion.span 
                key={Math.floor(progress / 20)}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-[10px] font-bold uppercase tracking-[0.3em] text-zinc-500"
              >
                {progress < 30 && "Initializing Systems..."}
                {progress >= 30 && progress < 60 && "Calibrating Vision..."}
                {progress >= 60 && progress < 90 && "Synchronizing Core..."}
                {progress >= 90 && "Ready for Excellence"}
              </motion.span>
              <span className="text-[10px] font-mono text-amber-500/50">
                {Math.min(100, Math.floor(progress))}%
              </span>
            </div>
          </div>

          {/* Decorative Lines */}
          <div className="absolute bottom-8 left-8 right-8 md:bottom-12 md:left-12 md:right-12 flex justify-between items-end opacity-20">
            <div className="flex flex-col gap-1">
              <div className="w-8 md:w-12 h-0.5 bg-white" />
              <div className="w-6 md:w-8 h-0.5 bg-white" />
            </div>
            <div className="text-[7px] md:text-[8px] font-mono text-white uppercase tracking-widest">
              Est. 2026 // Dubai, UAE
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

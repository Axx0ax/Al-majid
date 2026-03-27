import React, { useState, useEffect, Suspense, lazy } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation, useNavigate } from 'react-router-dom';
import { motion, useScroll, useSpring, AnimatePresence } from 'motion/react';
import { Menu, X, Phone, MapPin, Instagram, Twitter, Facebook, Clock, CheckCircle2 } from 'lucide-react';
import { cn } from './lib/utils';
import LoadingPage from './components/LoadingPage';

// Lazy load components
const Hero = lazy(() => import('./components/Hero'));
const Gallery = lazy(() => import('./components/Gallery'));
const Features = lazy(() => import('./components/Features'));
const AIAdvisor = lazy(() => import('./components/AIAdvisor'));
const CarDetail = lazy(() => import('./components/CarDetail'));
const About = lazy(() => import('./components/About'));
const Contact = lazy(() => import('./components/Contact'));
const Fleet = lazy(() => import('./components/Fleet'));
const GalleryPage = lazy(() => import('./components/GalleryPage'));
const FinanceCalculator = lazy(() => import('./components/FinanceCalculator'));
const Footer3D = lazy(() => import('./components/Footer3D'));

function LoadingScreen() {
  return (
    <div className="fixed inset-0 bg-black z-[200] flex items-center justify-center">
      <div className="flex flex-col items-center gap-4">
        <div className="w-12 h-12 border-4 border-amber-500 border-t-transparent rounded-full animate-spin" />
        <span className="text-amber-500 font-black uppercase tracking-widest text-xs">Al-Majid</span>
      </div>
    </div>
  );
}

const Navbar = React.memo(function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    let ticking = false;
    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          setIsScrolled(window.scrollY > 50);
          ticking = false;
        });
        ticking = true;
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Fleet', path: '/fleet' },
    { name: 'Gallery', path: '/gallery' },
    { name: 'About', path: '/about' },
    { name: 'Contact', path: '/contact' },
  ];

  const handleNavClick = (path: string) => {
    setIsMobileMenuOpen(false);
    navigate(path);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <nav className={cn(
      "fixed top-0 w-full z-50 transition-all duration-500 px-6 py-4 md:px-12",
      isScrolled || isMobileMenuOpen ? "bg-black/80 backdrop-blur-xl border-b border-zinc-800 py-3" : "bg-transparent"
    )}>
      <div className="max-w-7xl mx-auto flex justify-between items-center gap-4">
        <div className="flex items-center gap-2 cursor-pointer group shrink-0" onClick={() => handleNavClick('/')}>
          <div className="w-8 h-8 md:w-10 md:h-10 bg-amber-500 rounded-sm flex items-center justify-center font-black text-black text-lg md:text-xl transition-transform group-hover:scale-110">M</div>
          <div className="flex flex-col leading-none">
            <span className="text-base md:text-xl font-black uppercase tracking-tighter text-white">Al-Majid</span>
            <span className="text-[6px] md:text-[8px] font-bold uppercase tracking-[0.15em] bg-amber-500 text-black px-1 mt-1 hidden xs:block">Automotive Group</span>
          </div>
        </div>

        <div className="hidden lg:flex items-center gap-4 xl:gap-8">
          {navLinks.map(link => (
            <button 
              key={link.name} 
              onClick={() => handleNavClick(link.path)}
              className={cn(
                "text-[9px] xl:text-[10px] font-bold uppercase tracking-[0.15em] xl:tracking-[0.2em] transition-colors whitespace-nowrap",
                location.pathname === link.path ? "text-amber-500" : "text-zinc-400 hover:text-amber-500"
              )}
            >
              {link.name}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2 md:gap-4 shrink-0">
          <a href="tel:+96441234567" className="hidden xl:flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-amber-500">
            <Phone size={14} /> +964 4 123 4567
          </a>
          <button className="p-2 text-white lg:hidden" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-black border-b border-zinc-800 overflow-hidden"
          >
            <div className="flex flex-col p-8 gap-6">
              {navLinks.map(link => (
                <button 
                  key={link.name} 
                  onClick={() => handleNavClick(link.path)}
                  className="text-left text-lg font-black uppercase tracking-tighter"
                >
                  {link.name}
                </button>
              ))}
              <a href="tel:+96441234567" className="flex items-center gap-2 text-amber-500 font-bold uppercase tracking-widest text-xs pt-4 border-t border-zinc-900">
                <Phone size={16} /> +964 4 123 4567
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
});

const Footer = React.memo(function Footer() {
  const navigate = useNavigate();
  return (
    <footer id="contact" className="bg-black py-24 border-t border-zinc-900">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-16 mb-24">
          <div className="col-span-1 md:col-span-2 space-y-8">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 bg-amber-500 rounded-sm flex items-center justify-center font-black text-black text-xl">M</div>
              <span className="text-2xl font-black uppercase tracking-tighter">Al-Majid Automotive</span>
            </div>
            <p className="text-zinc-500 max-w-md leading-relaxed">
              Redefining the luxury automotive experience in the Middle East. Our digital showroom brings the world's finest vehicles to your fingertips.
            </p>
            
            <Footer3D />

            <div className="flex gap-4">
              {[Instagram, Twitter, Facebook].map((Icon, i) => (
                <a key={i} href="#" className="w-10 h-10 rounded-full border border-zinc-800 flex items-center justify-center hover:border-amber-500 hover:text-amber-500 transition-all">
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>

          <div className="space-y-6">
            <h4 className="text-[10px] uppercase tracking-[0.3em] font-bold text-white">Quick Links</h4>
            <ul className="space-y-4 text-zinc-500 text-sm font-bold">
              <li><button onClick={() => { navigate('/fleet'); window.scrollTo(0,0); }} className="hover:text-amber-500 transition-colors">Inventory</button></li>
              <li><button onClick={() => { navigate('/'); setTimeout(() => document.getElementById('calculator')?.scrollIntoView({ behavior: 'smooth' }), 500); }} className="hover:text-amber-500 transition-colors">Finance Options</button></li>
              <li><button onClick={() => { navigate('/about'); window.scrollTo(0,0); }} className="hover:text-amber-500 transition-colors">Our Story</button></li>
              <li><button onClick={() => { navigate('/contact'); window.scrollTo(0,0); }} className="hover:text-amber-500 transition-colors">Contact Us</button></li>
            </ul>
          </div>

          <div className="space-y-6">
            <h4 className="text-[10px] uppercase tracking-[0.3em] font-bold text-white">Showroom</h4>
            <ul className="space-y-4 text-zinc-500 text-sm leading-relaxed">
              <li className="flex gap-3"><MapPin size={16} className="shrink-0 text-amber-500" /> Sheikh Zayed Road, Dubai, UAE</li>
              <li className="flex gap-3"><a href="tel:+96441234567" className="hover:text-amber-500 transition-colors">+964 4 123 4567</a></li>
              <li className="flex gap-3"><Clock size={16} className="shrink-0 text-amber-500" /> Mon - Sat: 9:00 AM - 9:00 PM</li>
            </ul>
          </div>
        </div>

        <div className="pt-12 border-t border-zinc-900 flex flex-col md:flex-row justify-between items-center gap-6 text-[10px] uppercase tracking-widest text-zinc-600 font-bold">
          <p>© 2026 Al-Majid Automotive Group. All rights reserved.</p>
          <div className="flex gap-8">
            <a href="#">Privacy Policy</a>
            <a href="#">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
});

function Home() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <Hero />
      <div id="features"><Features /></div>
      <div id="gallery"><Gallery limit={3} /></div>
      <div id="calculator" className="container mx-auto px-6 py-24">
        <FinanceCalculator />
      </div>
    </motion.div>
  );
}

const QuoteModal = React.memo(function QuoteModal({ isOpen, onClose, modelName }: { isOpen: boolean; onClose: () => void; modelName?: string }) {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', model: modelName || '' });

  useEffect(() => {
    if (modelName) setFormData(prev => ({ ...prev, model: modelName }));
  }, [modelName]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStep(2);
    setTimeout(() => {
      onClose();
      setStep(1);
    }, 3000);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center px-6">
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/90 backdrop-blur-sm"
          />
          <motion.div 
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="relative w-full max-w-xl bg-zinc-900 border border-zinc-800 rounded-3xl overflow-hidden shadow-2xl"
          >
            <button onClick={onClose} className="absolute top-6 right-6 text-zinc-500 hover:text-white transition-colors">
              <X size={24} />
            </button>

            <div className="p-12">
              {step === 1 && (
                <form onSubmit={handleSubmit} className="space-y-8">
                  <div>
                    <h2 className="text-4xl font-black uppercase tracking-tighter mb-2">Request a <span className="text-amber-500">Quote</span></h2>
                    <p className="text-zinc-500 font-medium">Get a personalized offer for your dream vehicle.</p>
                  </div>
                  <div className="grid grid-cols-1 gap-4">
                    <input 
                      type="text" 
                      required
                      placeholder="Full Name" 
                      className="w-full bg-black border border-zinc-800 rounded-xl py-4 px-6 focus:outline-none focus:border-amber-500 transition-all"
                      value={formData.name}
                      onChange={(e) => setFormData({...formData, name: e.target.value})}
                    />
                    <input 
                      type="email" 
                      required
                      placeholder="Email Address" 
                      className="w-full bg-black border border-zinc-800 rounded-xl py-4 px-6 focus:outline-none focus:border-amber-500 transition-all"
                      value={formData.email}
                      onChange={(e) => setFormData({...formData, email: e.target.value})}
                    />
                    <input 
                      type="tel" 
                      required
                      placeholder="Phone Number" 
                      className="w-full bg-black border border-zinc-800 rounded-xl py-4 px-6 focus:outline-none focus:border-amber-500 transition-all"
                      value={formData.phone}
                      onChange={(e) => setFormData({...formData, phone: e.target.value})}
                    />
                    <input 
                      type="text" 
                      readOnly
                      placeholder="Vehicle Model" 
                      className="w-full bg-black border border-zinc-800 rounded-xl py-4 px-6 focus:outline-none text-zinc-500 cursor-not-allowed"
                      value={formData.model}
                    />
                    <button 
                      type="submit"
                      className="w-full py-5 bg-amber-500 text-black font-black uppercase tracking-widest hover:bg-white transition-all mt-4"
                    >
                      Send Request
                    </button>
                  </div>
                </form>
              )}

              {step === 2 && (
                <div className="text-center py-12 space-y-6">
                  <div className="w-20 h-20 bg-amber-500/10 rounded-full flex items-center justify-center mx-auto">
                    <CheckCircle2 size={40} className="text-amber-500" />
                  </div>
                  <h2 className="text-4xl font-black uppercase tracking-tighter">Request <span className="text-amber-500">Sent</span></h2>
                  <p className="text-zinc-500 font-medium">Thank you, {formData.name}. Our sales team will prepare your personalized quote for the {formData.model} and contact you shortly.</p>
                </div>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
});

const BookingModal = React.memo(function BookingModal({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', date: '', model: '' });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStep(3);
    setTimeout(() => {
      onClose();
      setStep(1);
    }, 3000);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center px-6">
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/90 backdrop-blur-sm"
          />
          <motion.div 
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="relative w-full max-w-xl bg-zinc-900 border border-zinc-800 rounded-3xl overflow-hidden shadow-2xl"
          >
            <button onClick={onClose} className="absolute top-6 right-6 text-zinc-500 hover:text-white transition-colors">
              <X size={24} />
            </button>

            <div className="p-12">
              {step === 1 && (
                <div className="space-y-8">
                  <div>
                    <h2 className="text-4xl font-black uppercase tracking-tighter mb-2">Book a <span className="text-amber-500">Test Drive</span></h2>
                    <p className="text-zinc-500 font-medium">Experience excellence firsthand. Select your preferred model and schedule.</p>
                  </div>
                  <div className="grid grid-cols-1 gap-4">
                    <input 
                      type="text" 
                      placeholder="Full Name" 
                      className="w-full bg-black border border-zinc-800 rounded-xl py-4 px-6 focus:outline-none focus:border-amber-500 transition-all"
                      onChange={(e) => setFormData({...formData, name: e.target.value})}
                    />
                    <input 
                      type="email" 
                      placeholder="Email Address" 
                      className="w-full bg-black border border-zinc-800 rounded-xl py-4 px-6 focus:outline-none focus:border-amber-500 transition-all"
                      onChange={(e) => setFormData({...formData, email: e.target.value})}
                    />
                    <button 
                      onClick={() => setStep(2)}
                      className="w-full py-5 bg-amber-500 text-black font-black uppercase tracking-widest hover:bg-white transition-all mt-4"
                    >
                      Next Step
                    </button>
                  </div>
                </div>
              )}

              {step === 2 && (
                <form onSubmit={handleSubmit} className="space-y-8">
                  <div>
                    <h2 className="text-4xl font-black uppercase tracking-tighter mb-2">Schedule <span className="text-amber-500">Details</span></h2>
                    <p className="text-zinc-500 font-medium">Choose your preferred date and vehicle model.</p>
                  </div>
                  <div className="grid grid-cols-1 gap-4">
                    <select 
                      className="w-full bg-black border border-zinc-800 rounded-xl py-4 px-6 focus:outline-none focus:border-amber-500 transition-all appearance-none text-zinc-400"
                      onChange={(e) => setFormData({...formData, model: e.target.value})}
                    >
                      <option value="">Select Model</option>
                      <option value="Phantom GT">Phantom GT</option>
                      <option value="Apex SUV">Apex SUV</option>
                      <option value="Lumina Luxury">Lumina Luxury</option>
                    </select>
                    <input 
                      type="date" 
                      className="w-full bg-black border border-zinc-800 rounded-xl py-4 px-6 focus:outline-none focus:border-amber-500 transition-all text-zinc-400"
                      onChange={(e) => setFormData({...formData, date: e.target.value})}
                    />
                    <div className="flex gap-4 mt-4">
                      <button 
                        type="button"
                        onClick={() => setStep(1)}
                        className="flex-1 py-5 border border-zinc-800 text-white font-black uppercase tracking-widest hover:bg-zinc-800 transition-all"
                      >
                        Back
                      </button>
                      <button 
                        type="submit"
                        className="flex-1 py-5 bg-amber-500 text-black font-black uppercase tracking-widest hover:bg-white transition-all"
                      >
                        Confirm Booking
                      </button>
                    </div>
                  </div>
                </form>
              )}

              {step === 3 && (
                <div className="text-center py-12 space-y-6">
                  <div className="w-20 h-20 bg-amber-500/10 rounded-full flex items-center justify-center mx-auto">
                    <CheckCircle2 size={40} className="text-amber-500" />
                  </div>
                  <h2 className="text-4xl font-black uppercase tracking-tighter">Booking <span className="text-amber-500">Confirmed</span></h2>
                  <p className="text-zinc-500 font-medium">Thank you, {formData.name}. Our concierge will contact you shortly to finalize your appointment.</p>
                </div>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
});

export default function App() {
  const { scrollYProgress } = useScroll();
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [isQuoteOpen, setIsQuoteOpen] = useState(false);
  const [selectedModel, setSelectedModel] = useState('');
  const [isInitialLoading, setIsInitialLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsInitialLoading(false);
    }, 2500); // Wait for the loading page animation to finish

    return () => clearTimeout(timer);
  }, []);

  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  useEffect(() => {
    const handleOpenBooking = () => setIsBookingOpen(true);
    const handleOpenQuote = (e: any) => {
      setSelectedModel(e.detail?.model || '');
      setIsQuoteOpen(true);
    };

    window.addEventListener('open-booking', handleOpenBooking);
    window.addEventListener('open-quote', handleOpenQuote);

    return () => {
      window.removeEventListener('open-booking', handleOpenBooking);
      window.removeEventListener('open-quote', handleOpenQuote);
    };
  }, []);

  return (
    <Router>
      <LoadingPage />
      <div className="min-h-screen bg-black text-white font-sans selection:bg-amber-500 selection:text-black">
        <motion.div className="fixed top-0 left-0 right-0 h-1 bg-amber-500 z-[100] origin-left" style={{ scaleX }} />
        <Navbar />
        
        <Suspense fallback={<LoadingScreen />}>
          <AnimatePresence mode="wait">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/fleet" element={<Fleet />} />
              <Route path="/gallery" element={<GalleryPage />} />
              <Route path="/car/:id" element={<CarDetail />} />
              <Route path="/about" element={<About />} />
              <Route path="/contact" element={<Contact />} />
            </Routes>
          </AnimatePresence>
        </Suspense>

        <Footer />
        <AIAdvisor />
        <BookingModal isOpen={isBookingOpen} onClose={() => setIsBookingOpen(false)} />
        <QuoteModal 
          isOpen={isQuoteOpen} 
          onClose={() => setIsQuoteOpen(false)} 
          modelName={selectedModel} 
        />

        {/* WhatsApp Sticky CTA */}
        <a 
          href="https://wa.me/96441234567" 
          target="_blank" 
          className="fixed bottom-6 left-6 z-50 p-4 bg-[#25D366] text-white rounded-full shadow-2xl hover:scale-110 transition-transform flex items-center gap-2 font-bold"
        >
          <Phone size={24} />
          <span className="hidden md:inline">WhatsApp</span>
        </a>
      </div>
    </Router>
  );
}

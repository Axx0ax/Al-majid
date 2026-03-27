import React, { useState } from 'react';
import { motion } from 'motion/react';
import { MapPin, Phone, Clock, Mail, Send, CheckCircle2 } from 'lucide-react';

export default function Contact() {
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
    setTimeout(() => setIsSubmitted(false), 5000);
  };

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
            Connect With Us
          </motion.span>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl sm:text-6xl md:text-8xl font-black uppercase tracking-tighter leading-none mb-8"
          >
            Contact <br />
            <span className="text-amber-500 italic">Al-Majid</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-zinc-500 text-xl leading-relaxed"
          >
            Experience the Al-Majid difference. Our dedicated advisors are ready to assist you with any inquiries.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-start">
          {/* Contact Info */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-12"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              {[
                { label: 'Showroom', val: 'Sheikh Zayed Road, Dubai, UAE', icon: <MapPin size={24} /> },
                { label: 'Phone', val: '+971 4 123 4567', icon: <Phone size={24} /> },
                { label: 'Email', val: 'info@al-majid.ae', icon: <Mail size={24} /> },
                { label: 'Hours', val: 'Mon - Sat: 9:00 AM - 9:00 PM', icon: <Clock size={24} /> },
              ].map((item, i) => (
                <div key={i} className="space-y-4">
                  <div className="w-12 h-12 rounded-xl bg-zinc-900 border border-zinc-800 flex items-center justify-center text-amber-500">
                    {item.icon}
                  </div>
                  <div className="text-[10px] uppercase tracking-widest text-zinc-500 font-bold">{item.label}</div>
                  <div className="text-lg font-bold text-white">{item.val}</div>
                </div>
              ))}
            </div>

            <div className="aspect-[16/9] rounded-3xl overflow-hidden border border-zinc-800 grayscale hover:grayscale-0 transition-all duration-700">
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3610.1785100243!2d55.2721877!3d25.197197!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3e5f4334ad467351%3A0x3f73992d8aa28f74!2sBurj%20Khalifa!5e0!3m2!1sen!2sae!4v1648212345678!5m2!1sen!2sae" 
                width="100%" 
                height="100%" 
                style={{ border: 0 }} 
                allowFullScreen 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-zinc-900/50 border border-zinc-800 p-6 md:p-12 rounded-3xl relative overflow-hidden"
          >
            {isSubmitted ? (
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-24 space-y-6"
              >
                <div className="w-20 h-20 bg-amber-500 rounded-full flex items-center justify-center text-black mx-auto">
                  <CheckCircle2 size={40} />
                </div>
                <h3 className="text-3xl font-black uppercase tracking-tighter">Message Sent</h3>
                <p className="text-zinc-500">Thank you for reaching out. An Al-Majid advisor will contact you shortly.</p>
                <button 
                  onClick={() => setIsSubmitted(false)}
                  className="text-amber-500 font-bold uppercase tracking-widest text-xs"
                >
                  Send Another Message
                </button>
              </motion.div>
            ) : (
              <>
                <h3 className="text-3xl font-black uppercase tracking-tighter mb-8">Send a <span className="text-amber-500">Message</span></h3>
                <form className="space-y-6" onSubmit={handleSubmit}>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-[10px] uppercase tracking-widest text-zinc-500 font-bold">Full Name</label>
                      <input type="text" required className="w-full bg-black border border-zinc-800 rounded-xl px-6 py-4 text-white focus:ring-1 focus:ring-amber-500 outline-none transition-all" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] uppercase tracking-widest text-zinc-500 font-bold">Email Address</label>
                      <input type="email" required className="w-full bg-black border border-zinc-800 rounded-xl px-6 py-4 text-white focus:ring-1 focus:ring-amber-500 outline-none transition-all" />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase tracking-widest text-zinc-500 font-bold">Subject</label>
                    <select className="w-full bg-black border border-zinc-800 rounded-xl px-6 py-4 text-white focus:ring-1 focus:ring-amber-500 outline-none transition-all appearance-none">
                      <option>General Inquiry</option>
                      <option>Sales & Showroom</option>
                      <option>Service & Maintenance</option>
                      <option>Finance Options</option>
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase tracking-widest text-zinc-500 font-bold">Message</label>
                    <textarea rows={5} required className="w-full bg-black border border-zinc-800 rounded-xl px-6 py-4 text-white focus:ring-1 focus:ring-amber-500 outline-none transition-all resize-none"></textarea>
                  </div>
                  <button type="submit" className="group relative w-full py-6 bg-amber-500 text-black font-black uppercase tracking-[0.2em] overflow-hidden transition-all hover:bg-white text-[10px] md:text-xs flex items-center justify-center gap-3">
                    <span className="relative z-10">Send Message</span>
                    <Send size={18} className="relative z-10 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
                  </button>
                </form>
              </>
            )}
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
}

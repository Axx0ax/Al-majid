import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';

interface FinanceCalculatorProps {
  initialPrice?: number;
}

const FinanceCalculator = React.memo(function FinanceCalculator({ initialPrice = 450000 }: FinanceCalculatorProps) {
  const [price, setPrice] = useState(initialPrice);
  const [downPaymentPercent, setDownPaymentPercent] = useState(20);
  const [term, setTerm] = useState(60);
  const [interestRate, setInterestRate] = useState(3.5);
  const [monthlyPayment, setMonthlyPayment] = useState(0);

  useEffect(() => {
    const downPayment = price * (downPaymentPercent / 100);
    const loanAmount = price - downPayment;
    const monthlyRate = (interestRate / 100) / 12;
    
    if (monthlyRate === 0) {
      setMonthlyPayment(loanAmount / term);
    } else {
      const payment = (loanAmount * monthlyRate * Math.pow(1 + monthlyRate, term)) / (Math.pow(1 + monthlyRate, term) - 1);
      setMonthlyPayment(payment);
    }
  }, [price, downPaymentPercent, term, interestRate]);

  return (
    <section id="calculator" className="py-24 bg-zinc-900/50 rounded-[3rem] border border-zinc-800">
      <div className="container mx-auto px-6 text-center">
        <h2 className="text-4xl md:text-6xl font-black uppercase tracking-tighter mb-12">
          Bespoke <span className="text-amber-500">Financing</span>
        </h2>
        
        <div className="max-w-5xl mx-auto bg-black p-8 md:p-16 border border-zinc-800 rounded-[2.5rem] shadow-2xl">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 text-left">
            <div className="space-y-12">
              <div className="space-y-6">
                <div className="flex justify-between items-end">
                  <label className="text-[10px] uppercase tracking-widest text-zinc-500 font-bold">Vehicle Price (AED)</label>
                  <div className="text-2xl font-black text-white">AED {price.toLocaleString()}</div>
                </div>
                <input 
                  type="range" 
                  min="100000" 
                  max="2000000" 
                  step="10000" 
                  value={price}
                  onChange={(e) => setPrice(Number(e.target.value))}
                  className="w-full h-1.5 bg-zinc-800 rounded-lg appearance-none cursor-pointer accent-amber-500" 
                />
              </div>

              <div className="space-y-6">
                <div className="flex justify-between items-end">
                  <label className="text-[10px] uppercase tracking-widest text-zinc-500 font-bold">Initial Deposit (%)</label>
                  <div className="text-2xl font-black text-white">{downPaymentPercent}% <span className="text-xs text-zinc-500 font-medium">(AED {(price * (downPaymentPercent/100)).toLocaleString()})</span></div>
                </div>
                <input 
                  type="range" 
                  min="0" 
                  max="80" 
                  step="5"
                  value={downPaymentPercent}
                  onChange={(e) => setDownPaymentPercent(Number(e.target.value))}
                  className="w-full h-1.5 bg-zinc-800 rounded-lg appearance-none cursor-pointer accent-amber-500" 
                />
              </div>

              <div className="grid grid-cols-2 gap-8">
                <div className="space-y-6">
                  <div className="flex justify-between items-end">
                    <label className="text-[10px] uppercase tracking-widest text-zinc-500 font-bold">Term (Months)</label>
                    <div className="text-xl font-black text-white">{term}</div>
                  </div>
                  <select 
                    value={term}
                    onChange={(e) => setTerm(Number(e.target.value))}
                    className="w-full bg-zinc-900 border border-zinc-800 rounded-xl px-4 py-3 text-white focus:ring-1 focus:ring-amber-500 outline-none appearance-none font-bold"
                  >
                    {[12, 24, 36, 48, 60, 72, 84].map(m => <option key={m} value={m}>{m} Months</option>)}
                  </select>
                </div>
                <div className="space-y-6">
                  <div className="flex justify-between items-end">
                    <label className="text-[10px] uppercase tracking-widest text-zinc-500 font-bold">Interest Rate (%)</label>
                    <div className="text-xl font-black text-white">{interestRate}%</div>
                  </div>
                  <input 
                    type="number" 
                    step="0.1"
                    value={interestRate}
                    onChange={(e) => setInterestRate(Number(e.target.value))}
                    className="w-full bg-zinc-900 border border-zinc-800 rounded-xl px-4 py-3 text-white focus:ring-1 focus:ring-amber-500 outline-none font-bold"
                  />
                </div>
              </div>
            </div>

            <div className="flex flex-col justify-between p-6 md:p-12 bg-zinc-900/30 rounded-[2rem] border border-zinc-800/50">
              <div className="space-y-10">
                <div className="space-y-3">
                  <div className="text-[10px] uppercase tracking-[0.2em] text-zinc-500 font-bold">Estimated Monthly Installment</div>
                  <div className="flex flex-col md:flex-row md:items-baseline gap-1 md:gap-3">
                    <span className="text-2xl md:text-3xl font-black text-amber-500/50 uppercase">AED</span>
                    <div className="text-5xl md:text-7xl font-black text-amber-500 tracking-tighter">
                      {Math.round(monthlyPayment).toLocaleString()}
                    </div>
                    <span className="text-xs md:text-lg text-zinc-600 font-bold uppercase tracking-widest">/ Month</span>
                  </div>
                </div>
                
                <div className="space-y-4 pt-8 border-t border-zinc-800/50">
                  <div className="flex flex-col sm:flex-row justify-between text-[11px] uppercase tracking-widest gap-1 sm:gap-4">
                    <span className="text-zinc-500 font-bold">Total Loan Amount</span>
                    <span className="text-white font-black">AED {(price - (price * (downPaymentPercent/100))).toLocaleString()}</span>
                  </div>
                  <div className="flex flex-col sm:flex-row justify-between text-[11px] uppercase tracking-widest gap-1 sm:gap-4">
                    <span className="text-zinc-500 font-bold">Total Interest Payable</span>
                    <span className="text-white font-black">AED {Math.round((monthlyPayment * term) - (price - (price * (downPaymentPercent/100)))).toLocaleString()}</span>
                  </div>
                  <div className="flex flex-col sm:flex-row justify-between text-[11px] uppercase tracking-widest gap-1 sm:gap-4">
                    <span className="text-zinc-500 font-bold">Total Cost of Vehicle</span>
                    <span className="text-white font-black">AED {Math.round((monthlyPayment * term) + (price * (downPaymentPercent/100))).toLocaleString()}</span>
                  </div>
                </div>
              </div>

              <button 
                onClick={() => window.dispatchEvent(new CustomEvent('open-quote', { detail: { model: initialPrice === 450000 ? 'General Inquiry' : '' } }))}
                className="group relative w-full py-6 bg-white text-black font-black uppercase tracking-[0.25em] overflow-hidden transition-all hover:bg-amber-500 mt-10 shadow-2xl shadow-white/5 text-[10px] md:text-xs px-8 text-center flex items-center justify-center gap-4 leading-tight"
              >
                <span className="relative z-10 block">Request Official Quotation</span>
                <ArrowRight size={18} className="relative z-10 transition-transform group-hover:translate-x-2 shrink-0" />
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-black/5 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
});

export default FinanceCalculator;

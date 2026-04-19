import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Button } from '@/components/ui/button';
import { Calculator, Info, TrendingUp, ChevronRight, CreditCard, CheckCircle2, ArrowLeft, Wallet } from 'lucide-react';

export function EMICalculator() {
  const [amount, setAmount] = useState(10000);
  const [rate, setRate] = useState(12);
  const [tenure, setTenure] = useState(12);
  const [emi, setEmi] = useState(0);
  const [totalInterest, setTotalInterest] = useState(0);
  const [selectedEmi, setSelectedEmi] = useState<any>(null);
  const [isPaying, setIsPaying] = useState(false);
  const [paymentSuccess, setPaymentSuccess] = useState(false);

  useEffect(() => {
    calculateEmi();
  }, [amount, rate, tenure]);

  const calculateEmi = () => {
    const p = amount;
    const r = rate / 12 / 100;
    const n = tenure;
    if (r === 0) {
      setEmi(Math.round(p / n));
      setTotalInterest(0);
      return;
    }
    const emiVal = (p * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
    setEmi(Math.round(emiVal));
    setTotalInterest(Math.round(emiVal * n - p));
  };

  const handlePayment = () => {
    setIsPaying(true);
    // Simulate real payment processing
    setTimeout(() => {
      setIsPaying(false);
      setPaymentSuccess(true);
      window.dispatchEvent(new CustomEvent('app-notify', { detail: `Payment for ${selectedEmi.item} successful!` }));
      
      // Reset after success view
      setTimeout(() => {
        setPaymentSuccess(false);
        setSelectedEmi(null);
      }, 3000);
    }, 2000);
  };

  if (selectedEmi) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="glass-card p-8 rounded-[2.5rem] space-y-8 min-h-[500px] flex flex-col"
      >
        <div className="flex items-center gap-4">
          <Button 
            variant="ghost" 
            size="icon" 
            onClick={() => setSelectedEmi(null)}
            className="rounded-full hover:bg-slate-100"
          >
            <ArrowLeft className="w-6 h-6" />
          </Button>
          <h2 className="text-2xl font-black tracking-tight">Payment Details</h2>
        </div>

        <AnimatePresence mode="wait">
          {paymentSuccess ? (
            <motion.div
              key="success"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex-grow flex flex-col items-center justify-center text-center space-y-6"
            >
              <div className="w-24 h-24 bg-emerald-100 rounded-full flex items-center justify-center text-emerald-500 shadow-xl shadow-emerald-100/50">
                <CheckCircle2 className="w-12 h-12" />
              </div>
              <div className="space-y-2">
                <h3 className="text-3xl font-black text-slate-800">Payment Success!</h3>
                <p className="text-slate-500 font-medium">Your installment for {selectedEmi.item} has been processed.</p>
              </div>
              <div className="p-6 bg-slate-50 rounded-3xl border border-slate-100 w-full max-w-xs">
                <div className="text-[10px] font-bold text-slate-400 uppercase mb-1">Transaction ID</div>
                <div className="font-mono text-xs font-bold text-slate-600">FP-TXN-992837465</div>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="details"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="space-y-8 flex-grow"
            >
              <div className="flex items-center gap-6 p-6 bg-slate-50 rounded-[2rem] border border-slate-100">
                <div className="w-20 h-20 bg-white rounded-3xl flex items-center justify-center text-4xl shadow-sm">
                  {selectedEmi.id === 1 ? '📱' : selectedEmi.id === 2 ? '💻' : '👟'}
                </div>
                <div>
                  <h3 className="text-xl font-black text-slate-800">{selectedEmi.item}</h3>
                  <p className="text-sm text-slate-500 font-bold uppercase tracking-wider">{selectedEmi.bank}</p>
                </div>
              </div>

              <div className="space-y-4">
                <h4 className="text-sm font-black text-slate-800 uppercase tracking-widest px-2">Installment Summary</h4>
                <div className="glass-card p-6 rounded-3xl border-slate-100 space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-sm font-bold text-slate-500">Current Installment</span>
                    <span className="text-lg font-black text-primary">{selectedEmi.amount}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm font-bold text-slate-500">Remaining Tenure</span>
                    <span className="text-sm font-black text-slate-800">{selectedEmi.remaining} Months</span>
                  </div>
                  <div className="w-full h-px bg-slate-100" />
                  <div className="flex justify-between items-center">
                    <span className="text-sm font-bold text-slate-800">Total Due Today</span>
                    <span className="text-xl font-black text-primary">{selectedEmi.amount}</span>
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <h4 className="text-sm font-black text-slate-800 uppercase tracking-widest px-2">Select Payment Method</h4>
                <div className="grid grid-cols-1 gap-3">
                  <div className="p-4 bg-primary/5 border-2 border-primary rounded-2xl flex items-center justify-between cursor-pointer">
                    <div className="flex items-center gap-3">
                      <Wallet className="w-5 h-5 text-primary" />
                      <span className="font-bold text-slate-800">FlexiPay Balance</span>
                    </div>
                    <span className="text-xs font-black text-primary">$16,450.00</span>
                  </div>
                  <div className="p-4 bg-white border border-slate-100 rounded-2xl flex items-center justify-between cursor-pointer hover:bg-slate-50">
                    <div className="flex items-center gap-3">
                      <CreditCard className="w-5 h-5 text-slate-400" />
                      <span className="font-bold text-slate-600">Linked Card (•••• 4242)</span>
                    </div>
                  </div>
                </div>
              </div>

              <Button 
                onClick={handlePayment}
                disabled={isPaying}
                className="w-full py-8 rounded-[2rem] gradient-bg text-white font-black text-lg shadow-xl hover:scale-[1.02] transition-all disabled:opacity-70"
              >
                {isPaying ? (
                  <div className="flex items-center gap-3">
                    <div className="w-5 h-5 border-4 border-white/30 border-t-white rounded-full animate-spin" />
                    Processing...
                  </div>
                ) : (
                  `Pay ${selectedEmi.amount} Now`
                )}
              </Button>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="glass-card p-8 rounded-[2rem] space-y-8"
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 bg-primary/10 rounded-2xl flex items-center justify-center text-primary">
            <Calculator className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-2xl font-black tracking-tight">EMI Calculator</h2>
            <p className="text-sm text-slate-500 font-medium">Plan your payments easily</p>
          </div>
        </div>
        <Button variant="ghost" size="icon" className="text-slate-400">
          <Info className="w-5 h-5" />
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="space-y-6">
          <div className="space-y-3">
            <div className="flex justify-between">
              <label className="text-sm font-bold text-slate-700 uppercase tracking-wider">Loan Amount</label>
              <span className="text-primary font-black">${amount.toLocaleString()}</span>
            </div>
            <input
              type="range"
              min="1000"
              max="50000"
              step="500"
              value={amount}
              onChange={(e) => setAmount(Number(e.target.value))}
              className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-primary"
            />
          </div>

          <div className="space-y-3">
            <div className="flex justify-between">
              <label className="text-sm font-bold text-slate-700 uppercase tracking-wider">Interest Rate</label>
              <span className="text-primary font-black">{rate}%</span>
            </div>
            <input
              type="range"
              min="0"
              max="24"
              step="0.5"
              value={rate}
              onChange={(e) => setRate(Number(e.target.value))}
              className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-primary"
            />
          </div>

          <div className="space-y-3">
            <div className="flex justify-between">
              <label className="text-sm font-bold text-slate-700 uppercase tracking-wider">Tenure (Months)</label>
              <span className="text-primary font-black">{tenure}m</span>
            </div>
            <input
              type="range"
              min="3"
              max="60"
              step="3"
              value={tenure}
              onChange={(e) => setTenure(Number(e.target.value))}
              className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-primary"
            />
          </div>
        </div>

        <div className="bg-slate-50 rounded-3xl p-8 flex flex-col justify-center items-center text-center space-y-4 border border-slate-100">
          <div className="text-sm font-bold text-slate-400 uppercase tracking-[0.2em]">Monthly EMI</div>
          <AnimatePresence mode="wait">
            <motion.div
              key={emi}
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="text-5xl font-black text-primary tracking-tighter"
            >
              ${emi.toLocaleString()}
            </motion.div>
          </AnimatePresence>
          
          <div className="w-full h-px bg-slate-200 my-2" />
          
          <div className="grid grid-cols-2 gap-4 w-full">
            <div className="text-left">
              <div className="text-[10px] font-bold text-slate-400 uppercase">Total Interest</div>
              <div className="text-sm font-bold text-slate-700">${totalInterest.toLocaleString()}</div>
            </div>
            <div className="text-right">
              <div className="text-[10px] font-bold text-slate-400 uppercase">Total Payable</div>
              <div className="text-sm font-bold text-slate-700">${(amount + totalInterest).toLocaleString()}</div>
            </div>
          </div>

          <Button className="w-full gradient-bg text-white rounded-2xl py-6 font-bold shadow-lg hover:scale-[1.02] transition-transform">
            <TrendingUp className="w-4 h-4 mr-2" />
            Apply for this Loan
          </Button>
        </div>
      </div>

      <div className="space-y-6 pt-8 border-t border-slate-100">
        <div className="flex items-center justify-between">
          <h3 className="text-xl font-black tracking-tight">My Active EMIs</h3>
          <span className="bg-primary/10 text-primary px-3 py-1 rounded-full text-[10px] font-black uppercase">3 Active</span>
        </div>
        
        <div className="space-y-4">
          {[
            { id: 1, item: 'iPhone 15 Pro', bank: 'HDFC Bank', amount: '$120.00', remaining: '8/12', progress: 66 },
            { id: 2, item: 'MacBook Air M2', bank: 'FlexiPay Direct', amount: '$85.50', remaining: '4/24', progress: 16 },
            { id: 3, item: 'Nike Air Max', bank: 'FlexiPay Direct', amount: '$45.00', remaining: '2/3', progress: 66 },
          ].map((emi) => (
            <div 
              key={emi.id} 
              onClick={() => setSelectedEmi(emi)}
              className="p-6 bg-slate-50 rounded-3xl border border-slate-100 space-y-4 hover:bg-white hover:shadow-xl transition-all group cursor-pointer"
            >
              <div className="flex justify-between items-start">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center text-2xl shadow-sm group-hover:scale-110 transition-transform">
                    {emi.id === 1 ? '📱' : emi.id === 2 ? '💻' : '👟'}
                  </div>
                  <div>
                    <div className="font-black text-slate-800">{emi.item}</div>
                    <div className="text-[10px] font-bold text-slate-400 uppercase">{emi.bank}</div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="font-black text-primary">{emi.amount}</div>
                  <div className="text-[10px] font-bold text-slate-400 uppercase">Per Month</div>
                </div>
              </div>
              
              <div className="space-y-2">
                <div className="flex justify-between text-[10px] font-black uppercase tracking-wider">
                  <span className="text-slate-400">Repayment Progress</span>
                  <span className="text-primary">{emi.remaining} Months</span>
                </div>
                <div className="w-full h-2 bg-slate-200 rounded-full overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: `${emi.progress}%` }}
                    transition={{ duration: 1, delay: 0.5 }}
                    className="h-full gradient-bg"
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

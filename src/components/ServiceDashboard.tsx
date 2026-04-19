import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ArrowLeft, 
  Smartphone, 
  Flame, 
  GraduationCap, 
  Zap, 
  Lightbulb, 
  Droplets, 
  Wifi, 
  ShieldCheck,
  CheckCircle2,
  AlertCircle,
  CreditCard,
  Building,
  User,
  Hash,
  DollarSign
} from 'lucide-react';
import { Button } from '@/components/ui/button';

interface ServiceDashboardProps {
  serviceId: string;
  onBack: () => void;
}

const rechargePlans = [
  { id: 'p1', category: 'Popular', price: 15, data: '1GB/Day', validity: '24 Days', talktime: 'Unlimited', desc: 'Best selling budget pack' },
  { id: 'p2', category: 'Popular', price: 25, data: '2GB/Day', validity: '28 Days', talktime: 'Unlimited', desc: 'True 5G Unlimited data included' },
  { id: 'p3', category: 'Popular', price: 45, data: '3GB/Day', validity: '28 Days', talktime: 'Unlimited', desc: 'Entertainment pack with Disney+' },
  { id: 'b1', category: 'Budget', price: 5, data: '500MB', validity: '1 Day', talktime: 'Local/STD', desc: 'Emergency browsing pack' },
  { id: 'b2', category: 'Budget', price: 10, data: '2GB', validity: '7 Days', talktime: 'None', desc: 'Data only weekly pack' },
  { id: 'l1', category: 'Long Term', price: 199, data: '2GB/Day', validity: '365 Days', talktime: 'Unlimited', desc: 'Annual saver with 5G access' },
  { id: 'l2', category: 'Long Term', price: 99, data: '1.5GB/Day', validity: '84 Days', talktime: 'Unlimited', desc: 'Quarterly value pack' },
];

const serviceData: Record<string, { name: string; icon: any; color: string; fields: any[]; plans?: any[] }> = {
  recharge: {
    name: 'Mobile Recharge',
    icon: Smartphone,
    color: 'bg-blue-500',
    plans: rechargePlans,
    fields: [
      { label: 'Mobile Number', type: 'tel', icon: Smartphone, placeholder: 'Enter 10-digit number' },
      { label: 'Operator', type: 'select', icon: Building, options: ['Jio', 'Airtel', 'VI', 'BSNL'] },
    ]
  },
  gas: {
    name: 'Gas Bill',
    icon: Flame,
    color: 'bg-orange-500',
    fields: [
      { label: 'Consumer ID', type: 'text', icon: User, placeholder: 'Enter Consumer ID' },
      { label: 'Provider', type: 'select', icon: Building, options: ['Indane', 'HP Gas', 'Bharat Gas'] },
      { label: 'Amount', type: 'number', icon: DollarSign, placeholder: 'Amount automatically fetched...' }
    ]
  },
  electricity: {
    name: 'Electricity',
    icon: Lightbulb,
    color: 'bg-amber-500',
    fields: [
      { label: 'Service Number', type: 'text', icon: Hash, placeholder: 'Enter Service Number' },
      { label: 'Board', type: 'select', icon: Building, options: ['State Board 1', 'State Board 2'] },
      { label: 'Amount', type: 'number', icon: DollarSign, placeholder: 'Fetching bill...' }
    ]
  },
  internet: {
    name: 'Broadband',
    icon: Wifi,
    color: 'bg-indigo-500',
    fields: [
      { label: 'Customer ID', type: 'text', icon: User, placeholder: 'Enter ID' },
      { label: 'Provider', type: 'select', icon: Building, options: ['Excitel', 'ACT', 'Hathway'] },
      { label: 'Amount', type: 'number', icon: DollarSign, placeholder: 'Enter amount' }
    ]
  },
  tuition: {
    name: 'Tuition Fees',
    icon: GraduationCap,
    color: 'bg-purple-500',
    fields: [
      { label: 'Student ID', type: 'text', icon: Hash, placeholder: 'Enter ID' },
      { label: 'Institution', type: 'text', icon: Building, placeholder: 'Enter School/College Name' },
      { label: 'Amount', type: 'number', icon: DollarSign, placeholder: 'Enter Fees' }
    ]
  },
  water: {
    name: 'Water Bill',
    icon: Droplets,
    color: 'bg-cyan-500',
    fields: [
      { label: 'Consumer Number', type: 'text', icon: Hash, placeholder: 'Enter Number' },
      { label: 'Municipality', type: 'select', icon: Building, options: ['City Council', 'Water Board'] },
      { label: 'Amount', type: 'number', icon: DollarSign, placeholder: 'Fetching bill...' }
    ]
  }
};

export function ServiceDashboard({ serviceId, onBack }: ServiceDashboardProps) {
  const service = serviceData[serviceId] || { 
    name: 'Service Details', 
    icon: ShieldCheck, 
    color: 'bg-primary',
    fields: [{ label: 'Account ID', type: 'text', icon: Hash, placeholder: 'Enter details' }]
  };

  const [step, setStep] = useState<'details' | 'plans' | 'confirm' | 'processing' | 'success'>('details');
  const [formData, setFormData] = useState<Record<string, string>>({});
  const [selectedPlan, setSelectedPlan] = useState<any>(null);
  const [activeCategory, setActiveCategory] = useState('Popular');
  const [validationInfo, setValidationInfo] = useState<{ name?: string; pack?: string; valid: boolean; operator?: string } | null>(null);
  const [isValidating, setIsValidating] = useState(false);

  // Mock real-time validation logic
  useEffect(() => {
    const idKey = Object.keys(formData).find(k => 
      k.toLowerCase().includes('id') || k.toLowerCase().includes('number')
    );
    const idValue = idKey ? formData[idKey] : '';

    if (idValue.length >= 8) {
      setIsValidating(true);
      const timer = setTimeout(() => {
        const detectedInfo: { name?: string; pack?: string; valid: boolean; operator?: string } = {
          name: idValue.startsWith('9') || idValue.startsWith('1234') ? 'John Doe' : 'Sheikh Hasnat',
          pack: serviceId === 'recharge' ? '2GB/Day - 28 Days' : 'Premium Monthly Plan',
          valid: true
        };

        // Powerful Auto-Operator Detection for Recharge
        if (serviceId === 'recharge' && idValue.length === 10) {
          let operator = '';
          if (idValue.startsWith('9')) operator = 'Airtel';
          else if (idValue.startsWith('8')) operator = 'Jio';
          else if (idValue.startsWith('7')) operator = 'VI';
          else if (idValue.startsWith('6')) operator = 'BSNL';
          
          if (operator && !formData['Operator']) {
            setFormData(prev => ({ ...prev, 'Operator': operator }));
            detectedInfo.operator = operator;
          }
        }

        setValidationInfo(detectedInfo);
        setIsValidating(false);
      }, 800);
      return () => clearTimeout(timer);
    } else {
      setValidationInfo(null);
    }
  }, [formData, serviceId]);

  const playSuccessSound = () => {
    try {
      const audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
      const oscillator = audioCtx.createOscillator();
      const gainNode = audioCtx.createGain();

      oscillator.type = 'sine';
      oscillator.connect(gainNode);
      gainNode.connect(audioCtx.destination);

      const now = audioCtx.currentTime;
      // Arpeggio effect for "success"
      oscillator.frequency.setValueAtTime(523.25, now); // C5
      oscillator.frequency.exponentialRampToValueAtTime(659.25, now + 0.1); // E5
      oscillator.frequency.exponentialRampToValueAtTime(783.99, now + 0.2); // G5
      oscillator.frequency.exponentialRampToValueAtTime(1046.50, now + 0.3); // C6

      gainNode.gain.setValueAtTime(0, now);
      gainNode.gain.linearRampToValueAtTime(0.2, now + 0.05);
      gainNode.gain.linearRampToValueAtTime(0, now + 0.5);

      oscillator.start();
      oscillator.stop(now + 0.5);
    } catch (e) {
      console.warn('Audio context failed', e);
    }
  };

  const handleProcess = () => {
    setStep('processing');
    setTimeout(() => {
      setStep('success');
      playSuccessSound();
      window.dispatchEvent(new CustomEvent('app-notify', { detail: `${service.name} payment successful!` }));
    }, 2500);
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 1.05 }}
      className="glass-card p-8 rounded-[2.5rem] min-h-[500px] flex flex-col relative overflow-hidden"
    >
      {/* Background decoration */}
      <div className={`absolute -top-24 -right-24 w-64 h-64 ${service.color} opacity-5 blur-3xl rounded-full`} />
      
      <div className="flex items-center gap-4 mb-8 relative z-10">
        <Button 
          variant="ghost" 
          size="icon" 
          onClick={onBack}
          className="rounded-full hover:bg-slate-100"
        >
          <ArrowLeft className="w-6 h-6" />
        </Button>
        <div>
          <h2 className="text-2xl font-black tracking-tight">{service.name}</h2>
          <p className="text-sm text-slate-500 font-medium">Safe & Secure Payment</p>
        </div>
      </div>

      <AnimatePresence mode="wait">
        {step === 'details' && (
          <motion.div
            key="details"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="space-y-6 flex-grow"
          >
            <div className="space-y-4">
              {service.fields.map((field, i) => (
                <div key={i} className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 px-2">{field.label}</label>
                  <div className="relative group">
                    <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-primary transition-colors">
                      <field.icon className="w-5 h-5" />
                    </div>
                    {field.type === 'select' ? (
                      <div className="relative">
                        <select 
                          className="w-full bg-slate-50 border border-slate-100 rounded-2xl py-4 pl-12 pr-4 text-sm font-bold focus:ring-2 focus:ring-primary/20 outline-none transition-all appearance-none"
                          onChange={(e) => setFormData({ ...formData, [field.label]: e.target.value })}
                          value={formData[field.label] || ''}
                        >
                          <option value="">Select {field.label}</option>
                          {field.options?.map((opt: string) => (
                            <option key={opt} value={opt}>{opt}</option>
                          ))}
                        </select>
                        {field.label === 'Operator' && formData['Operator'] && (
                          <motion.div 
                            initial={{ opacity: 0, x: 10 }}
                            animate={{ opacity: 1, x: 0 }}
                            className="absolute right-10 top-1/2 -translate-y-1/2 px-2 py-1 bg-primary/10 text-primary text-[8px] font-black rounded-lg uppercase tracking-wider"
                          >
                            Auto-detected
                          </motion.div>
                        )}
                        <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400">
                          <Building className="w-4 h-4" />
                        </div>
                      </div>
                    ) : (
                      <input 
                        type={field.type}
                        placeholder={field.placeholder}
                        value={formData[field.label] || ''}
                        className="w-full bg-slate-50 border border-slate-100 rounded-2xl py-4 pl-12 pr-4 text-sm font-bold focus:ring-2 focus:ring-primary/20 outline-none transition-all"
                        onChange={(e) => setFormData({ ...formData, [field.label]: e.target.value })}
                      />
                    )}
                  </div>
                  {/* Real-time Validation Info */}
                  {(field.label.toLowerCase().includes('id') || field.label.toLowerCase().includes('number')) && (
                    <AnimatePresence>
                      {isValidating && (
                        <motion.div 
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          className="flex items-center gap-2 px-4 py-1"
                        >
                          <div className="w-3 h-3 border-2 border-primary/20 border-t-primary rounded-full animate-spin" />
                          <span className="text-[10px] font-bold text-slate-400">Verifying customer...</span>
                        </motion.div>
                      )}
                      {validationInfo && !isValidating && (
                        <motion.div 
                          initial={{ opacity: 0, y: -10 }}
                          animate={{ opacity: 1, y: 0 }}
                          className="mt-2 p-4 bg-emerald-50 rounded-2xl border border-emerald-100 space-y-1"
                        >
                          <div className="flex items-center justify-between">
                            <span className="text-[10px] font-black uppercase tracking-widest text-emerald-600">Customer Found</span>
                            <div className="flex items-center gap-1 text-[10px] font-bold text-emerald-600">
                              <CheckCircle2 className="w-3 h-3" />
                              Active
                            </div>
                          </div>
                          <div className="text-sm font-black text-slate-800">{validationInfo.name}</div>
                          <div className="flex items-center gap-2 mt-1">
                            <div className="px-2 py-0.5 bg-emerald-500 text-white text-[9px] font-black rounded-lg uppercase tracking-tighter">Current Pack</div>
                            <div className="text-[10px] font-bold text-slate-500">{validationInfo.pack}</div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  )}
                </div>
              ))}
            </div>

            <Button 
              disabled={isValidating || !validationInfo?.valid}
              onClick={() => {
                if (service.plans) setStep('plans');
                else setStep('confirm');
              }}
              className="w-full py-8 mt-4 rounded-[2rem] gradient-bg text-white font-black text-lg active-press shadow-xl disabled:opacity-50"
            >
              {service.plans ? 'Browse Plans' : 'Continue'}
            </Button>
          </motion.div>
        )}

        {step === 'plans' && (
          <motion.div
            key="plans"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="space-y-6 flex-grow overflow-y-auto max-h-[60vh] pr-2 custom-scrollbar"
          >
            {/* Category Filter */}
            <div className="flex gap-2 sticky top-0 bg-white/80 backdrop-blur-md py-2 z-10 overflow-x-auto no-scrollbar">
              {['Popular', 'Budget', 'Long Term'].map(cat => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-6 py-2 rounded-full text-[10px] font-black uppercase tracking-widest whitespace-nowrap transition-all ${
                    activeCategory === cat 
                      ? 'bg-primary text-white shadow-lg' 
                      : 'bg-slate-50 text-slate-400 hover:bg-slate-100'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Plans List */}
            <div className="space-y-4">
              {service.plans?.filter(p => p.category === activeCategory).map((plan, i) => (
                <motion.div
                  key={plan.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05 }}
                  onClick={() => {
                    setSelectedPlan(plan);
                    setFormData(prev => ({ ...prev, 'Amount': plan.price.toString() }));
                    setStep('confirm');
                  }}
                  className="glass-card p-6 rounded-[2rem] border border-slate-100 hover:border-primary/30 cursor-pointer transition-all group relative overflow-hidden"
                >
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <div className="text-3xl font-black text-slate-900 group-hover:text-primary transition-colors">
                        ${plan.price}
                      </div>
                      <div className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Unlimited Plan</div>
                    </div>
                    <div className="text-right">
                      <div className="text-sm font-black text-slate-800">{plan.data}</div>
                      <div className="text-[10px] font-bold text-slate-500 uppercase">{plan.validity} Validity</div>
                    </div>
                  </div>
                  
                  <div className="bg-slate-50 p-3 rounded-xl border border-slate-100 flex items-center justify-between">
                    <span className="text-[10px] font-bold text-slate-600">{plan.desc}</span>
                    <ArrowLeft className="w-4 h-4 text-slate-300 group-hover:text-primary rotate-180 transition-all" />
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}

        {step === 'confirm' && (
          <motion.div
            key="confirm"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="space-y-8 flex-grow"
          >
            <div className="p-6 bg-slate-50 rounded-[2rem] border border-slate-100 space-y-4 shadow-inner">
              <div className="flex justify-between items-center text-sm font-bold text-slate-500">
                <span className="uppercase tracking-widest text-[10px]">Payment Summary</span>
                <span className="px-3 py-1 bg-white rounded-full text-primary border border-slate-100 shadow-sm">FlexiPay BNPL</span>
              </div>
              <div className="space-y-3">
                {Object.entries(formData).map(([k, v]) => (
                  <div key={k} className="flex justify-between items-center">
                    <span className="text-slate-400 font-bold text-xs">{k}</span>
                    <span className="text-slate-800 font-black">{k === 'Amount' ? `$${v}` : v}</span>
                  </div>
                ))}
                {validationInfo?.name && (
                  <div className="flex justify-between items-center p-3 bg-white rounded-xl border border-slate-100 shadow-sm mt-2">
                    <div className="flex flex-col">
                      <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest leading-none">Account Holder</span>
                      <span className="text-sm font-black text-primary uppercase">{validationInfo.name}</span>
                    </div>
                    <div className="text-right">
                      <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest leading-none">Plan</span>
                      <div className="text-[10px] font-bold text-slate-600">{validationInfo.pack}</div>
                    </div>
                  </div>
                )}
              </div>
              <div className="h-px bg-slate-200" />
              <div className="flex justify-between items-center">
                <span className="text-slate-800 font-black">Total Payable</span>
                <span className="text-2xl font-black text-primary">$45.00</span>
              </div>
            </div>

            <div className="flex items-start gap-3 p-4 bg-amber-50 rounded-2xl border border-amber-100">
              <AlertCircle className="w-5 h-5 text-amber-500 shrink-0" />
              <p className="text-[10px] text-amber-700 font-bold italic">
                By clicking pay, you agree to convert this payment into interest-free EMI over 3 months.
              </p>
            </div>

            <div className="flex gap-4">
              <Button 
                variant="ghost"
                onClick={() => service.plans ? setStep('plans') : setStep('details')}
                className="flex-1 py-8 rounded-[2rem] font-black border-2 border-slate-100"
              >
                Back
              </Button>
              <Button 
                onClick={handleProcess}
                className="flex-[2] py-8 rounded-[2rem] gradient-bg text-white font-black text-lg active-press shadow-xl"
              >
                Pay Now
              </Button>
            </div>
          </motion.div>
        )}

        {step === 'processing' && (
          <motion.div
            key="processing"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex-grow flex flex-col items-center justify-center text-center space-y-8"
          >
            <div className="relative">
              <motion.div 
                animate={{ rotate: 360 }}
                transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                className="w-24 h-24 border-8 border-primary/20 border-t-primary rounded-full"
              />
              <motion.div 
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 1.5, repeat: Infinity }}
                className="absolute inset-0 flex items-center justify-center"
              >
                <ShieldCheck className="w-10 h-10 text-primary" />
              </motion.div>
            </div>
            <div className="space-y-2">
              <h3 className="text-2xl font-black text-slate-800 tracking-tight">Processing Payment</h3>
              <p className="text-sm text-slate-500 font-bold">Verifying transaction with your bank...</p>
            </div>
          </motion.div>
        )}

        {step === 'success' && (
          <motion.div
            key="success"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex-grow flex flex-col items-center justify-center text-center space-y-8 relative"
          >
            {/* VFX Particles */}
            {[...Array(12)].map((_, i) => (
              <motion.div
                key={i}
                initial={{ scale: 0, x: 0, y: 0 }}
                animate={{ 
                  scale: [0, 1, 0],
                  x: (Math.random() - 0.5) * 200,
                  y: (Math.random() - 0.5) * 200,
                  rotate: Math.random() * 360
                }}
                transition={{ 
                  duration: 1.5,
                  delay: 0.1,
                  ease: "easeOut"
                }}
                className={`absolute w-3 h-3 rounded-full ${['bg-emerald-400', 'bg-blue-400', 'bg-amber-400', 'bg-purple-400'][i % 4]}`}
              />
            ))}

            <motion.div 
              initial={{ scale: 0.5 }}
              animate={{ scale: [1, 1.1, 1] }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="w-32 h-32 bg-emerald-500 rounded-full flex items-center justify-center text-white shadow-2xl shadow-emerald-500/50 relative z-10"
            >
              <CheckCircle2 className="w-16 h-16" />
            </motion.div>
            <div className="space-y-2">
              <h3 className="text-3xl font-black text-slate-800 tracking-tight">Payment Successful!</h3>
              <p className="text-sm text-slate-500 font-bold max-w-xs mx-auto">Your {service.name} payment has been processed and converted to 3 interest-free EMIs.</p>
            </div>
            
            <div className="w-full max-w-xs p-6 bg-slate-50 rounded-[2rem] border border-slate-100 space-y-4">
              <div className="flex justify-between text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                <span>Receipt Number</span>
                <span>FP-2024-00129</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-slate-800 font-black">Paid using</span>
                <span className="flex items-center gap-2 text-primary font-black">
                  <CreditCard className="w-4 h-4" />
                  Direct Pay
                </span>
              </div>
            </div>

            <Button 
              onClick={onBack}
              className="w-full py-8 rounded-[2rem] bg-slate-900 text-white font-black text-lg active-press"
            >
              Done
            </Button>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

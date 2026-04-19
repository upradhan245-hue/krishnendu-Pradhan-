import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowUpRight, Sparkles, Shield, Gift, Globe, ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

const slides = [
  {
    id: 'credit',
    type: 'main',
    badge: 'Exclusive Offer',
    badgeIcon: Sparkles,
    title: <>Unlock Your <br /> <span className="text-accent drop-shadow-sm">Credit Limit</span></>,
    description: <>Get up to <span className="text-white font-black">$5,000</span> instantly. Shop now and pay in flexible installments.</>,
    bgColor: 'gradient-bg',
    cardText: '•••• 4242',
    cardSub: 'FlexiPay Platinum',
    extra: { label: '0%', sub: 'Interest' }
  },
  {
    id: 'premium',
    type: 'luxury',
    badge: 'Elite Membership',
    badgeIcon: Shield,
    title: <>Precision <br /> <span className="text-emerald-300 drop-shadow-sm">Metal Cards</span></>,
    description: <>Upgrade to our Titanium tier for 5% cashback and global airport lounge access.</>,
    bgColor: 'bg-slate-950',
    cardText: 'PREMIUM',
    cardSub: 'Elite Member',
    accentColor: 'rose-500'
  },
  {
    id: 'global',
    type: 'borderless',
    badge: 'Worldwide Sync',
    badgeIcon: Globe,
    title: <>Send Money <br /> <span className="text-blue-300 drop-shadow-sm">Anywhere</span></>,
    description: <>Real-time international transfers with zero hidden markups. Safe. Swift. Global.</>,
    bgColor: 'bg-indigo-900',
    cardText: 'GLOBAL',
    cardSub: 'Secure Sync',
    accentColor: 'indigo-500'
  }
];

export function Banner({ onLearnMore }: { onLearnMore?: () => void }) {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [direction, setDirection] = useState(0);

  const paginate = (newDirection: number) => {
    setDirection(newDirection);
    setCurrentSlide((prev) => (prev + newDirection + slides.length) % slides.length);
    // Dispatch event to trigger 3D balancing move in Services section
    window.dispatchEvent(new CustomEvent('banner-slide-change'));
  };

  useEffect(() => {
    const timer = setInterval(() => {
      paginate(1);
    }, 6000);
    return () => clearInterval(timer);
  }, [currentSlide]);

  const slide = slides[currentSlide];

  return (
    <div className="relative group mb-4">
      <AnimatePresence mode="wait" custom={direction}>
        <motion.div
          key={slide.id}
          custom={direction}
          initial={{ opacity: 0, x: direction > 0 ? 100 : -100, scale: 0.95 }}
          animate={{ opacity: 1, x: 0, scale: 1 }}
          exit={{ opacity: 0, x: direction > 0 ? -100 : 100, scale: 0.95 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className={`relative overflow-hidden p-8 ${slide.bgColor} rounded-[2.5rem] text-white shadow-2xl min-h-[420px] flex items-center shadow-indigo-500/10`}
        >
          {/* Animated Background VFX */}
          <motion.div 
            animate={{ 
              scale: [1, 1.3, 1],
              rotate: [0, 45, 0],
              opacity: [0.1, 0.2, 0.1]
            }}
            transition={{ duration: 12, repeat: Infinity }}
            className="absolute -top-20 -right-20 w-80 h-80 bg-white/20 rounded-full blur-[80px]"
          />
          <motion.div 
            animate={{ 
              scale: [1, 1.6, 1],
              x: [0, 40, 0],
              opacity: [0.1, 0.3, 0.1]
            }}
            transition={{ duration: 15, repeat: Infinity }}
            className="absolute -bottom-40 -left-40 w-[500px] h-[500px] bg-secondary/20 rounded-full blur-[100px]"
          />

          <div className="relative z-10 w-full flex flex-col md:flex-row items-center justify-between gap-12">
            <div className="space-y-6 max-w-lg text-left">
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="inline-flex items-center gap-2 px-4 py-1.5 bg-white/10 backdrop-blur-xl rounded-full text-[10px] font-black uppercase tracking-[0.2em] border border-white/10"
              >
                <slide.badgeIcon className="w-3.5 h-3.5" />
                {slide.badge}
              </motion.div>
              
              <motion.h2 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="text-4xl md:text-5xl font-black leading-[1.1] tracking-tighter"
              >
                {slide.title}
              </motion.h2>

              <motion.p 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="text-lg text-white/80 font-medium leading-relaxed"
              >
                {slide.description}
              </motion.p>
              
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="flex flex-col items-start gap-4 pt-4"
              >
                <Button 
                  onClick={(e) => {
                    e.stopPropagation();
                    window.dispatchEvent(new CustomEvent('app-notify', { detail: `Initiating ${slide.badge} protocol...` }));
                  }}
                  className="bg-white text-slate-900 hover:bg-slate-100 rounded-full px-10 py-7 text-xl font-black shadow-2xl transition-all hover:scale-105 active-press flex items-center gap-3 w-fit border-none"
                >
                  {slide.id === 'credit' ? 'Apply Now' : 'Join Today'}
                  <ArrowUpRight className="w-6 h-6" />
                </Button>
                
                <motion.div
                  whileHover={{ x: 5 }}
                  className="relative"
                >
                  <Button 
                    onClick={(e) => {
                      e.stopPropagation();
                      onLearnMore?.();
                    }}
                    variant="outline" 
                    className="border-white/20 text-white hover:bg-white/10 rounded-full px-8 py-6 text-base font-black tracking-tighter backdrop-blur-md active-press relative z-10 border-2"
                  >
                    Check Eligibility
                  </Button>
                </motion.div>
              </motion.div>
            </div>

            <div className="relative shrink-0 pr-4">
              <motion.div
                key={`card-${slide.id}`}
                initial={{ rotate: 10, y: 20, opacity: 0 }}
                animate={{ rotate: 0, y: 0, opacity: 1 }}
                transition={{ delay: 0.4, type: "spring", stiffness: 100 }}
                className="w-56 h-72 bg-white/5 backdrop-blur-3xl border border-white/20 rounded-[2.5rem] shadow-[0_20px_50px_rgba(0,0,0,0.3)] flex flex-col p-8 justify-between relative overflow-hidden group/card"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover/card:opacity-100 transition-opacity" />
                <div className="flex justify-between items-start">
                  <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center border border-white/10">
                    {slide.id === 'credit' ? <ArrowUpRight className="w-7 h-7" /> : <Shield className="w-7 h-7" />}
                  </div>
                  <div className="text-[10px] font-black opacity-40 uppercase tracking-widest text-right">{slide.cardSub}</div>
                </div>
                <div className="space-y-2">
                  <div className="text-2xl font-black tracking-[0.2em]">{slide.cardText}</div>
                  <div className="text-[8px] opacity-40 uppercase font-black tracking-[0.2em] text-left">Synchronized Access</div>
                </div>
              </motion.div>
              
              {slide.extra ? (
                <motion.div
                  animate={{ y: [0, -10, 0] }}
                  transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                  className="absolute -bottom-6 -right-6 bg-accent p-6 rounded-[2rem] shadow-2xl border-4 border-white z-20"
                >
                  <div className="text-xl font-black text-white leading-none">{slide.extra.label}</div>
                  <div className="text-[9px] font-black text-white/80 uppercase tracking-widest">{slide.extra.sub}</div>
                </motion.div>
              ) : (
                <motion.div
                  animate={{ y: [0, 10, 0] }}
                  transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                  className="absolute -top-6 -right-6 bg-white/10 backdrop-blur-xl p-6 rounded-[2rem] shadow-2xl border border-white/10 z-20"
                >
                  <Gift className="w-6 h-6 text-white" />
                </motion.div>
              )}
            </div>
          </div>

          {/* Inline Navigation Indicators */}
          <div className="absolute bottom-10 left-10 flex gap-2 z-20">
            {slides.map((_, i) => (
              <button
                key={i}
                onClick={() => { setDirection(i > currentSlide ? 1 : -1); setCurrentSlide(i); window.dispatchEvent(new CustomEvent('banner-slide-change')); }}
                className={`h-1.5 rounded-full transition-all duration-500 ${currentSlide === i ? 'w-10 bg-white' : 'w-2 bg-white/20'}`}
              />
            ))}
          </div>

          <div className="absolute bottom-8 right-10 flex items-center gap-3 z-20">
            <button onClick={() => paginate(-1)} className="p-2 bg-white/10 hover:bg-white/20 rounded-full transition-colors backdrop-blur-md border border-white/10"><ChevronLeft className="w-4 h-4" /></button>
            <button onClick={() => paginate(1)} className="p-2 bg-white/10 hover:bg-white/20 rounded-full transition-colors backdrop-blur-md border border-white/10"><ChevronRight className="w-4 h-4" /></button>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

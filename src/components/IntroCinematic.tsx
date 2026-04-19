import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, ArrowRight, ShieldCheck, Zap } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface IntroCinematicProps {
  onComplete: () => void;
  isFirstEntry: boolean;
}

export function IntroCinematic({ onComplete, isFirstEntry }: IntroCinematicProps) {
  // If not first entry, we can do a shorter version or skip to dashboard with a quick fade
  // For now, let's implement the "Cinematic" experience as requested.

  return (
    <motion.div 
      className="fixed inset-0 z-[200] bg-white flex flex-col items-center justify-center overflow-hidden"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.8, ease: "easeInOut" } }}
    >
      {/* Background Animated Elements */}
      <motion.div 
        className="absolute w-[150%] h-[150%] bg-gradient-to-tr from-indigo-50/50 via-white to-purple-50/50"
        animate={{ 
          rotate: [0, 5, 0],
          scale: [1, 1.05, 1]
        }}
        transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
      />

      <div className="relative z-10 w-full max-w-lg px-8 space-y-12">
        {/* Logo Animation */}
        <motion.div 
          initial={{ scale: 0.5, opacity: 0, filter: "blur(20px)" }}
          animate={{ scale: 1, opacity: 1, filter: "blur(0px)" }}
          transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col items-center gap-6"
        >
          <div className="w-24 h-24 gradient-bg rounded-[2rem] flex items-center justify-center text-white shadow-2xl shadow-indigo-500/30">
            <Zap className="w-12 h-12 fill-white" />
          </div>
          <div className="text-center">
            <motion.h1 
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.5, duration: 0.8 }}
              className="text-4xl font-black tracking-tight text-slate-900"
            >
              FlexiPay <span className="text-primary">BNPL</span>
            </motion.h1>
            <motion.p 
              initial={{ y: 10, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.7, duration: 0.8 }}
              className="text-slate-500 font-bold text-sm tracking-wide uppercase"
            >
              Your Credit, Reimagined
            </motion.p>
          </div>
        </motion.div>

        {/* Cinematic Sliding Banner/AD */}
        <div className="relative h-64 overflow-hidden rounded-[2.5rem] shadow-2xl ios-shadow">
          <AnimatePresence mode="wait">
            <motion.div
              key="promo-banner"
              initial={{ x: "100%", opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ 
                delay: 1.2, 
                duration: 1, 
                ease: [0.16, 1, 0.3, 1],
                type: "spring",
                stiffness: 50
              }}
              className="absolute inset-0 gradient-bg flex items-center p-8 overflow-hidden"
            >
              {/* Floating Decorative Elements inside banner */}
              <motion.div 
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 4, repeat: Infinity }}
                className="absolute top-4 right-8 text-white/20"
              >
                <Sparkles className="w-20 h-20" />
              </motion.div>

              <div className="relative z-10 space-y-4">
                <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/20 backdrop-blur-md rounded-full text-[10px] font-black text-white uppercase tracking-widest border border-white/30">
                  <ShieldCheck className="w-3 h-3" />
                  Instant Approval
                </div>
                <h2 className="text-3xl font-black text-white leading-tight">
                  Unlock Your <br />
                  <span className="text-white/80">Credit Limit</span>
                </h2>
                <p className="text-white/70 text-sm font-medium">Up to $50,000 available for your next purchase.</p>
                <Button 
                  onClick={onComplete}
                  className="bg-white text-primary hover:bg-white/90 rounded-full font-black px-6 active-press"
                >
                  Get Started
                </Button>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Footer/Skip hint */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2, duration: 1 }}
          className="text-center"
        >
          <button 
            onClick={onComplete}
            className="text-slate-400 text-xs font-bold hover:text-primary transition-colors flex items-center gap-2 mx-auto"
          >
            Skip to Dashboard
            <ArrowRight className="w-3 h-3" />
          </button>
        </motion.div>
      </div>

      {/* Cinematic Reveal Curtain - Bottom Up on complete */}
      <AnimatePresence>
        {/* This could be handled by the parent transition as well */}
      </AnimatePresence>
    </motion.div>
  );
}

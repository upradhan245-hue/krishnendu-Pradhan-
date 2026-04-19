import { motion, AnimatePresence } from 'motion/react';
import { CreditCard, Shield, Eye, EyeOff, Lock, Globe, Plus } from 'lucide-react';
import { useState } from 'react';
import { Button } from '@/components/ui/button';

export function Cards() {
  const [showDetails, setShowDetails] = useState(false);
  const [frozenCards, setFrozenCards] = useState<number[]>([]);
  
  // Card-specific settings state
  const [cardSettings, setCardSettings] = useState<Record<number, { online: boolean; contactless: boolean; atm: boolean; limit: number }>>({
    1: { online: true, contactless: false, atm: true, limit: 5000 },
    2: { online: true, contactless: true, atm: false, limit: 1500 },
  });

  const cards = [
    { id: 1, type: 'Platinum', number: '4242 4242 4242 4242', expiry: '12/28', cvv: '123', color: 'gradient-bg' },
    { id: 2, type: 'Virtual', number: '5555 1234 5678 9012', expiry: '06/27', cvv: '456', color: 'bg-slate-900' },
  ];

  const [activeCard, setActiveCard] = useState(0);
  const currentCardId = cards[activeCard].id;
  const currentSettings = cardSettings[currentCardId];

  const isCurrentCardFrozen = frozenCards.includes(currentCardId);

  const toggleFreeze = () => {
    if (isCurrentCardFrozen) {
      setFrozenCards(prev => prev.filter(id => id !== currentCardId));
      window.dispatchEvent(new CustomEvent('app-notify', { detail: `Card ${cards[activeCard].type} unfrozen!` }));
    } else {
      setFrozenCards(prev => [...prev, currentCardId]);
      window.dispatchEvent(new CustomEvent('app-notify', { detail: `Card ${cards[activeCard].type} frozen successfully!` }));
    }
  };

  const toggleSetting = (setting: 'online' | 'contactless' | 'atm') => {
    setCardSettings(prev => ({
      ...prev,
      [currentCardId]: {
        ...prev[currentCardId],
        [setting]: !prev[currentCardId][setting]
      }
    }));
    window.dispatchEvent(new CustomEvent('app-notify', { detail: `Setting updated for your ${cards[activeCard].type} card` }));
  };

  const updateLimit = (val: number) => {
    setCardSettings(prev => ({
      ...prev,
      [currentCardId]: {
        ...prev[currentCardId],
        limit: val
      }
    }));
  };

  const handleResetPin = () => {
    window.dispatchEvent(new CustomEvent('app-notify', { detail: "PIN Reset request sent to your registered mobile number" }));
  };

  const toggleDetails = () => {
    setShowDetails(!showDetails);
    window.dispatchEvent(new CustomEvent('app-notify', { 
      detail: !showDetails ? "Card details revealed" : "Card details hidden" 
    }));
  };

  const [showAddCard, setShowAddCard] = useState(false);

  const handleAddCard = () => {
    setShowAddCard(true);
    setTimeout(() => {
      setShowAddCard(false);
      window.dispatchEvent(new CustomEvent('app-notify', { detail: "Your request for a new Virtual Card is under review" }));
    }, 2000);
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="space-y-8 pb-20 relative"
    >
      <AnimatePresence>
        {showAddCard && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-white/80 backdrop-blur-xl flex items-center justify-center p-8"
          >
            <motion.div 
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              className="glass-card p-10 rounded-[3rem] text-center space-y-6 max-w-xs shadow-2xl border-2 border-primary/20"
            >
              <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto text-primary">
                <Plus className="w-10 h-10 animate-spin-slow" />
              </div>
              <div>
                <h4 className="text-xl font-black text-slate-800 tracking-tight">Issuing Card...</h4>
                <p className="text-xs font-bold text-slate-400 mt-2">Checking your credit eligibility for a new Platinum Card.</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="flex items-center justify-between">
        <h2 className="text-3xl font-black tracking-tight">My Cards</h2>
        <Button 
          size="icon" 
          onClick={handleAddCard}
          className="rounded-full gradient-bg text-white shadow-lg active-press transition-transform"
        >
          <Plus className="w-6 h-6" />
        </Button>
      </div>

      <div className="relative h-64 w-full group">
        {/* Cinematic Rotating Border Effect */}
        <div className={`absolute -inset-1.5 bg-gradient-to-r from-primary via-accent to-secondary rounded-[2.8rem] opacity-75 blur-sm group-hover:opacity-100 transition duration-1000 group-hover:duration-200 animate-tilt ${isCurrentCardFrozen ? 'grayscale opacity-30' : ''}`}></div>
        
        <div className="relative h-full w-full overflow-hidden rounded-[2.5rem] shadow-2xl">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeCard}
              initial={{ x: 300, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: -300, opacity: 0 }}
              className={`absolute inset-0 ${cards[activeCard].color} p-8 text-white flex flex-col justify-between overflow-hidden transition-all duration-500 ${isCurrentCardFrozen ? 'grayscale contrast-75 brightness-50' : ''}`}
            >
              {/* Frozen Overlay */}
              <AnimatePresence>
                {isCurrentCardFrozen && (
                  <motion.div 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="absolute inset-0 z-50 flex flex-col items-center justify-center bg-black/20 backdrop-blur-[2px]"
                  >
                    <div className="bg-white/10 p-4 rounded-full backdrop-blur-xl border border-white/20 mb-2">
                      <Lock className="w-10 h-10 text-white" />
                    </div>
                    <span className="text-xs font-black uppercase tracking-[0.3em] text-white/80">Card Frozen</span>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Dynamic Glass Reflection Effect */}
              {!isCurrentCardFrozen && (
                <motion.div 
                  animate={{ 
                    x: [-500, 500],
                    opacity: [0, 0.3, 0]
                  }}
                  transition={{ 
                    duration: 3, 
                    repeat: Infinity, 
                    repeatDelay: 2,
                    ease: "linear" 
                  }}
                  className="absolute inset-0 w-1/2 h-full bg-gradient-to-r from-transparent via-white/30 to-transparent -skew-x-12 pointer-events-none"
                />
              )}

              <div className="relative z-10 flex justify-between items-start">
                <div className="space-y-1">
                  <div className="text-[10px] font-bold uppercase tracking-[0.2em] opacity-70">FlexiPay {cards[activeCard].type}</div>
                  <CreditCard className="w-10 h-10 opacity-40" />
                </div>
                <div className="w-12 h-8 bg-white/20 rounded-md backdrop-blur-md border border-white/20 shadow-inner" />
              </div>

              <div className="relative z-10 space-y-6">
                <div className="text-2xl font-black tracking-[0.2em] drop-shadow-lg">
                  {showDetails && !isCurrentCardFrozen ? cards[activeCard].number : '•••• •••• •••• ' + cards[activeCard].number.slice(-4)}
                </div>
                <div className="flex justify-between items-end">
                  <div className="space-y-1">
                    <div className="text-[8px] font-bold uppercase opacity-50">Card Holder</div>
                    <div className="text-sm font-black uppercase tracking-wider drop-shadow-md">Uttam Pradhan</div>
                  </div>
                  <div className="flex gap-6">
                    <div className="space-y-1">
                      <div className="text-[8px] font-bold uppercase opacity-50">Expires</div>
                      <div className="text-sm font-black drop-shadow-md">{cards[activeCard].expiry}</div>
                    </div>
                    <div className="space-y-1">
                      <div className="text-[8px] font-bold uppercase opacity-50">CVV</div>
                      <div className="text-sm font-black drop-shadow-md">{showDetails && !isCurrentCardFrozen ? cards[activeCard].cvv : '•••'}</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Subtle texture overlay */}
              <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10 pointer-events-none mix-blend-overlay"></div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      <div className="flex justify-center gap-2">
        {cards.map((_, i) => (
          <button
            key={i}
            onClick={() => setActiveCard(i)}
            className={`h-2 rounded-full transition-all ${activeCard === i ? 'w-8 bg-primary' : 'w-2 bg-slate-200'}`}
          />
        ))}
      </div>

      <div className="grid grid-cols-2 gap-4">
        <Button 
          variant="outline" 
          onClick={toggleDetails}
          disabled={isCurrentCardFrozen}
          className="py-8 rounded-3xl border-slate-200 font-black uppercase text-xs tracking-widest hover:bg-slate-50 disabled:opacity-50"
        >
          {showDetails ? <EyeOff className="w-5 h-5 mr-2" /> : <Eye className="w-5 h-5 mr-2" />}
          {showDetails ? 'Hide Details' : 'Show Details'}
        </Button>
        <Button 
          variant="outline" 
          onClick={toggleFreeze}
          className={`py-8 rounded-3xl border-slate-200 font-black uppercase text-xs tracking-widest transition-all ${isCurrentCardFrozen ? 'bg-rose-50 border-rose-200 text-rose-600 hover:bg-rose-100' : 'hover:bg-slate-50'}`}
        >
          <Lock className={`w-5 h-5 mr-2 ${isCurrentCardFrozen ? 'animate-pulse' : ''}`} />
          {isCurrentCardFrozen ? 'Unfreeze Card' : 'Freeze Card'}
        </Button>
      </div>

      <div className="glass-card p-8 rounded-[2.5rem] space-y-8">
        <div className="flex items-center justify-between">
          <h3 className="text-xl font-black tracking-tight">Card Settings</h3>
          <Button 
            variant="ghost" 
            onClick={handleResetPin}
            className="text-xs font-black text-primary uppercase tracking-widest hover:bg-primary/5"
          >
            Reset PIN
          </Button>
        </div>

        {/* Dynamic Limit Control */}
        <div className="space-y-4 p-6 bg-slate-50 rounded-[2rem] border border-slate-100">
          <div className="flex justify-between items-center">
            <span className="text-sm font-bold text-slate-700">Monthly Spend Limit</span>
            <span className="text-sm font-black text-primary">${currentSettings.limit.toLocaleString()}</span>
          </div>
          <input 
            type="range" 
            min="500" 
            max="10000" 
            step="500"
            value={currentSettings.limit}
            onChange={(e) => updateLimit(parseInt(e.target.value))}
            className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-primary"
          />
          <div className="flex justify-between text-[10px] font-bold text-slate-400 uppercase tracking-widest">
            <span>$500</span>
            <span>$10,000</span>
          </div>
        </div>

        <div className="space-y-4">
          {[
            { icon: Globe, label: 'Online Payments', key: 'online' as const },
            { icon: Shield, label: 'Contactless', key: 'contactless' as const },
            { icon: Lock, label: 'ATM Withdrawals', key: 'atm' as const },
          ].map((setting) => (
            <div key={setting.label} className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl border border-slate-100">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center text-slate-600 shadow-sm">
                  <setting.icon className="w-5 h-5" />
                </div>
                <span className="text-sm font-bold text-slate-700">{setting.label}</span>
              </div>
              <div 
                onClick={() => toggleSetting(setting.key)}
                className={`w-12 h-6 rounded-full p-1 cursor-pointer transition-colors ${currentSettings[setting.key] ? 'bg-primary' : 'bg-slate-300'}`}
              >
                <div className={`w-4 h-4 bg-white rounded-full shadow-md transform transition-transform ${currentSettings[setting.key] ? 'translate-x-6' : 'translate-x-0'}`} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

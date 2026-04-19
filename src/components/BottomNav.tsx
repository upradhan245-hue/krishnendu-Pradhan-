import { Home, CreditCard, Calculator, User, Search, Landmark, HelpCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { motion } from 'motion/react';

interface BottomNavProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

export function BottomNav({ activeTab, setActiveTab }: BottomNavProps) {
  const tabs = [
    { id: 'home', icon: Home, label: 'Home' },
    { id: 'bank', icon: Landmark, label: 'Bank' },
    { id: 'cards', icon: CreditCard, label: 'Cards' },
    // { id: 'search', icon: Search, label: 'Shop' }, // Hidden temporarily per user request
    { id: 'calc', icon: Calculator, label: 'EMI' },
    { id: 'profile', icon: User, label: 'Profile' },
  ];

  return (
    <motion.nav 
      initial={{ y: 100 }}
      animate={{ y: 0 }}
      transition={{ type: "spring", damping: 20, stiffness: 100 }}
      className="fixed bottom-6 left-1/2 -translate-x-1/2 w-[94%] max-w-sm glass-card rounded-[2.5rem] p-2 flex justify-between items-center shadow-2xl z-50 border-0"
    >
      {tabs.map((tab) => {
        const isActive = activeTab === tab.id;
        return (
          <motion.button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            whileTap={{ scale: 0.9 }}
            className="relative flex flex-col items-center justify-center w-14 h-14 rounded-full transition-all"
          >
            {isActive && (
              <motion.div
                layoutId="activeTab"
                className="absolute inset-0 gradient-bg rounded-full shadow-lg"
                transition={{ type: "spring", bounce: 0.3, duration: 0.6 }}
              />
            )}
            <tab.icon className={`relative z-10 w-5 h-5 transition-colors duration-300 ${isActive ? 'text-white' : 'text-slate-400'}`} />
          </motion.button>
        );
      })}
    </motion.nav>
  );
}

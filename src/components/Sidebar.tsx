import { motion, AnimatePresence } from 'motion/react';
import { 
  X, 
  Home, 
  CreditCard, 
  ShoppingBag, 
  Calculator, 
  User, 
  Settings, 
  HelpCircle, 
  LogOut,
  Shield,
  Bell,
  Landmark
} from 'lucide-react';

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
  activeTab: string;
  setActiveTab: (tab: string) => void;
  onSupportClick?: () => void;
}

export function Sidebar({ isOpen, onClose, activeTab, setActiveTab, onSupportClick }: SidebarProps) {
  const menuItems = [
    { id: 'home', icon: Home, label: 'Dashboard' },
    { id: 'bank', icon: Landmark, label: 'Bank Accounts' },
    { id: 'cards', icon: CreditCard, label: 'My Cards' },
    { id: 'search', icon: ShoppingBag, label: 'Shop & Offers' },
    { id: 'calc', icon: Calculator, label: 'EMI Calculator' },
    { id: 'profile', icon: User, label: 'My Profile' },
  ];

  const secondaryItems = [
    { id: 'settings', icon: Settings, label: 'Settings' },
    { id: 'support', icon: HelpCircle, label: 'Support' },
    { id: 'security', icon: Shield, label: 'Security' },
  ];

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/40 backdrop-blur-sm z-[60]"
          />

          {/* Sidebar Panel */}
          <motion.div
            initial={{ x: '-100%' }}
            animate={{ x: 0 }}
            exit={{ x: '-100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed top-0 left-0 bottom-0 w-80 bg-white z-[70] shadow-2xl flex flex-col"
          >
            <div className="p-8 flex items-center justify-between border-b border-slate-100">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 gradient-bg rounded-xl flex items-center justify-center text-white font-black text-xl">
                  F
                </div>
                <span className="text-2xl font-black tracking-tighter gradient-text">FlexiPay</span>
              </div>
              <button 
                onClick={onClose}
                className="p-2 hover:bg-slate-100 rounded-full transition-colors"
              >
                <X className="w-6 h-6 text-slate-400" />
              </button>
            </div>

            <div className="flex-grow overflow-y-auto py-6 px-4 space-y-8">
              <div className="space-y-1">
                <p className="px-4 text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 mb-2">Main Menu</p>
                {menuItems.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => {
                      setActiveTab(item.id);
                      onClose();
                    }}
                    className={`w-full flex items-center gap-4 px-4 py-4 rounded-2xl transition-all group ${
                      activeTab === item.id 
                        ? 'bg-primary text-white shadow-lg shadow-primary/20' 
                        : 'text-slate-600 hover:bg-slate-50'
                    }`}
                  >
                    <item.icon className={`w-5 h-5 ${activeTab === item.id ? 'text-white' : 'text-slate-400 group-hover:text-primary'}`} />
                    <span className="font-bold">{item.label}</span>
                  </button>
                ))}
              </div>

              <div className="space-y-1">
                <p className="px-4 text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 mb-2">Account & Help</p>
                {secondaryItems.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => {
                      if (item.id === 'support' && onSupportClick) {
                        onSupportClick();
                      } else {
                        // For others, we might not have specific logic yet
                        onClose();
                      }
                    }}
                    className={`w-full flex items-center gap-4 px-4 py-4 rounded-2xl transition-all group ${
                      activeTab === item.id 
                        ? 'bg-primary text-white shadow-lg shadow-primary/20' 
                        : 'text-slate-600 hover:bg-slate-50'
                    }`}
                  >
                    <item.icon className={`w-5 h-5 ${activeTab === item.id ? 'text-white' : 'text-slate-400 group-hover:text-primary'}`} />
                    <span className="font-bold">{item.label}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="p-6 border-t border-slate-100">
              <button className="w-full flex items-center gap-4 px-4 py-4 rounded-2xl text-rose-500 hover:bg-rose-50 transition-all group">
                <LogOut className="w-5 h-5" />
                <span className="font-bold">Sign Out</span>
              </button>
              
              <div className="mt-6 p-4 bg-slate-50 rounded-2xl flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-slate-200 overflow-hidden">
                  <User className="w-full h-full p-2 text-slate-400" />
                </div>
                <div className="flex flex-col">
                  <span className="text-sm font-black text-slate-800">Uttam Pradhan</span>
                  <span className="text-[10px] font-bold text-slate-400 uppercase">Pro Member</span>
                </div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

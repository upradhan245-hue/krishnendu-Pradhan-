import { Bell, Search, User, Menu } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { motion } from 'motion/react';

interface NavbarProps {
  onMenuClick: () => void;
}

export function Navbar({ onMenuClick }: NavbarProps) {
  return (
    <motion.nav 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className="sticky top-0 z-50 flex items-center justify-between px-6 py-4 glass-card border-b-0 rounded-b-[2rem] mx-2 mt-2"
    >
      <div className="flex items-center gap-3 group cursor-pointer active:scale-95 transition-transform">
        <Button 
          variant="ghost" 
          size="icon" 
          onClick={onMenuClick}
          className="hover:bg-slate-100 rounded-full mr-1 h-12 w-12"
        >
          <Menu className="w-6 h-6 text-slate-600" />
        </Button>
        <motion.div 
          whileHover={{ rotate: 15, scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          transition={{ type: "spring", stiffness: 400, damping: 20 }}
          className="w-12 h-12 gradient-bg rounded-2xl flex items-center justify-center text-white font-black text-2xl shadow-xl border-2 border-white/20"
        >
          F
        </motion.div>
        <div className="flex flex-col -space-y-1 hidden sm:flex">
          <span className="text-2xl font-black tracking-tighter gradient-text">FlexiPay</span>
          <span className="text-[8px] font-black uppercase tracking-[0.3em] text-slate-400">Financial Freedom</span>
        </div>
      </div>

      <div className="hidden md:flex items-center bg-slate-100 rounded-full px-4 py-2 w-64 border border-slate-200">
        <Search className="w-4 h-4 text-slate-400 mr-2" />
        <input 
          type="text" 
          placeholder="Search transactions..." 
          className="bg-transparent border-none outline-none text-sm w-full"
        />
      </div>

      <div className="flex items-center gap-3">
        <Button variant="ghost" size="icon" className="relative hover:bg-slate-100 rounded-full">
          <Bell className="w-5 h-5 text-slate-600" />
          <span className="absolute top-2 right-2 w-2 h-2 bg-accent rounded-full border-2 border-white"></span>
        </Button>
        <div className="w-10 h-10 rounded-full border-2 border-primary p-0.5 cursor-pointer hover:scale-105 transition-transform">
          <div className="w-full h-full bg-slate-200 rounded-full flex items-center justify-center overflow-hidden">
            <User className="w-6 h-6 text-slate-400" />
          </div>
        </div>
      </div>
    </motion.nav>
  );
}

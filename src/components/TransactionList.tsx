import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ShoppingBag, Coffee, Car, ArrowRight, ChevronLeft, ChevronRight, Laptop, Pizza, Film, Music, CreditCard } from 'lucide-react';
import { Button } from '@/components/ui/button';

const transactions = [
  { id: 1, merchant: 'Amazon Store', amount: 158.40, date: 'Today, 2:45 PM', category: 'Shopping', icon: ShoppingBag, color: 'bg-orange-100 text-orange-600' },
  { id: 2, merchant: 'Starbucks Coffee', amount: 12.50, date: 'Yesterday, 9:15 AM', category: 'Food', icon: Coffee, color: 'bg-emerald-100 text-emerald-600' },
  { id: 3, merchant: 'Uber Technologies', amount: 24.00, date: '8 Apr, 6:30 PM', category: 'Transport', icon: Car, color: 'bg-blue-100 text-blue-600' },
  { id: 4, merchant: 'Apple Music', amount: 9.99, date: '7 Apr, 10:00 AM', category: 'Entertainment', icon: Music, color: 'bg-indigo-100 text-indigo-600' },
  { id: 5, merchant: 'Shell Gas', amount: 55.00, date: '5 Apr, 4:20 PM', category: 'Transport', icon: Car, color: 'bg-amber-100 text-amber-600' },
  { id: 6, merchant: 'Netflix Subscription', amount: 15.99, date: '4 Apr, 11:00 PM', category: 'Entertainment', icon: Film, color: 'bg-red-100 text-red-600' },
  { id: 7, merchant: 'Dominos Pizza', amount: 32.40, date: '3 Apr, 8:15 PM', category: 'Food', icon: Pizza, color: 'bg-blue-100 text-blue-600' },
  { id: 8, merchant: 'Best Buy', amount: 499.99, date: '2 Apr, 1:00 PM', category: 'Shopping', icon: Laptop, color: 'bg-blue-50 text-blue-700' },
  { id: 9, merchant: 'Spotify Premium', amount: 10.99, date: '1 Apr, 9:00 AM', category: 'Entertainment', icon: Music, color: 'bg-green-100 text-green-600' },
  { id: 10, merchant: 'Lyft Ride', amount: 18.20, date: '31 Mar, 7:45 PM', category: 'Transport', icon: Car, color: 'bg-pink-100 text-pink-600' },
  { id: 11, merchant: 'Zara Men', amount: 89.90, date: '30 Mar, 4:30 PM', category: 'Shopping', icon: ShoppingBag, color: 'bg-slate-100 text-slate-800' },
  { id: 12, merchant: 'Whole Foods', amount: 124.50, date: '29 Mar, 2:15 PM', category: 'Food', icon: Coffee, color: 'bg-emerald-100 text-emerald-700' },
  { id: 13, merchant: 'Walmart', amount: 67.20, date: '28 Mar, 10:30 AM', category: 'Shopping', icon: ShoppingBag, color: 'bg-blue-100 text-blue-600' },
  { id: 14, merchant: 'AMC Theatres', amount: 28.00, date: '27 Mar, 9:00 PM', category: 'Entertainment', icon: Film, color: 'bg-black text-white' },
  { id: 15, merchant: 'Exxon Mobile', amount: 45.00, date: '26 Mar, 11:45 AM', category: 'Transport', icon: Car, color: 'bg-red-50 text-red-600' },
  { id: 16, merchant: 'H&M Store', amount: 45.99, date: '25 Mar, 3:20 PM', category: 'Shopping', icon: ShoppingBag, color: 'bg-red-100 text-red-700' },
  { id: 17, merchant: 'Taco Bell', amount: 15.60, date: '24 Mar, 12:45 PM', category: 'Food', icon: Pizza, color: 'bg-purple-100 text-purple-600' },
  { id: 18, merchant: 'Tesla Supercharger', amount: 22.00, date: '23 Mar, 8:30 AM', category: 'Transport', icon: Car, color: 'bg-red-600 text-white' },
  { id: 19, merchant: 'Nintendo eShop', amount: 59.99, date: '22 Mar, 10:00 PM', category: 'Entertainment', icon: Laptop, color: 'bg-red-100 text-red-600' },
  { id: 20, merchant: 'Steam Games', amount: 39.99, date: '21 Mar, 11:30 PM', category: 'Entertainment', icon: Laptop, color: 'bg-blue-900 text-white' },
  { id: 21, merchant: 'IKEA Furnishings', amount: 249.00, date: '20 Mar, 1:00 PM', category: 'Shopping', icon: ShoppingBag, color: 'bg-blue-100 text-blue-800' },
  { id: 22, merchant: 'Dunkin Donuts', amount: 8.50, date: '19 Mar, 8:00 AM', category: 'Food', icon: Coffee, color: 'bg-pink-100 text-pink-600' },
  { id: 23, merchant: 'Yellow Cab', amount: 12.00, date: '18 Mar, 6:00 PM', category: 'Transport', icon: Car, color: 'bg-yellow-100 text-yellow-700' },
  { id: 24, merchant: 'Sephora Beauty', amount: 78.40, date: '17 Mar, 2:30 PM', category: 'Shopping', icon: ShoppingBag, color: 'bg-black text-white' },
  { id: 25, merchant: 'Chipotle Grill', amount: 14.25, date: '16 Mar, 12:15 PM', category: 'Food', icon: Pizza, color: 'bg-slate-100 text-slate-800' },
];

export function TransactionList() {
  const [filter, setFilter] = useState('All');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;
  const categories = ['All', 'Shopping', 'Food', 'Transport', 'Entertainment'];

  const filteredTransactions = useMemo(() => {
    return filter === 'All' 
      ? transactions 
      : transactions.filter(t => t.category === filter);
  }, [filter]);

  const totalPages = Math.ceil(filteredTransactions.length / itemsPerPage);
  
  const currentTransactions = useMemo(() => {
    const start = (currentPage - 1) * itemsPerPage;
    return filteredTransactions.slice(start, start + itemsPerPage);
  }, [filteredTransactions, currentPage]);

  const handleFilterChange = (cat: string) => {
    setFilter(cat);
    setCurrentPage(1);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.2 }}
      className="glass-card p-8 rounded-[2.5rem] space-y-6"
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <h2 className="text-2xl font-black tracking-tight flex items-center gap-3">
          <CreditCard className="w-6 h-6 text-primary" />
          Recent Activity
        </h2>
        <div className="flex flex-wrap gap-2">
          {categories.slice(0, 3).map(cat => (
            <button
              key={cat}
              onClick={() => handleFilterChange(cat)}
              className={`px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest transition-all active-press ${
                filter === cat 
                ? 'bg-primary text-white shadow-lg shadow-primary/30' 
                : 'bg-slate-100 text-slate-500 hover:bg-slate-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-4 min-h-[400px]">
        <AnimatePresence mode="popLayout" initial={false}>
          {currentTransactions.map((t) => (
            <motion.div 
              key={t.id}
              layout
              initial={{ opacity: 0, scale: 0.95, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: -10 }}
              transition={{ 
                duration: 0.3,
                ease: "easeOut",
                layout: { type: "spring", bounce: 0.2, duration: 0.6 }
              }}
              whileHover={{ 
                scale: 1.01, 
                x: 8,
                backgroundColor: "rgba(248, 250, 252, 1)" 
              }}
              whileTap={{ scale: 0.98 }}
              className="group flex justify-between items-center p-5 rounded-[2rem] transition-all cursor-pointer border border-transparent hover:border-slate-200 hover:shadow-xl bg-white/50 active:bg-slate-100"
            >
              <div className="flex items-center gap-5">
                <div className={`w-14 h-14 ${t.color} rounded-2xl flex items-center justify-center shadow-sm group-hover:rotate-12 transition-transform duration-500`}>
                  <t.icon className="w-7 h-7" />
                </div>
                <div>
                  <div className="font-black text-slate-800 text-sm md:text-base">{t.merchant}</div>
                  <div className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">{t.category} • {t.date}</div>
                </div>
              </div>
              <div className="text-right">
                <div className="text-base md:text-lg font-black text-slate-900">-${t.amount.toFixed(2)}</div>
                <div className="text-[8px] md:text-[10px] font-bold text-emerald-500 uppercase tracking-widest">Completed</div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
        
        {currentTransactions.length === 0 && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-20 text-slate-400 font-bold text-sm"
          >
            No transactions found in this category.
          </motion.div>
        )}
      </div>

      {/* Pagination Controls */}
      {totalPages > 1 && (
        <div className="flex items-center justify-between pt-6 border-t border-slate-100">
          <div className="text-xs font-bold text-slate-400">
             Page <span className="text-slate-800">{currentPage}</span> of {totalPages}
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
              disabled={currentPage === 1}
              className="p-3 rounded-full hover:bg-slate-100 disabled:opacity-30 transition-all active:scale-90"
            >
              <ChevronLeft className="w-5 h-5 text-slate-600" />
            </button>
            <div className="flex items-center gap-1">
              {[...Array(totalPages)].map((_, i) => {
                const page = i + 1;
                // Only show a few page numbers to keep it clean
                if (totalPages > 5) {
                  const shouldShow = page === 1 || page === totalPages || Math.abs(page - currentPage) <= 1;
                  if (!shouldShow) {
                    if (page === 2 || page === totalPages - 1) return <span key={page} className="px-1 text-slate-300">...</span>;
                    return null;
                  }
                }
                return (
                  <button
                    key={page}
                    onClick={() => setCurrentPage(page)}
                    className={`w-8 h-8 rounded-full text-[10px] font-black transition-all ${
                      currentPage === page 
                      ? 'bg-primary text-white scale-110 shadow-lg shadow-primary/20' 
                      : 'text-slate-400 hover:bg-slate-50'
                    }`}
                  >
                    {page}
                  </button>
                );
              })}
            </div>
            <button
              onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
              disabled={currentPage === totalPages}
              className="p-3 rounded-full hover:bg-slate-100 disabled:opacity-30 transition-all active:scale-90"
            >
              <ChevronRight className="w-5 h-5 text-slate-600" />
            </button>
          </div>
        </div>
      )}
    </motion.div>
  );
}

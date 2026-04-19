import { useState } from 'react';
import { motion } from 'motion/react';
import { Search, ShoppingBag, Tag, Star, ArrowRight, Zap } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function Shop() {
  const [searchQuery, setSearchQuery] = useState('');
  
  const categories = [
    { name: 'Fashion', icon: '👕', color: 'bg-pink-100' },
    { name: 'Electronics', icon: '💻', color: 'bg-blue-100' },
    { name: 'Home', icon: '🏠', color: 'bg-orange-100' },
    { name: 'Beauty', icon: '💄', color: 'bg-purple-100' },
  ];

  const stores = ['Myntra', 'Ajio', 'Nike', 'Apple', 'Amazon', 'Flipkart', 'Samsung', 'Adidas'];
  const filteredStores = stores.filter(s => s.toLowerCase().includes(searchQuery.toLowerCase()));

  const deals = [
    { id: 1, merchant: 'Amazon', offer: 'Up to 12 Months EMI', discount: '0% Interest', image: 'https://picsum.photos/seed/amazon/400/200' },
    { id: 2, merchant: 'Flipkart', offer: 'Flat $50 Cashback', discount: 'On first order', image: 'https://picsum.photos/seed/flipkart/400/200' },
  ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="space-y-8 pb-20"
    >
      <div className="relative">
        <Search className="absolute left-6 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
        <input 
          type="text" 
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search stores, brands, or products..." 
          className="w-full py-6 pl-16 pr-6 glass-card rounded-[2rem] border-0 outline-none focus:ring-2 ring-primary/20 text-lg font-medium"
        />
      </div>

      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-xl font-black tracking-tight">Categories</h3>
          <Button variant="ghost" size="sm" className="text-primary font-bold">See All</Button>
        </div>
        <div className="flex overflow-x-auto gap-6 pb-4 scrollbar-hide -mx-4 px-4">
          {categories.map((cat) => (
            <motion.div
              key={cat.name}
              whileHover={{ y: -5 }}
              whileTap={{ scale: 0.95 }}
              className="flex flex-col items-center space-y-2 flex-shrink-0"
            >
              <div className={`w-20 h-20 ${cat.color} rounded-3xl flex items-center justify-center text-4xl shadow-sm border border-white/50`}>
                {cat.icon}
              </div>
              <span className="text-xs font-black uppercase tracking-wider text-slate-600">{cat.name}</span>
            </motion.div>
          ))}
          {['Travel', 'Food', 'Health', 'Sports'].map((name, i) => (
            <motion.div
              key={name}
              whileHover={{ y: -5 }}
              whileTap={{ scale: 0.95 }}
              className="flex flex-col items-center space-y-2 flex-shrink-0"
            >
              <div className={`w-20 h-20 bg-slate-100 rounded-3xl flex items-center justify-center text-4xl shadow-sm border border-white/50`}>
                {['✈️', '🍔', '🏥', '⚽'][i]}
              </div>
              <span className="text-xs font-black uppercase tracking-wider text-slate-600">{name}</span>
            </motion.div>
          ))}
        </div>
      </div>

      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-xl font-black tracking-tight">Hot Deals</h3>
          <div className="flex items-center gap-2 text-primary font-black text-xs uppercase tracking-widest">
            <Zap className="w-4 h-4" />
            Ending Soon
          </div>
        </div>
        <div className="space-y-4">
          {deals.map((deal) => (
            <motion.div
              key={deal.id}
              whileHover={{ scale: 1.02 }}
              className="relative h-48 rounded-[2.5rem] overflow-hidden group cursor-pointer shadow-xl"
            >
              <img 
                src={deal.image} 
                alt={deal.merchant} 
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent p-8 flex flex-col justify-end">
                <div className="flex justify-between items-end">
                  <div className="space-y-1">
                    <div className="text-white font-black text-2xl">{deal.merchant}</div>
                    <div className="text-primary font-bold text-sm uppercase tracking-wider">{deal.offer}</div>
                  </div>
                  <div className="bg-white/20 backdrop-blur-md px-4 py-2 rounded-2xl border border-white/20 text-white font-black text-xs uppercase tracking-widest">
                    {deal.discount}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <div className="glass-card p-8 rounded-[2.5rem] space-y-6">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 bg-amber-100 rounded-2xl flex items-center justify-center text-amber-600">
            <Star className="w-6 h-6" />
          </div>
          <div>
            <h3 className="text-xl font-black tracking-tight">Featured Stores</h3>
            <p className="text-xs text-slate-400 font-bold uppercase">Trusted Partners</p>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-4">
          {filteredStores.length > 0 ? (
            filteredStores.map((store) => (
              <motion.div 
                layout
                key={store} 
                className="p-6 bg-slate-50 rounded-3xl border border-slate-100 flex items-center justify-between group cursor-pointer hover:bg-white hover:shadow-lg transition-all"
              >
                <span className="font-black text-slate-800">{store}</span>
                <ArrowRight className="w-4 h-4 text-slate-300 group-hover:text-primary transition-colors" />
              </motion.div>
            ))
          ) : (
            <div className="col-span-2 py-8 text-center text-slate-400 font-bold">No stores found matching "{searchQuery}"</div>
          )}
        </div>
      </div>
    </motion.div>
  );
}

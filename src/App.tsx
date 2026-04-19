/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { BottomNav } from './components/BottomNav';
import { EMICalculator } from './components/EMICalculator';
import { TransactionList } from './components/TransactionList';
import { Banner } from './components/Banner';
import { ServicesGrid } from './components/ServicesGrid';
import { Profile } from './components/Profile';
import { Cards } from './components/Cards';
import { Shop } from './components/Shop';
import { BankLinking } from './components/BankLinking';
import { Sidebar } from './components/Sidebar';
import { ServiceDashboard } from './components/ServiceDashboard';
import { Support } from './components/Support';
import { IntroCinematic } from './components/IntroCinematic';
import { motion, AnimatePresence } from 'motion/react';
import { Bell } from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState('home');
  const [profileSubTab, setProfileSubTab] = useState<string | null>(null);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [activeServiceId, setActiveServiceId] = useState<string | null>(null);
  const [showIntro, setShowIntro] = useState(true);
  const [notifications, setNotifications] = useState<{ id: number; message: string }[]>([]);

  useEffect(() => {
    // Check if user has entered today
    const today = new Date().toDateString();
    const lastEntry = localStorage.getItem('last_entry');
    
    if (lastEntry === today && process.env.NODE_ENV === 'production') {
      // If it's the same day, we show a shorter intro or none
      // For demo, let's always show it, but in production might skip
      setShowIntro(true); 
    }
    
    localStorage.setItem('last_entry', today);
  }, []);

  const addNotification = (msg: string) => {
    const id = Date.now() + Math.random();
    setNotifications(prev => [{ id, message: msg }, ...prev].slice(0, 5));
    setTimeout(() => {
      setNotifications(prev => prev.filter(n => n.id !== id));
    }, 3000);
  };

  // Listen for custom notifications from components
  useEffect(() => {
    const handler = (e: any) => addNotification(e.detail);
    window.addEventListener('app-notify', handler);
    return () => window.removeEventListener('app-notify', handler);
  }, []);

  return (
    <div className="flex flex-col min-h-screen bg-background pb-32 selection:bg-primary/10">
      <AnimatePresence mode="wait">
        {showIntro ? (
          <IntroCinematic 
            onComplete={() => setShowIntro(false)} 
            isFirstEntry={true} 
          />
        ) : (
          <motion.div 
            key="main-app"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex flex-col flex-grow"
          >
            <Navbar onMenuClick={() => setIsSidebarOpen(true)} />
            
            <Sidebar 
              isOpen={isSidebarOpen} 
              onClose={() => setIsSidebarOpen(false)} 
              activeTab={activeTab}
              setActiveTab={(tab) => {
                setActiveTab(tab);
                if (tab !== 'profile') setProfileSubTab(null);
              }}
              onSupportClick={() => {
                setActiveTab('profile');
                setProfileSubTab('support');
                setIsSidebarOpen(false);
              }}
            />

            {/* Real-time Notifications */}
            <div className="fixed top-24 right-6 z-[100] space-y-3 pointer-events-none">
              <AnimatePresence mode="popLayout">
                {notifications.map((note) => (
                  <motion.div
                    key={note.id}
                    initial={{ opacity: 0, x: 20, scale: 0.9, y: 10 }}
                    animate={{ opacity: 1, x: 0, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.9, filter: "blur(10px)" }}
                    transition={{ type: "spring", stiffness: 400, damping: 30 }}
                    className="bg-white/70 backdrop-blur-2xl border border-white/20 p-4 rounded-[1.5rem] shadow-2xl flex items-center gap-3 pointer-events-auto ios-shadow"
                  >
                    <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center text-primary">
                      <Bell className="w-4 h-4" />
                    </div>
                    <span className="text-sm font-bold text-slate-700">{note.message}</span>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
            
            <main className="flex-grow p-4 md:p-8 max-w-6xl mx-auto w-full overflow-hidden">
              <AnimatePresence mode="wait">
                {activeTab === 'home' && (
                  <motion.div
                    key="home"
                    initial={{ opacity: 0, scale: 0.98, filter: "blur(10px)" }}
                    animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
                    exit={{ opacity: 0, scale: 1.02, filter: "blur(10px)" }}
                    transition={{ type: "spring", bounce: 0, duration: 0.4 }}
                    className="space-y-8"
                  >
                    <AnimatePresence mode="wait">
                      {activeServiceId ? (
                        <ServiceDashboard 
                          serviceId={activeServiceId} 
                          onBack={() => setActiveServiceId(null)} 
                        />
                      ) : (
                        <motion.div 
                          key="home-main"
                          initial={{ opacity: 0, y: 40 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ 
                            delay: 0.2, 
                            duration: 0.8, 
                            ease: [0.16, 1, 0.3, 1] 
                          }}
                          exit={{ opacity: 0, y: -20 }}
                          className="space-y-8"
                        >
                          <div onClick={() => { setActiveTab('profile'); setProfileSubTab('support'); }}>
                            <Banner onLearnMore={() => { 
                              addNotification("Analyzing your financial profile...");
                              setTimeout(() => {
                                addNotification("Success! You qualify for a 0% interest increase.");
                                setActiveTab('profile');
                                setProfileSubTab('support');
                              }, 2000);
                            }} />
                          </div>
                          
                          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                            <div className="lg:col-span-8 space-y-8">
                              <ServicesGrid onServiceSelect={(id) => setActiveServiceId(id)} />
                              <TransactionList />
                            </div>
                            <div className="lg:col-span-4 space-y-8">
                              {/* Summary Widgets */}
                              <motion.div 
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: 0.4 }}
                                className="gradient-bg p-8 rounded-[2.5rem] text-white space-y-4 shadow-2xl relative overflow-hidden group"
                              >
                                <motion.div 
                                  animate={{ rotate: 360 }}
                                  transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                                  className="absolute -top-10 -right-10 w-32 h-32 bg-white/10 rounded-full blur-2xl"
                                />
                                <div className="text-[10px] font-bold uppercase tracking-[0.2em] opacity-70">Total Credit Limit</div>
                                <div className="text-4xl font-black tracking-tighter">$25,000.00</div>
                                <div className="w-full h-2 bg-white/20 rounded-full overflow-hidden">
                                  <motion.div 
                                    initial={{ width: 0 }}
                                    animate={{ width: '65%' }}
                                    transition={{ duration: 1.5, ease: "easeOut" }}
                                    className="h-full bg-white shadow-[0_0_15px_rgba(255,255,255,0.5)]"
                                  />
                                </div>
                                <div className="flex justify-between text-[10px] font-bold uppercase">
                                  <span>Used: $8,550</span>
                                  <span>Available: $16,450</span>
                                </div>
                              </motion.div>

                              <motion.div 
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: 0.5 }}
                                className="glass-card p-8 rounded-[2.5rem] space-y-6"
                              >
                                <h3 className="text-xl font-black tracking-tight">Quick Insights</h3>
                                <div className="space-y-4">
                                  {[
                                    { label: 'Savings', value: '+$1,200', color: 'text-emerald-500' },
                                    { label: 'Spending', value: '-$3,450', color: 'text-rose-500' },
                                    { label: 'Rewards', value: '450 pts', color: 'text-amber-500' }
                                  ].map((item) => (
                                    <div 
                                      key={item.label} 
                                      onClick={() => addNotification(`Viewing ${item.label} details...`)}
                                      className="flex justify-between items-center p-4 bg-slate-50 rounded-2xl border border-slate-100 cursor-pointer hover:bg-slate-100 transition-colors"
                                    >
                                      <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">{item.label}</span>
                                      <span className={`font-black ${item.color}`}>{item.value}</span>
                                    </div>
                                  ))}
                                </div>
                              </motion.div>
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.div>
                )}

                {activeTab === 'bank' && (
                  <motion.div
                    key="bank"
                    initial={{ opacity: 0, scale: 0.98, filter: "blur(10px)" }}
                    animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
                    exit={{ opacity: 0, scale: 1.02, filter: "blur(10px)" }}
                    transition={{ type: "spring", bounce: 0, duration: 0.4 }}
                    className="max-w-4xl mx-auto"
                  >
                    <BankLinking />
                  </motion.div>
                )}

                {activeTab === 'calc' && (
                  <motion.div
                    key="calc"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="max-w-4xl mx-auto"
                  >
                    <EMICalculator />
                  </motion.div>
                )}

                {activeTab === 'cards' && (
                  <motion.div
                    key="cards"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="max-w-2xl mx-auto"
                  >
                    <Cards />
                  </motion.div>
                )}

                {activeTab === 'profile' && (
                  <motion.div
                    key="profile"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="max-w-2xl mx-auto"
                  >
                    <Profile initialSubView={profileSubTab} onSubViewChange={setProfileSubTab} />
                  </motion.div>
                )}

                {activeTab === 'search' && (
                  <motion.div
                    key="search"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="max-w-4xl mx-auto"
                  >
                    <Shop />
                  </motion.div>
                )}
              </AnimatePresence>
            </main>

            <BottomNav activeTab={activeTab} setActiveTab={setActiveTab} />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

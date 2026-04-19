import React, { useState, useEffect, useCallback } from 'react';
import { usePlaidLink } from 'react-plaid-link';
import { motion, AnimatePresence } from 'motion/react';
import { Landmark, Link as LinkIcon, CheckCircle2, AlertCircle, ArrowRight, Wallet, History, CreditCard } from 'lucide-react';

export const BankLinking = () => {
  const [linkToken, setLinkToken] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [connected, setConnected] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [accounts, setAccounts] = useState<any[]>([]);
  const [transactions, setTransactions] = useState<any[]>([]);

  // Fetch link token from server
  const generateToken = async () => {
    try {
      const response = await fetch('/api/create_link_token', { method: 'POST' });
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || 'Failed to initialize bank linking.');
      }
      setLinkToken(data.link_token);
    } catch (err: any) {
      setError(err.message);
    }
  };

  useEffect(() => {
    generateToken();
  }, []);

  const onSuccess = useCallback(async (public_token: string, metadata: any) => {
    setLoading(true);
    try {
      await fetch('/api/exchange_public_token', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ public_token }),
      });
      setConnected(true);
      fetchAccountData();
    } catch (err) {
      setError('Failed to connect account.');
    } finally {
      setLoading(false);
    }
  }, []);

  const fetchAccountData = async () => {
    try {
      const [authRes, transRes] = await Promise.all([
        fetch('/api/auth'),
        fetch('/api/transactions')
      ]);
      const authData = await authRes.json();
      const transData = await transRes.json();
      setAccounts(authData.accounts || []);
      setTransactions(transData.transactions || []);
    } catch (err) {
      console.error('Error fetching data:', err);
    }
  };

  const { open, ready } = usePlaidLink({
    token: linkToken,
    onSuccess,
  });

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col gap-2">
        <h2 className="text-3xl font-black tracking-tighter">Bank Integration</h2>
        <p className="text-slate-500 text-sm font-medium">Link your account for seamless payments and real-time balance tracking.</p>
      </div>

      {!connected ? (
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-card p-10 rounded-[2.5rem] flex flex-col items-center text-center gap-6 relative overflow-hidden"
        >
          {loading && (
            <div className="absolute top-6 right-6 flex items-center gap-2 px-3 py-1 rounded-full bg-amber-50 text-[10px] font-black uppercase tracking-widest text-amber-600 border border-amber-100 z-10">
              <div className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-pulse" />
              Connecting
            </div>
          )}
          {error && (
            <div className="absolute top-6 right-6 flex items-center gap-2 px-3 py-1 rounded-full bg-rose-50 text-[10px] font-black uppercase tracking-widest text-rose-600 border border-rose-100 z-10">
              <div className="w-1.5 h-1.5 rounded-full bg-rose-500" />
              Error
            </div>
          )}
          
          <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center text-primary">
            <Landmark className="w-10 h-10" />
          </div>
          <div className="space-y-2">
            <h3 className="text-xl font-bold">Secure Your Payments</h3>
            <p className="text-slate-500 max-w-sm mx-auto text-sm leading-relaxed">
              We use 256-bit encryption through Plaid to ensure your financial data stays private and secure.
            </p>
          </div>
          
          <button
            onClick={() => open()}
            disabled={!ready || loading}
            className="w-full max-w-xs gradient-bg text-white py-4 rounded-2xl font-bold shadow-lg shadow-primary/30 hover:shadow-primary/40 transition-all flex items-center justify-center gap-2 group disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? (
              <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            ) : (
              <>
                <LinkIcon className="w-5 h-5 group-hover:rotate-12 transition-transform" />
                <span>Link Primary Bank</span>
                <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
              </>
            )}
          </button>
          
          {error && (
            <div className="flex items-center gap-2 text-rose-500 text-sm font-bold bg-rose-50 px-4 py-2 rounded-xl">
              <AlertCircle className="w-4 h-4" />
              {error}
            </div>
          )}
        </motion.div>
      ) : (
        <div className="space-y-8">
          {/* Linked Success Section */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-emerald-500 p-8 rounded-[2.5rem] text-white relative overflow-hidden shadow-2xl shadow-emerald-200"
          >
            <div className="relative z-10 flex items-center justify-between">
              <div className="space-y-1">
                <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.2em] opacity-80">
                  <CheckCircle2 className="w-4 h-4" />
                  Successfully Connected
                </div>
                <h3 className="text-2xl font-black italic">Primary Account Linked</h3>
              </div>
              <button className="bg-white/20 hover:bg-white/30 p-4 rounded-2xl backdrop-blur-md transition-colors uppercase text-[10px] font-bold tracking-widest">
                Disconnect
              </button>
            </div>
            <div className="absolute top-0 right-0 p-8 opacity-10">
              <Landmark className="w-32 h-32" />
            </div>
          </motion.div>

          <AnimatePresence mode="popLayout" initial={false}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {accounts.map((acc, i) => (
                <motion.div 
                  key={acc.account_id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  whileHover={{ y: -5, scale: 1.01 }}
                  whileTap={{ scale: 0.98 }}
                  className="glass-card p-6 rounded-[2rem] flex flex-col justify-between h-48 group hover:border-primary/30 transition-all cursor-pointer"
                >
                  <div className="flex justify-between items-start">
                  <div className="w-10 h-10 bg-slate-100 rounded-xl flex items-center justify-center text-slate-400 group-hover:bg-primary group-hover:text-white transition-colors">
                    <Wallet className="w-5 h-5" />
                  </div>
                  <div className="flex flex-col items-end gap-1">
                    <div className="text-[10px] font-black uppercase text-slate-400">{acc.subtype}</div>
                    <div className="flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-emerald-50 text-[8px] font-black uppercase tracking-wider text-emerald-600 border border-emerald-100">
                      <div className="w-1 h-1 rounded-full bg-emerald-500 animate-pulse" />
                      Linked
                    </div>
                  </div>
                </div>
                <div>
                  <div className="text-sm font-bold text-slate-500">{acc.name}</div>
                  <div className="text-3xl font-black tracking-tighter">
                    ${acc.balances.current.toLocaleString()}
                  </div>
                </div>
              </motion.div>
            ))}
            </div>
          </AnimatePresence>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Payment Initiation Tool */}
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="glass-card p-6 rounded-[2rem] bg-slate-900 text-white flex flex-col gap-4 border-none shadow-2xl shadow-slate-900/20"
            >
              <h4 className="text-lg font-black tracking-tight flex items-center gap-2">
                <CreditCard className="w-5 h-5 text-primary" />
                Initiate Transaction
              </h4>
              <p className="text-slate-400 text-xs font-medium">Make a payment directly from your linked primary account.</p>
              <div className="mt-auto grid grid-cols-2 gap-3">
                <button className="bg-white/10 hover:bg-white/20 py-3 rounded-xl text-xs font-bold transition-colors">Pay Bills</button>
                <button className="bg-primary hover:bg-primary/90 py-3 rounded-xl text-xs font-bold transition-colors">Quick Pay</button>
              </div>
            </motion.div>
          </div>

          {/* Recent Transations */}
          <div className="space-y-6">
            <h3 className="text-xl font-black tracking-tight flex items-center gap-2">
              <History className="w-5 h-5 text-slate-400" />
              Synced Transactions
            </h3>
            <div className="space-y-4">
              {transactions.length > 0 ? transactions.slice(0, 5).map((tx, i) => (
                <motion.div
                  key={tx.transaction_id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className="glass-card p-4 rounded-2xl flex items-center justify-between group hover:shadow-lg transition-all"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-slate-50 rounded-xl flex items-center justify-center font-bold text-slate-400 group-hover:text-primary transition-colors">
                      {tx.name[0]}
                    </div>
                    <div>
                      <div className="font-bold text-sm truncate max-w-[150px] md:max-w-xs">{tx.name}</div>
                      <div className="text-[10px] text-slate-400 font-bold uppercase">{tx.date}</div>
                    </div>
                  </div>
                  <div className={`font-black tracking-tighter ${tx.amount > 0 ? 'text-slate-900' : 'text-emerald-500'}`}>
                    {tx.amount > 0 ? `-$${tx.amount.toFixed(2)}` : `+$${Math.abs(tx.amount).toFixed(2)}`}
                  </div>
                </motion.div>
              )) : (
                <div className="text-center py-12 text-slate-400 font-bold text-sm bg-slate-50 rounded-[2rem] border-2 border-dashed border-slate-200">
                  Select an account to view transactions
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

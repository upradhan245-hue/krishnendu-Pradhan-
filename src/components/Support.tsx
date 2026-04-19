import { useState, useRef, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  HelpCircle, 
  MessageCircle, 
  Mail, 
  ChevronRight, 
  Send, 
  User, 
  Bot, 
  Sparkles, 
  ArrowLeft,
  X,
  ShieldCheck,
  Zap,
  Search as SearchIcon,
  Phone,
  HeadphonesIcon
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { GoogleGenAI } from "@google/genai";

interface Message {
  role: 'user' | 'bot';
  text: string;
}

const faqs = [
  { id: 1, question: "How to increase limit?", answer: "You can increase your limit by completing your full KYC and maintaining a good repayment history. Usually, we review limits every 3 months based on your spending patterns and timely repayments." },
  { id: 2, question: "Refund policy", answer: "Refunds reach your original payment method within 5-7 business days after the merchant processes the request. We notify you instantly when the refund is initiated." },
  { id: 3, question: "Interest rates", answer: "FlexiPay offers 0% interest for the first 3 months on most purchases. After that, nominal interest may apply based on your credit score, usually ranging between 12-18% annually." },
  { id: 4, question: "Missing transaction?", answer: "If a transaction is missing, please wait 24 hours for it to clear. If it still doesn't appear, use the 'Raise a Ticket' feature in the payment details screen." },
  { id: 5, question: "Account security", answer: "Your account is protected by hardware-level encryption and biometric authentication. We never store your full card details on our servers." },
];

export function Support({ onBack, userName = "Uttam Pradhan", userPhone = "+91 98765 43210" }: { 
  onBack?: () => void,
  userName?: string,
  userPhone?: string
}) {
  const [chatOpen, setChatOpen] = useState(false);
  const [reportingOpen, setReportingOpen] = useState(false);
  const [reportStep, setReportStep] = useState(1);
  const [reportType, setReportType] = useState<string | null>(null);
  const [reportDescription, setReportDescription] = useState('');
  const [isSubmittingReport, setIsSubmittingReport] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedFaq, setExpandedFaq] = useState<number | null>(null);
  const [messages, setMessages] = useState<Message[]>([
    { role: 'bot', text: "Hello! I'm your FlexiPay Assistant. How can I help you today?" }
  ]);
  const [inputText, setInputText] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [submittedTickets, setSubmittedTickets] = useState([
    { id: 'SR-8820', type: 'suspicious', status: 'In Review', date: '2 days ago' },
    { id: 'SR-8701', type: 'unauthorized', status: 'Resolved', date: '1 week ago' },
  ]);
  const chatEndRef = useRef<HTMLDivElement>(null);

  const filteredFaqs = useMemo(() => {
    return faqs.filter(faq => 
      faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
      faq.answer.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [searchQuery]);

  const handleCallSupport = () => {
    window.dispatchEvent(new CustomEvent('app-notify', { 
      detail: `Requesting callback for ${userName} (${userPhone}). System synced.` 
    }));
    
    // Professional Admin/Management Simulation
    console.log(`[MANAGEMENT LOG] Emergency callback request received.`);
    console.log(`[USER DATA] Name: ${userName}, Phone: ${userPhone}, Account Status: ACTIVE`);
    
    setTimeout(() => {
      window.dispatchEvent(new CustomEvent('app-notify', { 
        detail: "Senior Advisor notified. Expected call within 30 seconds." 
      }));
    }, 1500);
  };

  const handleSendEmail = () => {
    window.location.href = "mailto:support@ais-bank.com?subject=Support Needed";
    window.dispatchEvent(new CustomEvent('app-notify', { detail: "Opening your default email client..." }));
  };

  const handleSubmitReport = () => {
    if (!reportType) return;
    setIsSubmittingReport(true);
    
    // Professional Strike Team Response Simulation
    setTimeout(() => {
      const newTicketId = `SR-${Math.floor(1000 + Math.random() * 9000)}`;
      const newTicket = {
        id: newTicketId,
        type: reportType,
        status: 'In Review',
        date: 'Just now'
      };
      setSubmittedTickets(prev => [newTicket, ...prev]);
      setIsSubmittingReport(false);
      setReportStep(3);
      window.dispatchEvent(new CustomEvent('app-notify', { detail: `CRITICAL: Ticket ${newTicketId} raised. Logs captured.` }));
    }, 2500);
  };

  const closeReport = () => {
    setReportingOpen(false);
    setTimeout(() => {
      setReportStep(1);
      setReportType(null);
      setReportDescription('');
    }, 500);
  };

  const scrollToBottom = () => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = async () => {
    if (!inputText.trim() || isLoading) return;

    const userMsg = inputText.trim();
    setMessages(prev => [...prev, { role: 'user', text: userMsg }]);
    setInputText('');
    setIsLoading(true);

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY as string });
      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: userMsg,
        config: {
          systemInstruction: `You are the FlexiPay BNPL AI Support Agent. 
          Your tone is professional, helpful, and technologically advanced. 
          FlexiPay BNPL allows users to shop now and pay later in 3 interest-free EMIs. 
          Users can link bank accounts through Plaid, view virtual cards, and track transactions.
          Common issues: Bank linking errors, limit increases, and merchant refunds.
          Always be concise and efficient. If you don't know something, ask the user to email support@flexipay.app.`
        }
      });

      const botText = response.text || "I'm sorry, I'm having trouble connecting right now. Please try again soon.";
      setMessages(prev => [...prev, { role: 'bot', text: botText }]);
    } catch (error) {
      console.error("AI Assistant Error:", error);
      setMessages(prev => [...prev, { role: 'bot', text: "Service temporarily unavailable. Please try again later." }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="space-y-6 pb-20">
      {/* Innovative Compact AI Aura Banner */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="relative overflow-hidden p-6 bg-slate-950 rounded-[2.5rem] text-white shadow-2xl group border border-white/5"
      >
        {/* Dynamic Gemini Aura (Red, Nil/Blue Flow) */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <motion.div 
            animate={{ 
              x: [-100, 200, -100],
              y: [-100, 100, -100],
              opacity: [0.3, 0.5, 0.3]
            }}
            transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-0 left-0 w-80 h-80 bg-rose-600/30 rounded-full blur-[100px] mix-blend-screen"
          />
          <motion.div 
            animate={{ 
              x: [200, -100, 200],
              y: [100, -100, 100],
              opacity: [0.2, 0.4, 0.2]
            }}
            transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
            className="absolute bottom-0 right-0 w-80 h-80 bg-blue-600/30 rounded-full blur-[100px] mix-blend-screen"
          />
        </div>

        <div className="relative z-10 flex flex-col md:flex-row items-center gap-6">
          <div className="flex-1 flex items-center gap-5">
            <motion.div
              whileHover={{ rotate: 360 }}
              transition={{ duration: 0.8 }}
              className="w-16 h-16 bg-white/5 backdrop-blur-3xl border border-white/10 rounded-2xl flex items-center justify-center shrink-0 shadow-2xl"
            >
              <div className="absolute inset-0 bg-gradient-to-tr from-rose-500/20 to-blue-500/20 rounded-2xl animate-pulse" />
              <HeadphonesIcon className="w-8 h-8 text-white relative z-10" />
            </motion.div>
            <div className="space-y-1">
              <h1 className="text-2xl font-black tracking-tight leading-none bg-clip-text text-transparent bg-gradient-to-r from-white to-white/60">
                How can we help?
              </h1>
              <div className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse" />
                <p className="text-white/40 font-bold text-[8px] uppercase tracking-[0.3em]">
                  AI Support Online • 24/7 Priority
                </p>
              </div>
            </div>
          </div>
          
          <div className="flex items-center gap-2 shrink-0 sm:mt-0 mt-2">
            <Button 
              onClick={() => setChatOpen(true)}
              className="bg-white text-slate-950 hover:bg-slate-100 rounded-xl px-4 py-5 font-black text-[9px] uppercase tracking-[0.1em] active-press shadow-xl flex items-center gap-2 shrink-0 border-none group"
            >
              <Bot className="w-4 h-4 text-indigo-600 group-hover:rotate-12 transition-transform" />
              <span>Live Chat</span>
            </Button>
            
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="relative"
            >
              <motion.div
                animate={{ 
                  scale: [1, 1.15, 1],
                  opacity: [0.3, 0.1, 0.3]
                }}
                transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
                className="absolute inset-0 bg-emerald-400 rounded-xl blur-md"
              />
              <Button 
                onClick={handleCallSupport}
                variant="outline"
                className="relative bg-slate-900/60 border-2 border-emerald-500/40 text-white hover:bg-emerald-500/10 rounded-xl px-4 py-5 font-black text-[9px] uppercase tracking-[0.12em] backdrop-blur-2xl active-press flex items-center gap-2.5 shrink-0 transition-all duration-300"
              >
                <div className="relative flex items-center justify-center">
                  <motion.div 
                    animate={{ 
                      scale: [1, 1.4, 1],
                      opacity: [0.5, 0, 0.5]
                    }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                    className="absolute w-6 h-6 bg-emerald-400 rounded-full blur-xs"
                  />
                  <motion.div
                    animate={{ 
                      rotate: [0, -10, 10, -10, 0],
                      scale: [1, 1.1, 1]
                    }}
                    transition={{ 
                      duration: 3.5, 
                      repeat: Infinity,
                      ease: "easeInOut"
                    }}
                  >
                    <Phone className="w-4 h-4 text-emerald-400 relative z-10 drop-shadow-[0_0_8px_rgba(52,211,153,0.6)]" />
                  </motion.div>
                </div>
                <span className="text-white font-black whitespace-nowrap tracking-wider drop-shadow-md">Call Support</span>
              </Button>
            </motion.div>
          </div>
        </div>
      </motion.div>

      {/* Premium Dashboard Stats Grid - Dynamic Integration */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: 'Active Tickets', value: submittedTickets.filter(t => t.status !== 'Resolved').length.toString().padStart(2, '0'), icon: MessageCircle, color: 'text-blue-500', bg: 'bg-blue-50' },
          { label: 'Avg Feedback', value: '4.9', icon: Sparkles, color: 'text-amber-500', bg: 'bg-amber-50' },
          { label: 'Security Score', value: '98%', icon: ShieldCheck, color: 'text-emerald-500', bg: 'bg-emerald-50' },
          { label: 'Cloud Status', value: 'Live', icon: Zap, color: 'text-rose-500', bg: 'bg-rose-50' },
        ].map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="glass-card p-5 rounded-[2rem] border border-slate-100 bg-white shadow-sm flex flex-col items-center text-center space-y-2 hover:shadow-md transition-all"
          >
            <div className={`w-10 h-10 ${stat.bg} ${stat.color} rounded-xl flex items-center justify-center`}>
              <stat.icon className="w-5 h-5" />
            </div>
            <div>
              <div className="text-xl font-black text-slate-900">{stat.value}</div>
              <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{stat.label}</div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Modern Searchable FAQ Section */}
      <div className="space-y-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <h2 className="text-2xl font-black tracking-tight flex items-center gap-3">
            <Sparkles className="w-6 h-6 text-primary" />
            Instant Support
          </h2>
          <div className="relative w-full md:w-64 group">
            <SearchIcon className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 group-focus-within:text-primary transition-colors" />
            <input 
              type="text"
              placeholder="Search topics..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-slate-50 border border-slate-100 rounded-2xl pl-10 pr-4 py-3 text-xs font-bold outline-none focus:ring-4 focus:ring-primary/5 focus:border-primary transition-all shadow-sm"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <AnimatePresence mode="popLayout">
            {filteredFaqs.map((faq) => (
              <motion.div
                key={faq.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                onClick={() => setExpandedFaq(expandedFaq === faq.id ? null : faq.id)}
                className={`glass-card p-5 rounded-[2rem] border transition-all cursor-pointer group ${
                  expandedFaq === faq.id ? 'border-primary ring-4 ring-primary/5 bg-white' : 'border-slate-100 hover:bg-slate-50'
                }`}
              >
                <div className="flex items-center justify-between gap-4">
                  <span className="text-sm font-black text-slate-800 tracking-tight leading-tight">{faq.question}</span>
                  <motion.div 
                    animate={{ rotate: expandedFaq === faq.id ? 90 : 0 }}
                    className={`shrink-0 w-8 h-8 rounded-full flex items-center justify-center transition-colors ${
                      expandedFaq === faq.id ? 'bg-primary text-white' : 'bg-slate-100 text-slate-400'
                    }`}
                  >
                    <ChevronRight className="w-4 h-4" />
                  </motion.div>
                </div>
                <AnimatePresence>
                  {expandedFaq === faq.id && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      className="overflow-hidden"
                    >
                      <p className="text-xs font-bold text-slate-500 mt-4 leading-relaxed h-auto">
                        {faq.answer}
                      </p>
                      <div className="flex gap-2 mt-4 pt-4 border-t border-slate-50">
                        <Button variant="ghost" className="text-[10px] h-8 px-3 font-black uppercase text-primary tracking-widest rounded-lg">Helpful</Button>
                        <Button variant="ghost" className="text-[10px] h-8 px-3 font-black uppercase text-slate-400 tracking-widest rounded-lg">Report</Button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>

      {/* Support Action Center - Upgraded with VFX & Modern Animations */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <motion.div 
          whileHover={{ y: -10, scale: 1.02 }}
          className="relative overflow-hidden p-8 rounded-[2.5rem] bg-indigo-600 group shadow-2xl shadow-indigo-500/30 transition-all cursor-pointer"
          onClick={handleSendEmail}
        >
          {/* Animated Mesh Gradient VFX */}
          <motion.div 
            animate={{ 
              background: [
                "linear-gradient(135deg, #4f46e5 0%, #312e81 100%)",
                "linear-gradient(135deg, #4338ca 0%, #4f46e5 100%)",
                "linear-gradient(135deg, #312e81 0%, #4338ca 100%)"
              ]
            }}
            transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
            className="absolute inset-0"
          />
          
          {/* Floating VFX Particles */}
          <motion.div 
            animate={{ 
              x: [0, 100, 0],
              y: [0, -50, 0],
              scale: [1, 1.5, 1],
              opacity: [0.1, 0.4, 0.1]
            }}
            transition={{ duration: 8, repeat: Infinity }}
            className="absolute top-0 right-0 w-64 h-64 bg-cyan-400 rounded-full blur-[100px] mix-blend-screen pointer-events-none"
          />
          <motion.div 
            animate={{ 
              x: [0, -80, 0],
              y: [0, 40, 0],
              scale: [0.8, 1.3, 0.8],
              opacity: [0.1, 0.3, 0.1]
            }}
            transition={{ duration: 12, repeat: Infinity, delay: 1 }}
            className="absolute bottom-0 left-0 w-56 h-56 bg-white rounded-full blur-[90px] mix-blend-overlay pointer-events-none"
          />

          <div className="relative z-10 space-y-6">
            <motion.div 
              whileHover={{ rotate: [0, -10, 10, 0] }}
              className="w-16 h-16 bg-white/10 backdrop-blur-2xl rounded-2xl flex items-center justify-center border border-white/20 shadow-[0_0_30px_rgba(255,255,255,0.2)] group-hover:scale-110 group-hover:bg-white group-hover:text-indigo-600 transition-all duration-500"
            >
              <Mail className="w-8 h-8 text-white group-hover:text-indigo-600" />
            </motion.div>
            
            <div className="space-y-2">
              <h3 className="text-3xl font-black text-white tracking-tight drop-shadow-sm">Expert Support</h3>
              <p className="text-sm font-bold text-indigo-100/80 leading-relaxed max-w-[240px]">
                Direct access to our senior financial advisory board.
              </p>
            </div>

            <div className="flex items-center justify-between pt-4">
              <div className="px-3 py-1 bg-white/10 backdrop-blur-md rounded-full flex items-center gap-2 border border-white/10">
                <div className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse shadow-[0_0_10px_rgba(52,211,153,0.8)]" />
                <span className="text-[10px] font-black text-white/90 uppercase tracking-[0.2em]">Priority Ready</span>
              </div>
              <Button 
                variant="secondary"
                className="bg-white text-indigo-600 hover:bg-indigo-50 rounded-2xl font-black uppercase tracking-widest text-[10px] px-8 h-12 shadow-xl"
              >
                Connect Now
              </Button>
            </div>
          </div>
        </motion.div>

        <motion.div 
          whileHover={{ y: -10, scale: 1.02 }}
          onClick={() => setReportingOpen(true)}
          className="relative overflow-hidden p-8 rounded-[2.5rem] bg-slate-950 group shadow-2xl shadow-black/50 transition-all cursor-pointer border border-slate-800"
        >
          {/* Security 'Red Alert' VFX Glow */}
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_120%,rgba(225,29,72,0.15),transparent_70%)]" />
          
          {/* Animated Scanline VFX */}
          <motion.div 
            animate={{ 
              top: ["-100%", "200%"]
            }}
            transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
            className="absolute left-0 right-0 h-20 bg-gradient-to-b from-transparent via-rose-500/10 to-transparent pointer-events-none"
          />

          <div className="relative z-10 h-full flex flex-col justify-between">
            <div className="space-y-6">
              <motion.div 
                animate={{ 
                  boxShadow: ["0 0 0px rgba(225,29,72,0)", "0 0 40px rgba(225,29,72,0.2)", "0 0 0px rgba(225,29,72,0)"]
                }}
                transition={{ duration: 2, repeat: Infinity }}
                className="w-16 h-16 bg-rose-500/5 rounded-2xl flex items-center justify-center text-rose-500 border border-rose-500/20 group-hover:bg-rose-600 group-hover:text-white group-hover:scale-110 transition-all duration-500"
              >
                <ShieldCheck className="w-8 h-8" />
              </motion.div>
              
              <div className="space-y-2">
                <h3 className="text-3xl font-black text-white tracking-tight">Strike Team</h3>
                <p className="text-sm font-bold text-slate-400 leading-relaxed max-w-[240px]">
                  Immediate forensic response for suspicious account activity.
                </p>
              </div>
            </div>

            <Button 
              variant="outline" 
              className="w-full mt-10 rounded-2xl border-slate-800 bg-slate-900/50 text-slate-300 font-black uppercase tracking-widest text-[10px] h-14 group-hover:border-rose-500 group-hover:text-rose-500 group-hover:bg-rose-500/10 transition-all active-press"
            >
              Emergency Report
            </Button>
          </div>
        </motion.div>
      </div>

      {/* Dynamic Security Reporting Interface */}
      <AnimatePresence>
        {reportingOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[300] bg-slate-950/90 backdrop-blur-xl flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              className="w-full max-w-lg bg-white rounded-[3rem] overflow-hidden shadow-2xl p-8 space-y-8"
            >
              <div className="flex justify-between items-center">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-rose-500 rounded-xl flex items-center justify-center text-white">
                    <ShieldCheck className="w-6 h-6" />
                  </div>
                  <h3 className="text-xl font-black text-slate-900">Security Strike Team</h3>
                </div>
                <Button variant="ghost" size="icon" onClick={closeReport} className="rounded-full">
                  <X className="w-6 h-6" />
                </Button>
              </div>

              {reportStep === 1 && (
                <div className="space-y-6">
                  <div className="space-y-2">
                    <p className="text-sm font-black text-slate-800">Choose Incident Category</p>
                    <p className="text-xs font-bold text-slate-400">Select the primary risk factor for immediate action.</p>
                  </div>
                  <div className="grid grid-cols-1 gap-3">
                    {[
                      { id: 'lost', label: 'Lost / Stolen Account Access', icon: User },
                      { id: 'suspicious', label: 'Suspicious Transaction Activity', icon: Zap },
                      { id: 'unauthorized', label: 'Unauthorized Login Attempt', icon: ShieldCheck },
                    ].map((type) => (
                      <button
                        key={type.id}
                        onClick={() => setReportType(type.id)}
                        className={`w-full p-5 rounded-2xl border-2 flex items-center gap-4 transition-all text-left ${
                          reportType === type.id 
                          ? 'border-primary bg-primary/5 ring-4 ring-primary/5' 
                          : 'border-slate-100 bg-slate-50 hover:bg-white hover:border-slate-200'
                        }`}
                      >
                        <type.icon className={`w-6 h-6 ${reportType === type.id ? 'text-primary' : 'text-slate-400'}`} />
                        <span className={`text-sm font-black ${reportType === type.id ? 'text-primary' : 'text-slate-700'}`}>{type.label}</span>
                      </button>
                    ))}
                  </div>
                  <Button 
                    onClick={() => reportType && setReportStep(2)}
                    disabled={!reportType}
                    className="w-full py-7 rounded-2xl gradient-bg text-white font-black uppercase tracking-widest disabled:opacity-50"
                  >
                    Next Protocol Step
                  </Button>
                </div>
              )}

              {reportStep === 2 && (
                <div className="space-y-6">
                  <div className="space-y-2">
                    <p className="text-sm font-black text-slate-800">Incident Documentation</p>
                    <p className="text-xs font-bold text-slate-400">Provide brief details to help our forensic team.</p>
                  </div>
                  <textarea 
                    value={reportDescription}
                    onChange={(e) => setReportDescription(e.target.value)}
                    placeholder="Describe what happened (optional)..."
                    className="w-full bg-slate-50 border border-slate-100 rounded-3xl p-6 min-h-[150px] outline-none focus:ring-4 focus:ring-primary/5 focus:border-primary font-bold text-sm transition-all"
                  />
                  <div className="flex gap-4">
                    <Button 
                      variant="outline" 
                      onClick={() => setReportStep(1)}
                      className="flex-1 py-7 rounded-2xl border-slate-200 font-black uppercase tracking-widest"
                    >
                      Back
                    </Button>
                    <Button 
                      onClick={handleSubmitReport}
                      disabled={isSubmittingReport}
                      className="flex-[2] py-7 rounded-2xl bg-rose-600 text-white font-black uppercase tracking-widest hover:bg-rose-700 shadow-xl shadow-rose-500/20"
                    >
                      {isSubmittingReport ? 'Engaging Support...' : 'Initiate Lockdown'}
                    </Button>
                  </div>
                </div>
              )}

              {reportStep === 3 && (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center space-y-6 py-4"
                >
                  <div className="w-20 h-20 bg-emerald-500 rounded-full flex items-center justify-center mx-auto shadow-2xl shadow-emerald-500/30">
                    <ShieldCheck className="w-10 h-10 text-white" />
                  </div>
                  <div className="space-y-2">
                    <h4 className="text-2xl font-black text-slate-900 tracking-tight">Account Restricted</h4>
                    <p className="text-sm font-bold text-slate-500 leading-relaxed">
                      Your incident ticket **#SR-9921** has been prioritized. Our Strike Team is currently reviewing your account logs. You will receive an update via encrypted SMS shortly.
                    </p>
                  </div>
                  <Button 
                    onClick={closeReport}
                    className="w-full py-7 rounded-2xl gradient-bg text-white font-black uppercase tracking-widest"
                  >
                    Monitor Incident
                  </Button>
                </motion.div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Quick Service Aura Stat */}
      <div className="p-6 bg-slate-50 border border-slate-100 rounded-[2rem] flex flex-wrap gap-6 justify-center md:justify-between items-center">
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 bg-emerald-500 rounded-xl flex items-center justify-center text-white shadow-lg">
            <Zap className="w-5 h-5 shadow-inner" />
          </div>
          <div>
            <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Aura Engine Status</div>
            <div className="text-sm font-black text-emerald-600">Operational • Stable</div>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 bg-blue-500 rounded-xl flex items-center justify-center text-white shadow-lg">
            <Bot className="w-5 h-5 shadow-inner" />
          </div>
          <div>
            <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Avg Resp. Time</div>
            <div className="text-sm font-black text-blue-600">~1.2 Minutes</div>
          </div>
        </div>
        <div className="flex gap-2">
          {['Mon', 'Tue', 'Wed', 'Thu', 'Fri'].map(day => (
            <div key={day} className="w-8 h-8 bg-white border border-slate-100 rounded-lg flex items-center justify-center text-[10px] font-black text-slate-400">
              {day[0]}
            </div>
          ))}
        </div>
      </div>

      {/* Full-Screen Live Chat AI Assistant */}
      <AnimatePresence>
        {chatOpen && (
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 40 }}
            className="fixed inset-0 z-[200] bg-white flex flex-col"
          >
            {/* Chat Header */}
            <div className="p-6 border-b border-slate-100 flex items-center justify-between bg-white shadow-sm">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 gradient-bg rounded-2xl flex items-center justify-center text-white shadow-lg">
                  <Bot className="w-7 h-7" />
                </div>
                <div>
                  <h3 className="text-xl font-black text-slate-900 tracking-tight">FlexiPay Support</h3>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
                    <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Always Active</span>
                  </div>
                </div>
              </div>
              <Button 
                variant="ghost" 
                size="icon" 
                onClick={() => setChatOpen(false)}
                className="rounded-full hover:bg-slate-100"
              >
                <X className="w-6 h-6" />
              </Button>
            </div>

            {/* Chat Body */}
            <div className="flex-grow overflow-y-auto p-6 space-y-6 bg-slate-50/50">
              {messages.map((msg, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: msg.role === 'user' ? 20 : -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div className={`max-w-[80%] p-5 rounded-[2rem] shadow-sm flex gap-3 ${
                    msg.role === 'user' 
                    ? 'bg-primary text-white rounded-tr-none' 
                    : 'bg-white text-slate-800 rounded-tl-none border border-slate-100'
                  }`}>
                    <div className="shrink-0 pt-1">
                      {msg.role === 'user' ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4 text-primary" />}
                    </div>
                    <p className="text-sm font-bold leading-relaxed">{msg.text}</p>
                  </div>
                </motion.div>
              ))}
              {isLoading && (
                <div className="flex justify-start">
                  <div className="bg-white p-5 rounded-[2rem] rounded-tl-none border border-slate-100 shadow-sm flex gap-2">
                    <div className="w-2 h-2 bg-primary rounded-full animate-bounce [animation-delay:-0.3s]" />
                    <div className="w-2 h-2 bg-primary rounded-full animate-bounce [animation-delay:-0.15s]" />
                    <div className="w-2 h-2 bg-primary rounded-full animate-bounce" />
                  </div>
                </div>
              )}
              <div ref={chatEndRef} />
            </div>

            {/* Chat Input */}
            <div className="p-6 bg-white border-t border-slate-100">
              <div className="max-w-4xl mx-auto flex gap-4">
                <input 
                  type="text"
                  value={inputText}
                  placeholder="Ask anything about FlexiPay..."
                  onChange={(e) => setInputText(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
                  className="flex-grow bg-slate-50 border border-slate-100 rounded-[2rem] px-8 py-5 text-sm font-bold focus:ring-4 focus:ring-primary/10 outline-none transition-all"
                />
                <Button 
                  onClick={handleSendMessage}
                  disabled={isLoading || !inputText.trim()}
                  className="w-16 h-16 rounded-[1.5rem] gradient-bg text-white shadow-xl active-press shrink-0"
                >
                  <Send className="w-6 h-6" />
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

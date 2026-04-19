import { useState, useRef, ChangeEvent, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { User, Settings, Shield, Bell, HelpCircle, LogOut, ChevronRight, CreditCard, Camera, Plus, Landmark } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Support } from './Support';

interface ProfileProps {
  initialSubView?: string | null;
  onSubViewChange?: (view: string | null) => void;
}

export function Profile({ initialSubView, onSubViewChange }: ProfileProps) {
  const [userData, setUserData] = useState({
    fullName: 'Uttam Pradhan',
    email: 'upradhan245@gmail.com',
    phone: '+91 98765 43210',
    dob: '12 Oct 1995',
    address: 'Salt Lake City, Sector V, Kolkata'
  });
  const [isEditingPersonal, setIsEditingPersonal] = useState(false);
  const [tempUserData, setTempUserData] = useState({...userData});

  const savePersonalInfo = () => {
    setUserData(tempUserData);
    setIsEditingPersonal(false);
    window.dispatchEvent(new CustomEvent('app-notify', { detail: "Personal information updated successfully!" }));
  };

  const cancelPersonalInfo = () => {
    setTempUserData(userData);
    setIsEditingPersonal(false);
  };

  const [paymentMethods, setPaymentMethods] = useState([
    { id: '1', type: 'card', name: 'Platinum Card', last4: '4242', expiry: '12/28', isPrimary: true, provider: 'Visa' },
    { id: '2', type: 'bank', name: 'Chase Savings', last4: '8890', isPrimary: false, provider: 'Bank' },
  ]);

  const [isAddingMethod, setIsAddingMethod] = useState(false);

  const setPrimaryMethod = (id: string) => {
    setPaymentMethods(prev => prev.map(m => ({
      ...m,
      isPrimary: m.id === id
    })));
    window.dispatchEvent(new CustomEvent('app-notify', { detail: "Primary payment method updated" }));
  };

  const removeMethod = (id: string) => {
    if (paymentMethods.find(m => m.id === id)?.isPrimary && paymentMethods.length > 1) {
      window.dispatchEvent(new CustomEvent('app-notify', { detail: "Please set another primary method first" }));
      return;
    }
    setPaymentMethods(prev => prev.filter(m => m.id !== id));
    window.dispatchEvent(new CustomEvent('app-notify', { detail: "Payment method removed" }));
  };

  const handleAddMethod = () => {
    setIsAddingMethod(true);
    // Simulate adding a method
    setTimeout(() => {
      const newMethod = {
        id: Math.random().toString(36).substr(2, 9),
        type: 'card',
        name: 'Digital Virtual Card',
        last4: Math.floor(1000 + Math.random() * 9000).toString(),
        expiry: '05/29',
        isPrimary: false,
        provider: 'Mastercard'
      };
      setPaymentMethods(prev => [...prev, newMethod]);
      setIsAddingMethod(false);
      window.dispatchEvent(new CustomEvent('app-notify', { detail: "New payment method added successfully!" }));
    }, 1500);
  };

  const [securitySettings, setSecuritySettings] = useState({
    biometrics: true,
    twoFactor: false,
    loginAlerts: true,
    encryption: true
  });

  const [notificationSettings, setNotificationSettings] = useState({
    reminders: true,
    offers: true,
    alerts: true,
    updates: false
  });

  const toggleSecurity = (key: keyof typeof securitySettings) => {
    setSecuritySettings(prev => ({ ...prev, [key]: !prev[key] }));
    window.dispatchEvent(new CustomEvent('app-notify', { detail: `Security setting updated` }));
  };

  const toggleNotification = (key: keyof typeof notificationSettings) => {
    setNotificationSettings(prev => ({ ...prev, [key]: !prev[key] }));
    window.dispatchEvent(new CustomEvent('app-notify', { detail: `Notification preference saved` }));
  };

  const handleSignOutAll = () => {
    window.dispatchEvent(new CustomEvent('app-notify', { detail: "Signed out from all other active devices" }));
  };

  const [profileImage, setProfileImage] = useState<string | null>(null);
  const [activeSubView, setActiveSubView] = useState<string | null>(initialSubView || null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (initialSubView) {
      setActiveSubView(initialSubView);
    }
  }, [initialSubView]);

  const handleSubViewChange = (view: string | null) => {
    setActiveSubView(view);
    onSubViewChange?.(view);
  };

  const handleImageUpload = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setProfileImage(reader.result as string);
        window.dispatchEvent(new CustomEvent('app-notify', { detail: "Profile picture updated!" }));
      };
      reader.readAsDataURL(file);
    }
  };

  const triggerFileInput = () => {
    fileInputRef.current?.click();
  };

  const menuItems = [
    { id: 'personal', icon: User, label: 'Personal Information', sub: 'Name, Email, Phone' },
    { id: 'payment', icon: CreditCard, label: 'Payment Methods', sub: 'Cards, Bank Accounts' },
    { id: 'security', icon: Shield, label: 'Security', sub: 'Password, Biometrics' },
    { id: 'notifications', icon: Bell, label: 'Notifications', sub: 'Alerts, Messages' },
    { id: 'support', icon: HelpCircle, label: 'Help & Support', sub: 'FAQs, Contact Us' },
  ];

  if (activeSubView) {
    return (
      <motion.div
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        className="space-y-8 pb-20"
      >
        <div className="flex items-center gap-4">
          <Button 
            variant="ghost" 
            size="icon" 
            onClick={() => handleSubViewChange(null)}
            className="rounded-full hover:bg-slate-100"
          >
            <ChevronRight className="w-6 h-6 rotate-180" />
          </Button>
          <h2 className="text-2xl font-black tracking-tight capitalize">
            {activeSubView.replace('-', ' ')}
          </h2>
        </div>

        <div className={activeSubView === 'support' ? "" : "glass-card p-8 rounded-[2.5rem] space-y-6"}>
          {activeSubView === 'personal' && (
            <div className="space-y-6">
              {[
                { label: 'Full Name', key: 'fullName', value: isEditingPersonal ? tempUserData.fullName : userData.fullName },
                { label: 'Email Address', key: 'email', value: isEditingPersonal ? tempUserData.email : userData.email },
                { label: 'Phone Number', key: 'phone', value: isEditingPersonal ? tempUserData.phone : userData.phone },
                { label: 'Date of Birth', key: 'dob', value: isEditingPersonal ? tempUserData.dob : userData.dob },
                { label: 'Billing Address', key: 'address', value: isEditingPersonal ? tempUserData.address : userData.address },
              ].map((field) => (
                <div key={field.label} className="space-y-2">
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{field.label}</label>
                  {isEditingPersonal ? (
                    <input 
                      type="text"
                      value={field.value}
                      onChange={(e) => setTempUserData(prev => ({ ...prev, [field.key]: e.target.value }))}
                      className="w-full p-4 bg-white rounded-2xl border-2 border-primary/20 focus:border-primary outline-none font-bold text-slate-800 transition-all shadow-sm"
                    />
                  ) : (
                    <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100 font-bold text-slate-800">
                      {field.value}
                    </div>
                  )}
                </div>
              ))}
              
              <div className="flex gap-4 pt-4">
                {isEditingPersonal ? (
                  <>
                    <Button 
                      onClick={cancelPersonalInfo}
                      variant="outline" 
                      className="flex-1 py-6 rounded-2xl border-slate-200 font-bold text-slate-500"
                    >
                      Cancel
                    </Button>
                    <Button 
                      onClick={savePersonalInfo}
                      className="flex-1 gradient-bg text-white rounded-2xl py-6 font-bold shadow-lg shadow-primary/20"
                    >
                      Save Changes
                    </Button>
                  </>
                ) : (
                  <Button 
                    onClick={() => setIsEditingPersonal(true)}
                    className="w-full gradient-bg text-white rounded-2xl py-6 font-bold active-press shadow-xl"
                  >
                    Edit Information
                  </Button>
                )}
              </div>
            </div>
          )}

          {activeSubView === 'payment' && (
            <div className="space-y-6">
              <AnimatePresence>
                {isAddingMethod && (
                  <motion.div 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="p-6 bg-primary/5 border-2 border-dashed border-primary/20 rounded-3xl text-center"
                  >
                    <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-3">
                      <Plus className="w-6 h-6 text-primary animate-spin-slow" />
                    </div>
                    <p className="text-sm font-black text-primary">Linking secure payment gateway...</p>
                  </motion.div>
                )}
              </AnimatePresence>

              <div className="space-y-4">
                {paymentMethods.map((method) => (
                  <motion.div 
                    key={method.id}
                    layout
                    className={`p-5 rounded-[2rem] border transition-all ${method.isPrimary ? 'bg-slate-900 text-white border-transparent ring-2 ring-primary/50' : 'bg-slate-50 border-slate-100 text-slate-800'}`}
                  >
                    <div className="flex justify-between items-start mb-4">
                      <div className="flex items-center gap-3">
                        <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${method.isPrimary ? 'bg-white/10' : 'bg-white shadow-sm'}`}>
                          {method.type === 'card' ? <CreditCard className="w-5 h-5" /> : <Landmark className="w-5 h-5" />}
                        </div>
                        <div>
                          <div className="text-sm font-black">{method.name}</div>
                          <div className={`text-[10px] font-bold uppercase tracking-widest ${method.isPrimary ? 'text-white/50' : 'text-slate-400'}`}>
                            {method.provider} •••• {method.last4}
                          </div>
                        </div>
                      </div>
                      {method.isPrimary && (
                        <span className="bg-primary text-[8px] font-black uppercase px-2 py-1 rounded-full text-white tracking-widest">Primary</span>
                      )}
                    </div>

                    <div className="flex gap-2">
                      {!method.isPrimary && (
                        <Button 
                          onClick={() => setPrimaryMethod(method.id)}
                          variant="ghost" 
                          className="flex-1 text-[10px] font-black uppercase tracking-widest h-10 rounded-xl hover:bg-slate-200"
                        >
                          Set Primary
                        </Button>
                      )}
                      <Button 
                        onClick={() => removeMethod(method.id)}
                        variant="ghost" 
                        className={`flex-1 text-[10px] font-black uppercase tracking-widest h-10 rounded-xl ${method.isPrimary ? 'text-white/30 hover:bg-white/10 hover:text-rose-400' : 'text-slate-400 hover:bg-slate-200 hover:text-rose-500'}`}
                      >
                        Remove
                      </Button>
                    </div>
                  </motion.div>
                ))}
              </div>

              <Button 
                onClick={handleAddMethod}
                disabled={isAddingMethod}
                variant="outline" 
                className="w-full py-8 rounded-[2rem] border-slate-200 font-black uppercase tracking-widest hover:bg-slate-50 active-press"
              >
                <Plus className="w-5 h-5 mr-3" />
                Add New Method
              </Button>

              <div className="p-4 bg-blue-50 rounded-2xl border border-blue-100 flex gap-3">
                <Shield className="w-5 h-5 text-blue-500 shrink-0" />
                <p className="text-[10px] font-bold text-blue-600/80 leading-relaxed uppercase tracking-wider">
                  All your payment data is encrypted with Bank-Grade AES-256 Security. Your information is never stored directly on our servers.
                </p>
              </div>
            </div>
          )}

          {activeSubView === 'security' && (
            <div className="space-y-6">
              <div className="space-y-4">
                {[
                  { label: 'Face ID / Biometrics', key: 'biometrics' as const, enabled: securitySettings.biometrics },
                  { label: 'Two-Factor Auth', key: 'twoFactor' as const, enabled: securitySettings.twoFactor },
                  { label: 'Login Notifications', key: 'loginAlerts' as const, enabled: securitySettings.loginAlerts },
                  { label: 'Data Encryption', key: 'encryption' as const, enabled: securitySettings.encryption },
                ].map((item) => (
                  <div key={item.label} className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl border border-slate-100">
                    <span className="text-sm font-bold text-slate-700">{item.label}</span>
                    <div 
                      onClick={() => toggleSecurity(item.key)}
                      className={`w-12 h-6 rounded-full p-1 cursor-pointer transition-colors ${item.enabled ? 'bg-primary' : 'bg-slate-300'}`}
                    >
                      <div className={`w-4 h-4 bg-white rounded-full shadow-md transform transition-transform ${item.enabled ? 'translate-x-6' : 'translate-x-0'}`} />
                    </div>
                  </div>
                ))}
              </div>

              <div className="pt-4">
                <Button 
                  onClick={handleSignOutAll}
                  variant="outline" 
                  className="w-full py-6 rounded-2xl border-rose-100 text-rose-500 font-bold hover:bg-rose-50 transition-colors"
                >
                  Sign out from all devices
                </Button>
                <p className="text-[10px] text-slate-400 font-bold text-center mt-4 uppercase tracking-widest">
                  Last login: Today, 10:45 AM from iPhone 15 Pro
                </p>
              </div>
            </div>
          )}

          {activeSubView === 'notifications' && (
            <div className="space-y-4">
              {[
                { label: 'Payment Reminders', key: 'reminders' as const, enabled: notificationSettings.reminders },
                { label: 'New Offers', key: 'offers' as const, enabled: notificationSettings.offers },
                { label: 'Security Alerts', key: 'alerts' as const, enabled: notificationSettings.alerts },
                { label: 'App Updates', key: 'updates' as const, enabled: notificationSettings.updates },
              ].map((item) => (
                <div key={item.label} className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl border border-slate-100">
                  <span className="text-sm font-bold text-slate-700">{item.label}</span>
                  <div 
                    onClick={() => toggleNotification(item.key)}
                    className={`w-12 h-6 rounded-full p-1 cursor-pointer transition-colors ${item.enabled ? 'bg-primary' : 'bg-slate-300'}`}
                  >
                    <div className={`w-4 h-4 bg-white rounded-full shadow-md transform transition-transform ${item.enabled ? 'translate-x-6' : 'translate-x-0'}`} />
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeSubView === 'support' && (
            <Support 
              onBack={() => handleSubViewChange(null)} 
              userName={userData.fullName}
              userPhone={userData.phone}
            />
          )}
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-8 pb-20"
    >
      <div className="glass-card p-8 rounded-[2.5rem] text-center space-y-4">
        <div className="relative inline-block">
          <div className="w-24 h-24 rounded-full gradient-bg p-1 mx-auto shadow-xl">
            <div className="w-full h-full bg-white rounded-full flex items-center justify-center overflow-hidden relative group">
              {profileImage ? (
                <img 
                  src={profileImage} 
                  alt="Profile" 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              ) : (
                <User className="w-12 h-12 text-slate-300" />
              )}
              <div 
                onClick={triggerFileInput}
                className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer"
              >
                <Camera className="w-6 h-6 text-white" />
              </div>
            </div>
          </div>
          <input 
            type="file" 
            ref={fileInputRef}
            onChange={handleImageUpload}
            accept="image/*"
            className="hidden"
          />
          <motion.button 
            whileHover={{ scale: 1.1 }}
            onClick={triggerFileInput}
            className="absolute bottom-0 right-0 w-8 h-8 bg-primary text-white rounded-full flex items-center justify-center border-4 border-white shadow-lg"
          >
            <Camera className="w-4 h-4" />
          </motion.button>
        </div>
        <div>
          <h2 className="text-2xl font-black tracking-tight">{userData.fullName}</h2>
          <p className="text-slate-500 font-bold text-sm uppercase tracking-widest">Platinum Member</p>
        </div>
        <div className="flex justify-center gap-4 pt-2">
          <div className="px-4 py-2 bg-slate-50 rounded-2xl border border-slate-100">
            <div className="text-[10px] font-bold text-slate-400 uppercase">Points</div>
            <div className="text-lg font-black text-primary">2,450</div>
          </div>
          <div className="px-4 py-2 bg-slate-50 rounded-2xl border border-slate-100">
            <div className="text-[10px] font-bold text-slate-400 uppercase">Rank</div>
            <div className="text-lg font-black text-secondary">#12</div>
          </div>
        </div>
      </div>

      <div className="glass-card rounded-[2.5rem] overflow-hidden border-0">
        {menuItems.map((item, index) => (
          <motion.button
            key={item.label}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1 }}
            onClick={() => handleSubViewChange(item.id)}
            className="w-full flex items-center justify-between p-6 hover:bg-slate-50 transition-all border-b border-slate-100 last:border-0 group"
          >
            <div className="flex items-center gap-4 text-left">
              <div className="w-12 h-12 bg-slate-100 rounded-2xl flex items-center justify-center text-slate-600 group-hover:bg-primary group-hover:text-white transition-colors">
                <item.icon className="w-6 h-6" />
              </div>
              <div>
                <div className="font-black text-slate-800">{item.label}</div>
                <div className="text-xs text-slate-400 font-bold">{item.sub}</div>
              </div>
            </div>
            <ChevronRight className="w-5 h-5 text-slate-300 group-hover:text-primary transition-colors" />
          </motion.button>
        ))}
      </div>

      <Button variant="ghost" className="w-full py-8 rounded-[2rem] text-rose-500 font-black uppercase tracking-widest hover:bg-rose-50 hover:text-rose-600">
        <LogOut className="w-5 h-5 mr-2" />
        Sign Out
      </Button>
    </motion.div>
  );
}

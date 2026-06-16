import { useState, FormEvent } from 'react';
import { useAuth } from '../context/AuthContext';
import { 
  X, Mail, Lock, Phone, MapPin, Building2, User, KeyRound, 
  AlertCircle, CheckCircle2, ChevronRight, HelpCircle, Eye, EyeOff
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { UserProfile } from '../types';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialTab?: 'login' | 'signup';
}

export default function AuthModal({ isOpen, onClose, initialTab = 'login' }: AuthModalProps) {
  const { logIn, signUp, resetPassword } = useAuth();
  
  const [tab, setTab] = useState<'login' | 'signup' | 'forgot'>(initialTab);
  const [role, setRole] = useState<'temple' | 'household' | 'vendor'>('temple');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Authentication states
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  
  // Generic / shared registration states
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [city, setCity] = useState('');

  // Temple states
  const [state, setState] = useState('');
  const [contactPerson, setContactPerson] = useState('');
  const [flowerWastePerDay, setFlowerWastePerDay] = useState<number>(5);

  // Household states
  const [flowerWastePerWeek, setFlowerWastePerWeek] = useState<number>(2);
  const [poojaFrequency, setPoojaFrequency] = useState<'Daily' | 'Weekly' | 'Occasional'>('Daily');

  // Vendor states
  const [businessType, setBusinessType] = useState<'Agarbathi Maker' | 'Perfume Maker' | 'Compost Maker' | 'Natural Dye Producer' | 'Candle Maker'>('Agarbathi Maker');
  const [description, setDescription] = useState('');
  const [website, setWebsite] = useState('');

  const clearForm = () => {
    setEmail('');
    setPassword('');
    setName('');
    setPhone('');
    setAddress('');
    setCity('');
    setState('');
    setContactPerson('');
    setFlowerWastePerDay(5);
    setFlowerWastePerWeek(2);
    setPoojaFrequency('Daily');
    setDescription('');
    setWebsite('');
    setError(null);
    setSuccess(null);
  };

  const handleTabChange = (newTab: 'login' | 'signup' | 'forgot') => {
    setTab(newTab);
    setError(null);
    setSuccess(null);
  };

  const validateForm = (): boolean => {
    if (tab === 'forgot') {
      if (!email.trim()) {
        setError('Email address is required.');
        return false;
      }
      return true;
    }

    if (!email.trim() || !password) {
      setError('Email and Password are required.');
      return false;
    }

    if (password.length < 6) {
      setError('Password must be at least 6 characters.');
      return false;
    }

    if (tab === 'signup') {
      if (!name.trim()) {
        setError(role === 'household' ? 'Full Name is required.' : 'Organization Name is required.');
        return false;
      }
      if (!phone.trim()) {
        setError('Contact number is required.');
        return false;
      }
      if (!address.trim()) {
        setError('Street address is required.');
        return false;
      }
      if (!city.trim()) {
        setError('City is required.');
        return false;
      }

      if (role === 'temple') {
        if (!state.trim()) {
          setError('State is required for temple registration.');
          return false;
        }
        if (!contactPerson.trim()) {
          setError('Contact person name is required.');
          return false;
        }
        if (flowerWastePerDay <= 0) {
          setError('Please provide a valid flower waste volume.');
          return false;
        }
      }

      if (role === 'household') {
        if (flowerWastePerWeek <= 0) {
          setError('Please provide a valid flower waste weight.');
          return false;
        }
      }

      if (role === 'vendor') {
        if (!description.trim()) {
          setError('Please write a brief business/recycling description.');
          return false;
        }
      }
    }

    return true;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccess(null);

    if (!validateForm()) return;

    setIsSubmitting(true);

    try {
      if (tab === 'login') {
        await logIn(email, password);
        setSuccess('Logged in successfully!');
        setTimeout(() => {
          onClose();
          clearForm();
        }, 1200);
      } else if (tab === 'signup') {
        const profilePayload: Partial<UserProfile> = {
          name: name.trim(),
          phone: phone.trim(),
          address: address.trim(),
          city: city.trim(),
        };

        if (role === 'temple') {
          profilePayload.state = state.trim();
          profilePayload.contactPerson = contactPerson.trim();
          profilePayload.flowerWastePerDay = Number(flowerWastePerDay);
        } else if (role === 'household') {
          profilePayload.flowerWastePerWeek = Number(flowerWastePerWeek);
          profilePayload.poojaFrequency = poojaFrequency;
        } else if (role === 'vendor') {
          profilePayload.businessType = businessType;
          profilePayload.description = description.trim();
          if (website.trim()) profilePayload.website = website.trim();
        }

        await signUp(email, password, role, profilePayload);
        setSuccess('Account created successfully! Welcome to EcoPuja.');
        setTimeout(() => {
          onClose();
          clearForm();
        }, 1500);
      } else if (tab === 'forgot') {
        await resetPassword(email);
        setSuccess('Password recovery email sent! Please check your inbox.');
        setEmail('');
      }
    } catch (err: any) {
      console.error(err);
      // Format standard firebase auth errors beautifully
      if (err.code === 'auth/user-not-found' || err.code === 'auth/wrong-password' || err.code === 'auth/invalid-credential') {
        setError('Invalid email or password combination.');
      } else if (err.code === 'auth/email-already-in-use') {
        setError('This email is already registered with another account.');
      } else if (err.code === 'auth/invalid-email') {
        setError('Please enter a valid email address.');
      } else if (err.message && err.message.includes('auth')) {
        setError('Authentication service error. Please try again.');
      } else {
        setError(err.message || 'An unexpected error occurred. Please try again.');
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          
          {/* Blur Modal Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.6 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-stone-900/80 backdrop-blur-sm"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ type: 'spring', damping: 25, stiffness: 350 }}
            className="relative bg-white w-full max-w-lg rounded-3xl overflow-hidden shadow-2xl z-10 border border-stone-200/80 max-h-[90vh] flex flex-col"
          >
            {/* Header */}
            <div className="px-6 py-5 border-b border-stone-100 flex items-center justify-between bg-stone-50/50 shrink-0">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-emerald-500 flex items-center justify-center text-white">
                  <Building2 className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-lg font-bold font-display text-stone-900">
                    {tab === 'login' && 'Sign In to EcoPuja'}
                    {tab === 'signup' && 'Create Free Account'}
                    {tab === 'forgot' && 'Reset Password'}
                  </h3>
                  <p className="text-[10px] text-stone-500 font-medium font-mono tracking-wider uppercase -mt-0.5">
                    Sacred Flowers Circular Economy
                  </p>
                </div>
              </div>
              <button
                id="btn-close-auth-modal"
                onClick={onClose}
                className="p-1.5 rounded-full text-stone-400 hover:text-stone-700 hover:bg-stone-100 transition-colors cursor-pointer"
                aria-label="Close"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Scrollable Form Body */}
            <div className="overflow-y-auto px-6 py-6 space-y-6 flex-1 text-left">
              
              {/* Message Banner for Success or Errors */}
              <AnimatePresence mode="popLayout">
                {error && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="p-4 bg-red-50 border border-red-200 rounded-2xl flex items-start gap-2.5 text-red-800 text-sm"
                  >
                    <AlertCircle className="w-5 h-5 text-red-500 shrink-0 mt-0.5" />
                    <span>{error}</span>
                  </motion.div>
                )}

                {success && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="p-4 bg-emerald-50 border border-emerald-200 rounded-2xl flex items-start gap-2.5 text-emerald-800 text-sm"
                  >
                    <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
                    <span>{success}</span>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Tab Selector Links */}
              {tab !== 'forgot' && (
                <div className="grid grid-cols-2 bg-stone-100 p-1 rounded-xl shrink-0">
                  <button
                    id="auth-tab-btn-login"
                    onClick={() => handleTabChange('login')}
                    className={`py-2 text-xs font-bold rounded-lg transition-all cursor-pointer ${
                      tab === 'login'
                        ? 'bg-white text-emerald-800 shadow-sm'
                        : 'text-stone-500 hover:text-stone-800'
                    }`}
                  >
                    Log In
                  </button>
                  <button
                    id="auth-tab-btn-signup"
                    onClick={() => handleTabChange('signup')}
                    className={`py-2 text-xs font-bold rounded-lg transition-all cursor-pointer ${
                      tab === 'signup'
                        ? 'bg-white text-emerald-800 shadow-sm'
                        : 'text-stone-500 hover:text-stone-800'
                    }`}
                  >
                    Sign Up / Register
                  </button>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-5">
                
                {/* ROLE SELECTION TABS FOR SIGNUP */}
                {tab === 'signup' && (
                  <div className="space-y-2">
                    <label className="text-xs font-extrabold text-stone-500 uppercase tracking-wider block font-mono">
                      Step 1: Choose Your Profile Role
                    </label>
                    <div className="grid grid-cols-3 gap-2">
                      {(['temple', 'household', 'vendor'] as const).map((r) => {
                        const isSel = role === r;
                        return (
                          <button
                            key={r}
                            type="button"
                            id={`auth-role-select-${r}`}
                            onClick={() => { setRole(r); setError(null); }}
                            className={`p-3.5 border rounded-2xl text-center transition-all cursor-pointer flex flex-col items-center justify-center gap-1.5 ${
                              isSel
                                ? 'bg-emerald-500 border-emerald-600 text-white shadow-md shadow-emerald-500/15 scale-102 font-bold'
                                : 'bg-white border-stone-200 text-stone-600 hover:border-emerald-500/50 hover:bg-stone-50/50'
                            }`}
                          >
                            <span className="text-sm capitalize font-bold font-display">{r}</span>
                            <span className="text-[9px] opacity-80 leading-tight block">
                              {r === 'temple' && 'Shrine node'}
                              {r === 'household' && 'Home comp.'}
                              {r === 'vendor' && 'Green Maker'}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* ROLE SPECIFIC FIELD MODULES */}
                {tab === 'signup' && (
                  <motion.div
                    key={`fields-${role}`}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-stone-50/50 border border-stone-200/50 p-5 rounded-2xl space-y-4 shadow-inner"
                  >
                    <div className="flex items-center gap-1.5 border-b border-stone-200/50 pb-2 mb-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping" />
                      <span className="text-[11px] font-bold uppercase font-mono text-emerald-800 tracking-wider">
                        Step 2: Profile Registration Details ({role})
                      </span>
                    </div>

                    {/* Shared: Name input */}
                    <div className="space-y-1">
                      <label htmlFor="reg-name" className="text-xs font-bold text-stone-700">
                        {role === 'temple' && 'Temple / Institution Name'}
                        {role === 'household' && 'Your Full Name'}
                        {role === 'vendor' && 'Company / Brand Name'}
                      </label>
                      <div className="relative">
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-stone-400">
                          {role === 'household' ? <User className="w-4 h-4" /> : <Building2 className="w-4 h-4" />}
                        </div>
                        <input
                          type="text"
                          id="reg-name"
                          placeholder={role === 'household' ? 'Ashmitha Karumuri' : 'Iscon Temple Hub'}
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          className="w-full pl-9 pr-3 py-2.5 bg-white border border-stone-200 rounded-xl text-stone-900 focus:outline-none focus:border-emerald-500 text-xs transition-all"
                          required
                        />
                      </div>
                    </div>

                    {/* Contact Number */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-1">
                        <label htmlFor="reg-phone" className="text-xs font-bold text-stone-700">Phone Number</label>
                        <div className="relative">
                          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-stone-400">
                            <Phone className="w-4 h-4" />
                          </div>
                          <input
                            type="tel"
                            id="reg-phone"
                            placeholder="+91 98765 43210"
                            value={phone}
                            onChange={(e) => setPhone(e.target.value)}
                            className="w-full pl-9 pr-3 py-2.5 bg-white border border-stone-200 rounded-xl text-stone-900 focus:outline-none focus:border-emerald-500 text-xs transition-all"
                            required
                          />
                        </div>
                      </div>

                      {/* City */}
                      <div className="space-y-1">
                        <label htmlFor="reg-city" className="text-xs font-bold text-stone-700">City</label>
                        <div className="relative">
                          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-stone-400">
                            <MapPin className="w-4 h-4" />
                          </div>
                          <input
                            type="text"
                            id="reg-city"
                            placeholder="Varanasi"
                            value={city}
                            onChange={(e) => setCity(e.target.value)}
                            className="w-full pl-9 pr-3 py-2.5 bg-white border border-stone-200 rounded-xl text-stone-900 focus:outline-none focus:border-emerald-500 text-xs transition-all"
                            required
                          />
                        </div>
                      </div>
                    </div>

                    {/* Address block */}
                    <div className="space-y-1">
                      <label htmlFor="reg-address" className="text-xs font-bold text-stone-700">Street Address</label>
                      <textarea
                        id="reg-address"
                        rows={2}
                        placeholder="Plot No 4, Ganges Riverbank Gate"
                        value={address}
                        onChange={(e) => setAddress(e.target.value)}
                        className="w-full px-3.5 py-2 bg-white border border-stone-200 rounded-xl text-stone-900 focus:outline-none focus:border-emerald-500 text-xs transition-all resize-none"
                        required
                      />
                    </div>

                    {/* TEMPLE SPECIFIC FIELDS */}
                    {role === 'temple' && (
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="space-y-1">
                          <label htmlFor="reg-state" className="text-xs font-bold text-stone-700">State</label>
                          <input
                            type="text"
                            id="reg-state"
                            placeholder="Uttar Pradesh"
                            value={state}
                            onChange={(e) => setState(e.target.value)}
                            className="w-full px-3 py-2.5 bg-white border border-stone-200 rounded-xl text-stone-900 focus:outline-none focus:border-emerald-500 text-xs transition-all"
                            required
                          />
                        </div>
                        <div className="space-y-1">
                          <label htmlFor="reg-contact" className="text-xs font-bold text-stone-700">Contact Person</label>
                          <input
                            type="text"
                            id="reg-contact"
                            placeholder="Acharya Sharma"
                            value={contactPerson}
                            onChange={(e) => setContactPerson(e.target.value)}
                            className="w-full px-3 py-2.5 bg-white border border-stone-200 rounded-xl text-stone-900 focus:outline-none focus:border-emerald-500 text-xs transition-all"
                            required
                          />
                        </div>
                        <div className="sm:col-span-2 space-y-1">
                          <div className="flex justify-between items-center">
                            <label htmlFor="reg-waste-day" className="text-xs font-bold text-stone-700">Avg. Flower Waste Per Day</label>
                            <span className="text-[10px] font-bold text-emerald-800 bg-emerald-100/60 px-2.5 py-0.5 rounded-full font-mono">{flowerWastePerDay} kg/day</span>
                          </div>
                          <input
                            type="range"
                            id="reg-waste-day"
                            min="1"
                            max="500"
                            value={flowerWastePerDay}
                            onChange={(e) => setFlowerWastePerDay(Number(e.target.value))}
                            className="w-full accent-emerald-600 h-1.5 bg-stone-200 rounded-lg appearance-none cursor-pointer"
                          />
                        </div>
                      </div>
                    )}

                    {/* HOUSEHOLD SPECIFIC FIELDS */}
                    {role === 'household' && (
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="space-y-1">
                          <label htmlFor="reg-frequency" className="text-xs font-bold text-stone-700">Pooja Frequency</label>
                          <select
                            id="reg-frequency"
                            value={poojaFrequency}
                            onChange={(e) => setPoojaFrequency(e.target.value as any)}
                            className="w-full px-3 py-2.5 bg-white border border-stone-200 rounded-xl text-stone-950 focus:outline-none focus:border-emerald-500 text-xs font-medium cursor-pointer"
                          >
                            <option value="Daily">Daily</option>
                            <option value="Weekly">Weekly</option>
                            <option value="Occasional">Occasional</option>
                          </select>
                        </div>
                        <div className="space-y-1">
                          <div className="flex justify-between items-center">
                            <label htmlFor="reg-waste-week" className="text-xs font-bold text-stone-700">Flower Waste Per Week</label>
                            <span className="text-[10px] font-bold text-emerald-800 bg-emerald-100/60 px-2.5 py-0.5 rounded-full font-mono">{flowerWastePerWeek} kg/week</span>
                          </div>
                          <div className="pt-2">
                            <input
                              type="range"
                              id="reg-waste-week"
                              min="0.5"
                              max="50"
                              step="0.5"
                              value={flowerWastePerWeek}
                              onChange={(e) => setFlowerWastePerWeek(Number(e.target.value))}
                              className="w-full accent-emerald-600 h-1.5 bg-stone-200 rounded-lg appearance-none cursor-pointer"
                            />
                          </div>
                        </div>
                      </div>
                    )}

                    {/* VENDOR SPECIFIC FIELDS */}
                    {role === 'vendor' && (
                      <div className="space-y-4">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          <div className="space-y-1">
                            <label htmlFor="reg-biz" className="text-xs font-bold text-stone-700">Recycled Product Focus</label>
                            <select
                              id="reg-biz"
                              value={businessType}
                              onChange={(e) => setBusinessType(e.target.value as any)}
                              className="w-full px-3 py-2.5 bg-white border border-stone-200 rounded-xl text-stone-950 focus:outline-none focus:border-emerald-500 text-xs font-medium cursor-pointer"
                            >
                              <option value="Agarbathi Maker">Agarbathi Maker</option>
                              <option value="Perfume Maker">Perfume Maker</option>
                              <option value="Compost Maker">Compost Maker</option>
                              <option value="Natural Dye Producer">Natural Dye Producer</option>
                              <option value="Candle Maker">Candle Maker</option>
                            </select>
                          </div>
                          <div className="space-y-1">
                            <label htmlFor="reg-web" className="text-xs font-bold text-stone-700">Website / Link (Optional)</label>
                            <input
                              type="url"
                              id="reg-web"
                              placeholder="https://example.com"
                              value={website}
                              onChange={(e) => setWebsite(e.target.value)}
                              className="w-full px-3 py-2.5 bg-white border border-stone-200 rounded-xl text-stone-900 focus:outline-none focus:border-emerald-500 text-xs transition-all"
                            />
                          </div>
                        </div>
                        <div className="space-y-1">
                          <label htmlFor="reg-desc" className="text-xs font-bold text-stone-700">Business / Eco Mission Description</label>
                          <textarea
                            id="reg-desc"
                            rows={2}
                            placeholder="Briefly describe how you recycle dried sacred flora into premium consumer goods..."
                            value={description}
                            onChange={(e) => setDescription(e.target.value)}
                            className="w-full px-3.5 py-2.5 bg-white border border-stone-200 rounded-xl text-stone-900 focus:outline-none focus:border-emerald-500 text-xs transition-all resize-none"
                            required
                          />
                        </div>
                      </div>
                    )}
                  </motion.div>
                )}

                {/* STEP 3: CREDENTIALS (EMAIL, PASSWORD) */}
                <div className="space-y-4">
                  {tab === 'signup' && (
                    <div className="text-[11px] font-bold uppercase font-mono text-emerald-800 tracking-wider flex items-center gap-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                      <span>Step 3: Portal Sign-In Credentials</span>
                    </div>
                  )}

                  {/* Email */}
                  <div className="space-y-1">
                    <label htmlFor="auth-email" className="text-xs font-bold text-stone-700">Email Address</label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-stone-400">
                        <Mail className="w-4 h-4" />
                      </div>
                      <input
                        type="email"
                        id="auth-email"
                        placeholder="ashmitha@ecopuja.org"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full pl-9 pr-3 py-2.5 bg-white border border-stone-200 rounded-xl text-stone-950 focus:outline-none focus:border-emerald-500 text-sm transition-all"
                        required
                      />
                    </div>
                  </div>

                  {/* Password (if not Forgot password state) */}
                  {tab !== 'forgot' && (
                    <div className="space-y-1">
                      <div className="flex items-center justify-between">
                        <label htmlFor="auth-password" className="text-xs font-bold text-stone-700">Password</label>
                        {tab === 'login' && (
                          <button
                            type="button"
                            id="btn-trigger-forgot-password"
                            onClick={() => handleTabChange('forgot')}
                            className="text-xs font-bold text-emerald-600 hover:text-emerald-700 hover:underline cursor-pointer focus:outline-none"
                          >
                            Forgot Password?
                          </button>
                        )}
                      </div>
                      <div className="relative">
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-stone-400">
                          <Lock className="w-4 h-4" />
                        </div>
                        <input
                          type={showPassword ? "text" : "password"}
                          id="auth-password"
                          placeholder="••••••••"
                          value={password}
                          onChange={(e) => setPassword(e.target.value)}
                          className="w-full pl-9 pr-9 py-2.5 bg-white border border-stone-200 rounded-xl text-stone-950 focus:outline-none focus:border-emerald-500 text-sm transition-all"
                          required
                        />
                        <button
                          type="button"
                          id="btn-toggle-view-password"
                          onClick={() => setShowPassword(!showPassword)}
                          className="absolute inset-y-0 right-0 pr-3 flex items-center text-stone-400 hover:text-stone-700 focus:outline-none cursor-pointer"
                        >
                          {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                        </button>
                      </div>
                    </div>
                  )}
                </div>

                {/* Submitting button */}
                <button
                  type="submit"
                  id="auth-submit-btn"
                  disabled={isSubmitting}
                  className="w-full py-3.5 bg-emerald-600 hover:bg-emerald-700 active:bg-emerald-800 text-white font-bold rounded-2xl text-xs sm:text-sm tracking-wide transition-colors flex items-center justify-center gap-2 cursor-pointer shadow-md shadow-emerald-700/10 disabled:opacity-50 disabled:cursor-not-allowed mt-2"
                >
                  {isSubmitting ? (
                    <span className="flex items-center gap-2">
                      <span className="w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin" />
                      <span>Please wait...</span>
                    </span>
                  ) : (
                    <>
                      {tab === 'login' && 'Sign In to Dashboard'}
                      {tab === 'signup' && 'Complete Registration Account'}
                      {tab === 'forgot' && 'Send Password Recovery Email'}
                    </>
                  )}
                </button>

                {/* Forgot back link */}
                {tab === 'forgot' && (
                  <div className="text-center">
                    <button
                      type="button"
                      id="btn-return-login-from-forgot"
                      onClick={() => handleTabChange('login')}
                      className="text-xs font-bold text-emerald-600 hover:text-emerald-700 flex items-center justify-center gap-1.5 mx-auto cursor-pointer focus:outline-none"
                    >
                      <KeyRound className="w-3.5 h-3.5" />
                      <span>Return to Log In Screen</span>
                    </button>
                  </div>
                )}
              </form>
            </div>

            {/* Footer notice */}
            <div className="px-6 py-4 bg-stone-50 border-t border-stone-100 text-center text-[10px] text-stone-500 font-medium shrink-0">
              {tab === 'signup' ? (
                <div>
                  Already have an account?{' '}
                  <button
                    type="button"
                    onClick={() => handleTabChange('login')}
                    className="text-emerald-600 hover:text-emerald-700 font-bold underline cursor-pointer"
                  >
                    Log In
                  </button>
                </div>
              ) : tab === 'login' ? (
                <div>
                  New to EcoPuja?{' '}
                  <button
                    type="button"
                    onClick={() => handleTabChange('signup')}
                    className="text-emerald-600 hover:text-emerald-700 font-bold underline cursor-pointer"
                  >
                    Register Here
                  </button>
                </div>
              ) : (
                <div className="flex items-center justify-center gap-1 text-[10px]">
                  <HelpCircle className="w-3.5 h-3.5 text-stone-400" />
                  <span>Password resets are sent from standard Google systems.</span>
                </div>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

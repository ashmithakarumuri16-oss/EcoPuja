import { useState, useEffect, FormEvent } from 'react';
import { useAuth } from '../context/AuthContext';
import { 
  X, User, Mail, Phone, MapPin, Building2, Calendar, ClipboardList, 
  Sparkles, ShieldCheck, HeartPulse, Recycle, Globe, Save, Edit2, Info
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { UserProfile } from '../types';

interface ProfileModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function ProfileModal({ isOpen, onClose }: ProfileModalProps) {
  const { profile, updateUserProfile, logOut } = useAuth();
  const [isEditing, setIsEditing] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [err, setErr] = useState<string | null>(null);
  const [ok, setOk] = useState<string | null>(null);

  // Profile fields state
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [city, setCity] = useState('');
  const [state, setState] = useState('');
  const [contactPerson, setContactPerson] = useState('');
  const [flowerWastePerDay, setFlowerWastePerDay] = useState<number>(5);
  const [flowerWastePerWeek, setFlowerWastePerWeek] = useState<number>(2);
  const [poojaFrequency, setPoojaFrequency] = useState<'Daily' | 'Weekly' | 'Occasional'>('Daily');
  const [businessType, setBusinessType] = useState<'Agarbathi Maker' | 'Perfume Maker' | 'Compost Maker' | 'Natural Dye Producer' | 'Candle Maker'>('Agarbathi Maker');
  const [description, setDescription] = useState('');
  const [website, setWebsite] = useState('');

  // Sync state with profile loaded from Firebase Auth/Firestore
  useEffect(() => {
    if (profile) {
      setName(profile.name || '');
      setPhone(profile.phone || '');
      setAddress(profile.address || '');
      setCity(profile.city || '');
      setState(profile.state || '');
      setContactPerson(profile.contactPerson || '');
      setFlowerWastePerDay(profile.flowerWastePerDay ?? 5);
      setFlowerWastePerWeek(profile.flowerWastePerWeek ?? 2);
      setPoojaFrequency(profile.poojaFrequency || 'Daily');
      setBusinessType(profile.businessType || 'Agarbathi Maker');
      setDescription(profile.description || '');
      setWebsite(profile.website || '');
    }
  }, [profile, isOpen]);

  if (!profile) return null;

  const handleSave = async (e: FormEvent) => {
    e.preventDefault();
    setErr(null);
    setOk(null);

    if (!name.trim()) {
      setErr('Profile name cannot be blank.');
      return;
    }
    if (!phone.trim()) {
      setErr('Contact phone number cannot be blank.');
      return;
    }
    if (!address.trim() || !city.trim()) {
      setErr('Street address and city are required.');
      return;
    }

    setIsSaving(true);
    try {
      const patch: Partial<UserProfile> = {
        name: name.trim(),
        phone: phone.trim(),
        address: address.trim(),
        city: city.trim(),
      };

      if (profile.role === 'temple') {
        patch.state = state.trim();
        patch.contactPerson = contactPerson.trim();
        patch.flowerWastePerDay = Number(flowerWastePerDay);
      } else if (profile.role === 'household') {
        patch.flowerWastePerWeek = Number(flowerWastePerWeek);
        patch.poojaFrequency = poojaFrequency;
      } else if (profile.role === 'vendor') {
        patch.businessType = businessType;
        patch.description = description.trim();
        patch.website = website.trim();
      }

      await updateUserProfile(patch);
      setOk('Your profile details have been synced successfully!');
      setIsEditing(false);
      setTimeout(() => setOk(null), 3000);
    } catch (error: any) {
      console.error(error);
      setErr(error.message || 'Profile save failed. Please check rules.');
    } finally {
      setIsSaving(false);
    }
  };

  const handleSignOut = async () => {
    try {
      await logOut();
      onClose();
    } catch (error) {
      console.error(error);
    }
  };

  // Dynamic Impact metrics calculations
  const calculateMetrics = () => {
    if (profile.role === 'temple') {
      const daily = flowerWastePerDay;
      const monthly = daily * 30;
      const riversSaved = Math.round(monthly * 10.5); // Arbitrary clean river metric (gallons of water decay avoided)
      return {
        unit: 'kg/day',
        primaryVal: daily,
        label: 'Daily Flowers Discharged',
        secondaryVal: `${monthly} kg`,
        secondaryLabel: 'Monthly Flow Diverted',
        impactScore: `${riversSaved}k Gallons`,
        impactLabel: 'River Decay Avoided/mo'
      };
    } else if (profile.role === 'household') {
      const weekly = flowerWastePerWeek;
      const yearly = Math.round(weekly * 52);
      const compostGained = Math.round(yearly * 0.4); // 40% compost yield from wet organic waste
      return {
        unit: 'kg/week',
        primaryVal: weekly,
        label: 'Weekly Sacred Offering',
        secondaryVal: `${yearly} kg`,
        secondaryLabel: 'Annual Recycled Mass',
        impactScore: `${compostGained} kg`,
        impactLabel: 'Organic Humus Yield/yr'
      };
    } else {
      // Vendor
      return {
        unit: 'Type',
        primaryVal: businessType.split(' ')[0],
        label: 'Product Focus Focus',
        secondaryVal: 'Certified Hub',
        secondaryLabel: 'Licensing Status',
        impactScore: '95%',
        impactLabel: 'Circular Recovery Level'
      };
    }
  };

  const metrics = calculateMetrics();

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.6 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-stone-900/80 backdrop-blur-sm"
          />

          {/* Modal Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="relative bg-white w-full max-w-2xl rounded-3xl overflow-hidden shadow-2xl z-10 border border-stone-200 max-h-[90vh] flex flex-col"
          >
            {/* Header */}
            <div className="px-6 py-5 border-b border-stone-100 flex items-center justify-between bg-stone-50/50 shrink-0">
              <div className="flex items-center gap-2.5">
                <div className="w-10 h-10 rounded-full bg-emerald-100 text-emerald-800 flex items-center justify-center">
                  <User className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-xl font-bold font-display text-stone-900">
                    EcoPuja Member Profile
                  </h3>
                  <div className="flex items-center gap-2 mt-0.5">
                    <span className="text-[10px] font-bold text-stone-500 font-mono tracking-wider uppercase">
                      ID: {profile.uid.substring(0, 8)}...
                    </span>
                    <span className="w-1 h-1 rounded-full bg-stone-300" />
                    <span className="text-[10px] font-extrabold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full uppercase font-mono tracking-wider">
                      {profile.role} account
                    </span>
                  </div>
                </div>
              </div>
              <button
                id="btn-close-profile-modal"
                onClick={onClose}
                className="p-1.5 rounded-full text-stone-400 hover:text-stone-700 hover:bg-stone-100 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Profile Inner */}
            <div className="overflow-y-auto px-6 py-6 space-y-6 flex-1 text-left">
              
              {/* Notifications */}
              {(err || ok) && (
                <div className="space-y-2">
                  {err && (
                    <div className="p-3 bg-red-50 border border-red-200 rounded-xl text-red-800 text-xs flex items-center gap-2">
                      <Info className="w-4 h-4 text-red-500 shrink-0" />
                      <span>{err}</span>
                    </div>
                  )}
                  {ok && (
                    <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-xl text-emerald-800 text-xs flex items-center gap-2">
                      <ShieldCheck className="w-4 h-4 text-emerald-500 shrink-0" />
                      <span>{ok}</span>
                    </div>
                  )}
                </div>
              )}

              {/* DYNAMIC CIRCULAR IMPACT GRAPHIC PANEL */}
              <div className="bg-gradient-to-br from-emerald-800 to-teal-900 text-white p-6 rounded-3xl relative overflow-hidden shadow-lg shadow-emerald-950/10">
                <div className="absolute right-0 bottom-0 w-32 h-32 bg-white/5 rounded-full filter blur-2xl pointer-events-none" />
                <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
                  
                  {/* Left Column: Metrics titles */}
                  <div className="space-y-1.5">
                    <span className="text-emerald-300 text-[10px] uppercase font-bold tracking-widest font-mono flex items-center gap-1">
                      <Recycle className="w-3.5 h-3.5" /> Environmental Dividends
                    </span>
                    <h4 className="text-xl font-extrabold font-display leading-tight">{profile.name}</h4>
                    <p className="text-xs text-emerald-100 leading-relaxed max-w-sm">
                      Diverting organic waste chemicals safely into therapeutic incense, bio-humus extracts, and vegan dye blocks.
                    </p>
                  </div>

                  {/* Right Column: Numeric data grid cards */}
                  <div className="grid grid-cols-3 gap-6 border-l border-emerald-700/60 pl-0 md:pl-6">
                    <div className="text-center">
                      <div className="text-2xl font-black font-display text-teal-200 leading-none">{metrics.primaryVal}</div>
                      <div className="text-[9px] text-emerald-100 font-bold uppercase mt-1 tracking-wider leading-none">{metrics.unit}</div>
                      <div className="text-[8px] text-emerald-300 font-medium font-mono mt-2 uppercase">{metrics.label}</div>
                    </div>
                    
                    <div className="text-center border-l border-emerald-700/60 pl-4">
                      <div className="text-xl font-black font-display text-emerald-200 leading-none">{metrics.secondaryVal}</div>
                      <div className="text-[9px] text-emerald-100 font-bold uppercase mt-1 tracking-wider leading-none">Mass</div>
                      <div className="text-[8px] text-emerald-300 font-medium font-mono mt-2 uppercase">{metrics.secondaryLabel}</div>
                    </div>

                    <div className="text-center border-l border-emerald-700/60 pl-4">
                      <div className="text-xl font-black font-display text-amber-200 leading-none">{metrics.impactScore}</div>
                      <div className="text-[9px] text-emerald-100 font-bold uppercase mt-1 tracking-wider leading-none">Yield</div>
                      <div className="text-[8px] text-emerald-300 font-medium font-mono mt-2 uppercase">{metrics.impactLabel}</div>
                    </div>
                  </div>

                </div>
              </div>

              {/* FORM DATA SECTION */}
              <form onSubmit={handleSave} className="space-y-6">
                <div className="flex items-center justify-between border-b border-stone-100 pb-3">
                  <div className="flex items-center gap-1.5 text-stone-800">
                    <ClipboardList className="w-4 h-4 text-emerald-600" />
                    <span className="text-sm font-bold font-display">Account Information</span>
                  </div>
                  {!isEditing ? (
                    <button
                      type="button"
                      id="btn-edit-profile-fields"
                      onClick={() => setIsEditing(true)}
                      className="px-3.5 py-1.5 border border-stone-200 text-stone-600 hover:text-emerald-700 hover:border-emerald-500 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center gap-1"
                    >
                      <Edit2 className="w-3.5 h-3.5" />
                      <span>Edit Details</span>
                    </button>
                  ) : (
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        id="btn-cancel-edit-profile"
                        onClick={() => setIsEditing(false)}
                        className="px-3.5 py-1.5 border border-stone-200 text-stone-500 hover:text-stone-800 rounded-xl text-xs font-bold cursor-pointer"
                      >
                        Cancel
                      </button>
                      <button
                        type="submit"
                        id="btn-save-profile"
                        disabled={isSaving}
                        className="px-4 py-1.5 bg-emerald-600 text-white hover:bg-emerald-700 rounded-xl text-xs font-bold hover:shadow-sm cursor-pointer flex items-center gap-1 disabled:opacity-50"
                      >
                        <Save className="w-3.5 h-3.5" />
                        <span>{isSaving ? 'Saving...' : 'Save'}</span>
                      </button>
                    </div>
                  )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  {/* Email (Always Disabled) */}
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-stone-500">Email Address (Auth ID)</label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-stone-400">
                        <Mail className="w-4 h-4" />
                      </div>
                      <input
                        type="email"
                        value={profile.email}
                        className="w-full pl-10 pr-3 py-3 bg-stone-100 border border-stone-200 text-stone-500 rounded-xl text-xs focus:outline-none cursor-not-allowed select-none"
                        disabled
                      />
                    </div>
                  </div>

                  {/* Name value */}
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-stone-700">Account / Entity Name</label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-stone-400">
                        <User className="w-4 h-4" />
                      </div>
                      <input
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className={`w-full pl-10 pr-3 py-3 border rounded-xl text-xs focus:outline-none transition-all ${
                          isEditing 
                            ? 'bg-white border-emerald-500 focus:shadow-sm text-stone-950' 
                            : 'bg-stone-50 text-stone-600 border-stone-200 cursor-not-allowed'
                        }`}
                        disabled={!isEditing}
                        required
                      />
                    </div>
                  </div>

                  {/* Phone value */}
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-stone-700">Contact Number</label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-stone-400">
                        <Phone className="w-4 h-4" />
                      </div>
                      <input
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className={`w-full pl-10 pr-3 py-3 border rounded-xl text-xs focus:outline-none transition-all ${
                          isEditing 
                            ? 'bg-white border-emerald-500 focus:shadow-sm text-stone-950' 
                            : 'bg-stone-50 text-stone-600 border-stone-200 cursor-not-allowed'
                        }`}
                        disabled={!isEditing}
                        required
                      />
                    </div>
                  </div>

                  {/* City value */}
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-stone-700">City</label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-stone-400">
                        <MapPin className="w-4 h-4" />
                      </div>
                      <input
                        type="text"
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                        className={`w-full pl-10 pr-3 py-3 border rounded-xl text-xs focus:outline-none transition-all ${
                          isEditing 
                            ? 'bg-white border-emerald-500 focus:shadow-sm text-stone-950' 
                            : 'bg-stone-50 text-stone-600 border-stone-200 cursor-not-allowed'
                        }`}
                        disabled={!isEditing}
                        required
                      />
                    </div>
                  </div>

                  {/* Street Address */}
                  <div className="sm:col-span-2 space-y-1">
                    <label className="text-xs font-bold text-stone-700">Street Address</label>
                    <textarea
                      rows={2}
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      className={`w-full px-3.5 py-3 border rounded-xl text-xs focus:outline-none resize-none transition-all ${
                        isEditing 
                          ? 'bg-white border-emerald-500 focus:shadow-sm text-stone-950' 
                          : 'bg-stone-50 text-stone-600 border-stone-200 cursor-not-allowed'
                      }`}
                      disabled={!isEditing}
                      required
                    />
                  </div>

                  {/* TEMPLE ROLE FIELDS */}
                  {profile.role === 'temple' && (
                    <>
                      <div className="space-y-1">
                        <label className="text-xs font-bold text-stone-700">State</label>
                        <input
                          type="text"
                          value={state}
                          onChange={(e) => setState(e.target.value)}
                          className={`w-full px-3.5 py-3 border rounded-xl text-xs focus:outline-none transition-all ${
                            isEditing 
                              ? 'bg-white border-emerald-500 focus:shadow-sm text-stone-950' 
                              : 'bg-stone-50 text-stone-600 border-stone-200 cursor-not-allowed'
                          }`}
                          disabled={!isEditing}
                          required
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="text-xs font-bold text-stone-700">Contact Person Name</label>
                        <input
                          type="text"
                          value={contactPerson}
                          onChange={(e) => setContactPerson(e.target.value)}
                          className={`w-full px-3.5 py-3 border rounded-xl text-xs focus:outline-none transition-all ${
                            isEditing 
                              ? 'bg-white border-emerald-500 focus:shadow-sm text-stone-950' 
                              : 'bg-stone-50 text-stone-600 border-stone-200 cursor-not-allowed'
                          }`}
                          disabled={!isEditing}
                          required
                        />
                      </div>
                      <div className="sm:col-span-2 space-y-2">
                        <div className="flex justify-between items-center text-xs">
                          <label className="font-bold text-stone-700">Average Discarded Floral Mass Per Day</label>
                          <span className="font-bold text-emerald-800 bg-emerald-100 px-2.5 py-0.5 rounded-full font-mono">{flowerWastePerDay} kg/day</span>
                        </div>
                        {isEditing ? (
                          <input
                            type="range"
                            min="1"
                            max="500"
                            value={flowerWastePerDay}
                            onChange={(e) => setFlowerWastePerDay(Number(e.target.value))}
                            className="w-full accent-emerald-600 h-1.5 bg-stone-200 rounded-lg cursor-pointer"
                          />
                        ) : (
                          <div className="h-1.5 w-full bg-stone-100 rounded-full overflow-hidden">
                            <div className="bg-emerald-600 h-full rounded-full transition-all" style={{ width: `${Math.min(100, (flowerWastePerDay / 500) * 100)}%` }} />
                          </div>
                        )}
                      </div>
                    </>
                  )}

                  {/* HOUSEHOLD ROLE FIELDS */}
                  {profile.role === 'household' && (
                    <>
                      <div className="space-y-1">
                        <label className="text-xs font-bold text-stone-700">Pooja Frequency</label>
                        {isEditing ? (
                          <select
                            value={poojaFrequency}
                            onChange={(e) => setPoojaFrequency(e.target.value as any)}
                            className="w-full px-3.5 py-3 bg-white border border-emerald-500 rounded-xl text-stone-950 focus:outline-none text-xs font-medium cursor-pointer"
                          >
                            <option value="Daily">Daily</option>
                            <option value="Weekly">Weekly</option>
                            <option value="Occasional">Occasional</option>
                          </select>
                        ) : (
                          <input
                            type="text"
                            value={poojaFrequency}
                            className="w-full px-3.5 py-3 bg-stone-50 border border-stone-200 text-stone-600 rounded-xl text-xs cursor-not-allowed"
                            disabled
                          />
                        )}
                      </div>
                      <div className="space-y-2 flex flex-col justify-end pb-1">
                        <div className="flex justify-between items-center text-xs">
                          <label className="font-bold text-stone-700">Weekly Flower Collection Amount</label>
                          <span className="font-bold text-emerald-800 bg-emerald-100 px-2.5 py-0.5 rounded-full font-mono">{flowerWastePerWeek} kg/week</span>
                        </div>
                        {isEditing ? (
                          <input
                            type="range"
                            min="0.5"
                            max="50"
                            step="0.5"
                            value={flowerWastePerWeek}
                            onChange={(e) => setFlowerWastePerWeek(Number(e.target.value))}
                            className="w-full accent-emerald-600 h-1.5 bg-stone-200 rounded-lg cursor-pointer mt-2"
                          />
                        ) : (
                          <div className="h-1.5 w-full bg-stone-100 rounded-full overflow-hidden mt-2">
                            <div className="bg-emerald-600 h-full rounded-full transition-all" style={{ width: `${Math.min(100, (flowerWastePerWeek / 50) * 100)}%` }} />
                          </div>
                        )}
                      </div>
                    </>
                  )}

                  {/* VENDOR ROLE FIELDS */}
                  {profile.role === 'vendor' && (
                    <>
                      <div className="space-y-1">
                        <label className="text-xs font-bold text-stone-700">Recycled Product Focus</label>
                        {isEditing ? (
                          <select
                            value={businessType}
                            onChange={(e) => setBusinessType(e.target.value as any)}
                            className="w-full px-3.5 py-3 bg-white border border-emerald-500 rounded-xl text-stone-950 focus:outline-none text-xs font-medium cursor-pointer"
                          >
                            <option value="Agarbathi Maker">Agarbathi Maker</option>
                            <option value="Perfume Maker">Perfume Maker</option>
                            <option value="Compost Maker">Compost Maker</option>
                            <option value="Natural Dye Producer">Natural Dye Producer</option>
                            <option value="Candle Maker">Candle Maker</option>
                          </select>
                        ) : (
                          <input
                            type="text"
                            value={businessType}
                            className="w-full px-3.5 py-3 bg-stone-50 border border-stone-200 text-stone-600 rounded-xl text-xs cursor-not-allowed"
                            disabled
                          />
                        )}
                      </div>
                      <div className="space-y-1">
                        <label className="text-xs font-bold text-stone-700">Corporate Website Hub</label>
                        <div className="relative">
                          <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-stone-400">
                            <Globe className="w-4 h-4" />
                          </div>
                          <input
                            type="url"
                            value={website}
                            onChange={(e) => setWebsite(e.target.value)}
                            className={`w-full pl-10 pr-3 py-3 border rounded-xl text-xs focus:outline-none transition-all ${
                              isEditing 
                                ? 'bg-white border-emerald-500 focus:shadow-sm text-stone-950' 
                                : 'bg-stone-50 text-stone-600 border-stone-200 cursor-not-allowed'
                            }`}
                            disabled={!isEditing}
                            placeholder="https://example.com"
                          />
                        </div>
                      </div>
                      <div className="sm:col-span-2 space-y-1">
                        <label className="text-xs font-bold text-stone-700">Eco-Recycling Operations Summary</label>
                        <textarea
                          rows={3}
                          value={description}
                          onChange={(e) => setDescription(e.target.value)}
                          className={`w-full px-3.5 py-3 border rounded-xl text-xs focus:outline-none resize-none transition-all ${
                            isEditing 
                              ? 'bg-white border-emerald-500 focus:shadow-sm text-stone-950' 
                              : 'bg-stone-50 text-stone-600 border-stone-200 cursor-not-allowed'
                          }`}
                          disabled={!isEditing}
                          required
                          placeholder="Tell consumers and temples what products you manufacture out of floral upcycling..."
                        />
                      </div>
                    </>
                  )}
                </div>
              </form>

            </div>

            {/* Sticky Actions Footer */}
            <div className="px-6 py-4 bg-stone-100 border-t border-stone-200/60 flex items-center justify-between shrink-0">
              <button
                type="button"
                id="btn-signout"
                onClick={handleSignOut}
                className="px-4 py-2.5 bg-stone-900 border border-stone-900 hover:bg-stone-800 text-white font-bold rounded-2xl text-xs transition-colors cursor-pointer"
              >
                Log Out of Account
              </button>
              
              <button
                type="button"
                id="btn-close-profile-panel"
                onClick={onClose}
                className="px-5 py-2.5 bg-white border border-stone-200 text-stone-700 hover:text-stone-900 hover:bg-stone-200/50 hover:border-stone-300 font-bold rounded-2xl text-xs transition-colors cursor-pointer"
              >
                Close Panel
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

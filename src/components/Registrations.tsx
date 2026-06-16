import { useState, FormEvent } from 'react';
import { Temple, Household } from '../types';
import { Landmark, Home, MapPin, Phone, Mail, User, ShieldCheck, HeartPulse, Recycle, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useAuth } from '../context/AuthContext';

interface RegistrationsProps {
  onAddTemple: (temple: Temple) => void;
  onAddHousehold: (household: Household) => void;
  isLoading?: boolean;
}

export default function Registrations({ onAddTemple, onAddHousehold, isLoading = false }: RegistrationsProps) {
  const { user, profile } = useAuth();

  // Temple Form States
  const [templeForm, setTempleForm] = useState({
    name: '',
    address: '',
    city: '',
    state: '',
    contactPerson: '',
    phone: '',
    email: '',
    flowerWastePerDay: '',
  });

  const [templeSuccess, setTempleSuccess] = useState(false);

  // Household Form States
  const [householdForm, setHouseholdForm] = useState({
    fullName: '',
    address: '',
    city: '',
    phone: '',
    email: '',
    poojaFrequency: 'Daily' as 'Daily' | 'Weekly' | 'Occasional',
    flowerWastePerWeek: '',
  });

  const [householdSuccess, setHouseholdSuccess] = useState(false);

  // Handlers
  const handleTempleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!templeForm.name || !templeForm.phone || !templeForm.email) {
      alert('Please fill out the required fields.');
      return;
    }

    const newTemple: Temple = {
      id: `temple-${Date.now()}`,
      name: templeForm.name,
      address: templeForm.address,
      city: templeForm.city,
      state: templeForm.state,
      contactPerson: templeForm.contactPerson,
      phone: templeForm.phone,
      email: templeForm.email,
      flowerWastePerDay: parseFloat(templeForm.flowerWastePerDay) || 0,
      createdAt: new Date().toISOString(),
    };

    onAddTemple(newTemple);
    setTempleSuccess(true);
    
    // Clear form
    setTempleForm({
      name: '',
      address: '',
      city: '',
      state: '',
      contactPerson: '',
      phone: '',
      email: '',
      flowerWastePerDay: '',
    });
  };

  const handleHouseholdSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!householdForm.fullName || !householdForm.phone || !householdForm.email) {
      alert('Please fill out the required fields.');
      return;
    }

    const newHousehold: Household = {
      id: `household-${Date.now()}`,
      fullName: householdForm.fullName,
      address: householdForm.address,
      city: householdForm.city,
      phone: householdForm.phone,
      email: householdForm.email,
      poojaFrequency: householdForm.poojaFrequency,
      flowerWastePerWeek: parseFloat(householdForm.flowerWastePerWeek) || 0,
      createdAt: new Date().toISOString(),
    };

    onAddHousehold(newHousehold);
    setHouseholdSuccess(true);

    // Clear form
    setHouseholdForm({
      fullName: '',
      address: '',
      city: '',
      phone: '',
      email: '',
      poojaFrequency: 'Daily',
      flowerWastePerWeek: '',
    });
  };

  return (
    <div id="registrations-block" className="relative">
      
      {/* ----------------- Register Temple Section ----------------- */}
      <section id="register-temple" className="py-24 bg-white border-b border-stone-200/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Visual description text panel */}
            <div className="lg:col-span-5 text-left text-stone-850">
              <span className="text-emerald-700 text-xs font-bold uppercase tracking-widest bg-emerald-100 px-3 py-1 rounded-full inline-block mb-4">
                Temple Alliance Program
              </span>
              <h2 className="text-2xl sm:text-4xl font-extrabold font-display tracking-tight text-stone-900 mb-6">
                Register Your Temple/Mandir Compound
              </h2>
              <p className="text-stone-600 text-sm leading-relaxed mb-6">
                Temples are our heritage hearts, generating large volumes of flowers daily. By registering your temple with EcoPuja, you will be connected with local eco-friendly upcycling artisans and collection trucks, ensuring no sacred debris gets thrown into rivers or municipal sewer channels.
              </p>

              <div className="space-y-4">
                <div className="flex gap-3.5 items-start">
                  <div className="p-2 bg-emerald-50 rounded-xl text-emerald-700">
                    <Recycle className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-stone-900 text-sm">Scheduled Collection Free of Cost</h4>
                    <p className="text-stone-500 text-xs mt-0.5">We send vetted collection agents to gather organic waste directly from your outer scrap yards.</p>
                  </div>
                </div>
                <div className="flex gap-3.5 items-start">
                  <div className="p-2 bg-emerald-50 rounded-xl text-emerald-700">
                    <ShieldCheck className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-stone-900 text-sm">Official Certification & Recognition</h4>
                    <p className="text-stone-500 text-xs mt-0.5">Receive standard "Green Temple Trust" badges for displays inside temple layouts.</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Temple Form Panel */}
            <div className="lg:col-span-7">
              <div className="bg-stone-50 border border-stone-200/60 p-8 sm:p-10 rounded-3xl shadow-sm relative overflow-hidden">
                
                <AnimatePresence mode="wait">
                  {user ? (
                    profile?.role === 'temple' ? (
                      <motion.div
                        key="temple-logged-in-badge"
                        initial={{ scale: 0.95, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        className="py-12 text-center text-stone-800"
                      >
                        <div className="w-16 h-16 bg-emerald-100 text-emerald-700 rounded-full flex items-center justify-center mx-auto mb-6">
                          <ShieldCheck className="w-8 h-8 text-emerald-600 animate-pulse" />
                        </div>
                        <h4 className="text-xl font-bold font-display text-stone-900 mb-2">
                          Your Temple Node is Active!
                        </h4>
                        <p className="text-xs text-stone-500 font-mono uppercase bg-emerald-50 px-3 py-1 rounded-full w-fit mx-auto mb-4 tracking-wider font-extrabold">
                          Synced and Registered Profile
                        </p>
                        <p className="text-xs text-stone-500 max-w-sm mx-auto mb-8 leading-relaxed">
                          Your temple, <strong>{profile.name}</strong>, is enrolled in our sacred circular floral economy. View your statistics, collection logs, or update your information directly.
                        </p>
                        <button
                          type="button"
                          id="btn-open-profile-from-temple-nav"
                          onClick={() => {
                            const profileBtn = document.getElementById('nav-profile-btn') || document.getElementById('nav-mobile-badge-btn');
                            if (profileBtn) profileBtn.click();
                          }}
                          className="px-6 py-3 bg-emerald-600 hover:bg-emerald-700 active:bg-emerald-800 text-white font-bold rounded-2xl text-xs sm:text-sm shadow-md transition-all cursor-pointer inline-flex items-center gap-1.5"
                        >
                          <span>Open Profile Dashboard</span>
                          <ArrowRight className="w-4 h-4" />
                        </button>
                      </motion.div>
                    ) : (
                      <motion.div
                        key="temple-logged-in-other"
                        initial={{ scale: 0.95, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        className="py-12 text-center text-stone-800"
                      >
                        <div className="w-16 h-16 bg-amber-100 text-amber-700 rounded-full flex items-center justify-center mx-auto mb-6">
                          <Landmark className="w-7 h-7" />
                        </div>
                        <h4 className="text-lg font-bold font-display text-stone-900 mb-2">
                          Role Specific Profile Area
                        </h4>
                        <p className="text-xs text-stone-500 max-w-sm mx-auto mb-8 leading-relaxed">
                          Your account is registered as a <strong>{profile?.role}</strong>. Only temple trustees and priests can register and manage official mandir nodes. To register a temple, please sign out and sign in with a Temple profile.
                        </p>
                        <button
                          type="button"
                          onClick={() => {
                            const outBtn = document.getElementById('btn-signout');
                            if (outBtn) {
                              outBtn.click();
                            } else {
                              const profileBtn = document.getElementById('nav-profile-btn') || document.getElementById('nav-mobile-badge-btn');
                              if (profileBtn) profileBtn.click();
                            }
                          }}
                          className="px-6 py-3 bg-stone-900 hover:bg-stone-800 text-white font-bold rounded-2xl text-xs sm:text-sm shadow-md transition-all cursor-pointer inline-flex items-center gap-1"
                        >
                          <span>{profile ? 'Manage / Log Out Account' : 'Log Out'}</span>
                        </button>
                      </motion.div>
                    )
                  ) : !templeSuccess ? (
                    <motion.form
                      id="temple-registration-form"
                      onSubmit={handleTempleSubmit}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="space-y-6"
                    >
                      <div className="flex items-center space-x-3 mb-2">
                        <Landmark className="w-6 h-6 text-emerald-600" />
                        <h3 className="text-lg font-bold font-display text-stone-900">Temple Profiling Form</h3>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                        
                        {/* Name */}
                        <div className="text-left flex flex-col gap-1.5 col-span-2">
                          <label className="text-xs font-bold text-stone-700 uppercase tracking-wide">
                            Temple Name <span className="text-red-500">*</span>
                          </label>
                          <input
                            type="text"
                            id="temple-input-name"
                            required
                            placeholder="e.g. Sri Venkateswara Temple"
                            value={templeForm.name}
                            onChange={(e) => setTempleForm({ ...templeForm, name: e.target.value })}
                            className="bg-white border border-stone-200 focus:border-emerald-500 rounded-xl px-4 py-3 text-sm focus:outline-none transition-all duration-200"
                          />
                        </div>

                        {/* Address */}
                        <div className="text-left flex flex-col gap-1.5 col-span-2">
                          <label className="text-xs font-bold text-stone-700 uppercase tracking-wide">
                            Temple Address <span className="text-red-500">*</span>
                          </label>
                          <input
                            type="text"
                            id="temple-input-address"
                            required
                            placeholder="e.g. 12 Temple Lane, Sector 3"
                            value={templeForm.address}
                            onChange={(e) => setTempleForm({ ...templeForm, address: e.target.value })}
                            className="bg-white border border-stone-200 focus:border-emerald-500 rounded-xl px-4 py-3 text-sm focus:outline-none transition-all duration-200"
                          />
                        </div>

                        {/* City */}
                        <div className="text-left flex flex-col gap-1.5">
                          <label className="text-xs font-bold text-stone-700 uppercase tracking-wide">City</label>
                          <input
                            type="text"
                            id="temple-input-city"
                            placeholder="e.g. Varanasi"
                            value={templeForm.city}
                            onChange={(e) => setTempleForm({ ...templeForm, city: e.target.value })}
                            className="bg-white border border-stone-200 focus:border-emerald-500 rounded-xl px-4 py-3 text-sm focus:outline-none transition-all duration-200"
                          />
                        </div>

                        {/* State */}
                        <div className="text-left flex flex-col gap-1.5">
                          <label className="text-xs font-bold text-stone-700 uppercase tracking-wide">State</label>
                          <input
                            type="text"
                            id="temple-input-state"
                            placeholder="e.g. Uttar Pradesh"
                            value={templeForm.state}
                            onChange={(e) => setTempleForm({ ...templeForm, state: e.target.value })}
                            className="bg-white border border-stone-200 focus:border-emerald-500 rounded-xl px-4 py-3 text-sm focus:outline-none transition-all duration-200"
                          />
                        </div>

                        {/* Contact Person */}
                        <div className="text-left flex flex-col gap-1.5">
                          <label className="text-xs font-bold text-stone-700 uppercase tracking-wide">Contact Person</label>
                          <input
                            type="text"
                            id="temple-input-contact-person"
                            placeholder="e.g. Pandit Satish Sharma"
                            value={templeForm.contactPerson}
                            onChange={(e) => setTempleForm({ ...templeForm, contactPerson: e.target.value })}
                            className="bg-white border border-stone-200 focus:border-emerald-500 rounded-xl px-4 py-3 text-sm focus:outline-none transition-all duration-200"
                          />
                        </div>

                        {/* Phone */}
                        <div className="text-left flex flex-col gap-1.5">
                          <label className="text-xs font-bold text-stone-700 uppercase tracking-wide">
                            Phone Number <span className="text-red-500">*</span>
                          </label>
                          <input
                            type="tel"
                            id="temple-input-phone"
                            required
                            placeholder="e.g. +91 99887 76655"
                            value={templeForm.phone}
                            onChange={(e) => setTempleForm({ ...templeForm, phone: e.target.value })}
                            className="bg-white border border-stone-200 focus:border-emerald-500 rounded-xl px-4 py-3 text-sm focus:outline-none transition-all duration-200"
                          />
                        </div>

                        {/* Email */}
                        <div className="text-left flex flex-col gap-1.5">
                          <label className="text-xs font-bold text-stone-700 uppercase tracking-wide">
                            Email Address <span className="text-red-500">*</span>
                          </label>
                          <input
                            type="email"
                            id="temple-input-email"
                            required
                            placeholder="e.g. temple@trust.org"
                            value={templeForm.email}
                            onChange={(e) => setTempleForm({ ...templeForm, email: e.target.value })}
                            className="bg-white border border-stone-200 focus:border-emerald-500 rounded-xl px-4 py-3 text-sm focus:outline-none transition-all duration-200"
                          />
                        </div>

                        {/* Waste generated per day */}
                        <div className="text-left flex flex-col gap-1.5">
                          <label className="text-xs font-bold text-stone-700 uppercase tracking-wide">
                            Approx Daily Flowers (kg)
                          </label>
                          <input
                            type="number"
                            id="temple-input-waste"
                            min="0"
                            placeholder="e.g. 25"
                            value={templeForm.flowerWastePerDay}
                            onChange={(e) => setTempleForm({ ...templeForm, flowerWastePerDay: e.target.value })}
                            className="bg-white border border-stone-200 focus:border-emerald-500 rounded-xl px-4 py-3 text-sm focus:outline-none transition-all duration-200"
                          />
                        </div>

                      </div>

                      <button
                        type="submit"
                        id="temple-form-submit-btn"
                        className="w-full py-4 bg-emerald-700 hover:bg-emerald-800 text-white font-bold rounded-2xl transition-all duration-300 shadow-md hover:-translate-y-0.5 cursor-pointer"
                      >
                        Register Temple Compound
                      </button>
                    </motion.form>
                  ) : (
                    <motion.div
                      key="temple-success"
                      initial={{ scale: 0.95, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      className="py-12 text-center"
                    >
                      <div className="w-16 h-16 bg-emerald-100 text-emerald-700 rounded-full flex items-center justify-center mx-auto mb-6">
                        <ShieldCheck className="w-8 h-8 animate-bounce" />
                      </div>
                      <h3 className="text-2xl font-bold font-display text-stone-900 mb-3">
                        Thank you for joining EcoPuja.
                      </h3>
                      <p className="text-sm text-stone-600 max-w-md mx-auto mb-8">
                        Your temple compound record is stored successfully. Outbound micro-inspectors will contact your temple trustees shortly to organize logistics support.
                      </p>
                      <button
                        id="btn-temple-reset"
                        onClick={() => setTempleSuccess(false)}
                        className="px-6 py-2.5 bg-emerald-700 text-white font-bold rounded-xl text-xs hover:bg-emerald-800 transition-colors cursor-pointer"
                      >
                        Register Another Temple
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>

              </div>
            </div>

          </div>

        </div>
      </section>

      {/* ----------------- Register Household Section ----------------- */}
      <section id="register-household" className="py-24 bg-stone-50 border-b border-stone-200/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Household Form Panel */}
            <div className="lg:col-span-7 order-2 lg:order-1">
              <div className="bg-white border border-stone-200/60 p-8 sm:p-10 rounded-3xl shadow-sm relative overflow-hidden">
                
                <AnimatePresence mode="wait">
                  {user ? (
                    profile?.role === 'household' ? (
                      <motion.div
                        key="household-logged-in-badge"
                        initial={{ scale: 0.95, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        className="py-12 text-center text-stone-850"
                      >
                        <div className="w-16 h-16 bg-emerald-100 text-emerald-700 rounded-full flex items-center justify-center mx-auto mb-6">
                          <ShieldCheck className="w-8 h-8 text-emerald-600 animate-pulse" />
                        </div>
                        <h4 className="text-xl font-bold font-display text-stone-900 mb-2">
                          Your Zero-Waste Household is Connected!
                        </h4>
                        <p className="text-xs text-stone-500 font-mono uppercase bg-emerald-50 px-3 py-1 rounded-full w-fit mx-auto mb-4 tracking-wider font-extrabold font-mono">
                          Synced and Registered Profile
                        </p>
                        <p className="text-xs text-stone-500 max-w-sm mx-auto mb-8 leading-relaxed">
                          Your household profile under <strong>{profile.name}</strong> is active and connected. You can adjust your pooja frequency and review compost statistics inside your live control dashboard.
                        </p>
                        <button
                          type="button"
                          id="btn-open-profile-from-household-nav"
                          onClick={() => {
                            const profileBtn = document.getElementById('nav-profile-btn') || document.getElementById('nav-mobile-badge-btn');
                            if (profileBtn) profileBtn.click();
                          }}
                          className="px-6 py-3 bg-emerald-600 hover:bg-emerald-700 active:bg-emerald-800 text-white font-bold rounded-2xl text-xs sm:text-sm shadow-md transition-all cursor-pointer inline-flex items-center gap-1.5"
                        >
                          <span>Open Profile Dashboard</span>
                          <ArrowRight className="w-4 h-4" />
                        </button>
                      </motion.div>
                    ) : (
                      <motion.div
                        key="household-logged-in-other"
                        initial={{ scale: 0.95, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        className="py-12 text-center text-stone-850"
                      >
                        <div className="w-16 h-16 bg-amber-100 text-amber-700 rounded-full flex items-center justify-center mx-auto mb-6">
                          <Home className="w-7 h-7" />
                        </div>
                        <h4 className="text-lg font-bold font-display text-stone-900 mb-2">
                          Household Hub Space
                        </h4>
                        <p className="text-xs text-stone-500 max-w-sm mx-auto mb-8 leading-relaxed">
                          Your account is registered as a <strong>{profile?.role}</strong>. Only household users are enrolled in home upcycling cycles. To link your home pooja corner, please create a separate Household account.
                        </p>
                        <button
                          type="button"
                          onClick={() => {
                            const outBtn = document.getElementById('btn-signout');
                            if (outBtn) {
                              outBtn.click();
                            } else {
                              const profileBtn = document.getElementById('nav-profile-btn') || document.getElementById('nav-mobile-badge-btn');
                              if (profileBtn) profileBtn.click();
                            }
                          }}
                          className="px-6 py-3 bg-stone-900 hover:bg-stone-800 text-white font-bold rounded-2xl text-xs sm:text-sm shadow-md transition-all cursor-pointer inline-flex items-center gap-1"
                        >
                          <span>{profile ? 'Manage / Log Out Account' : 'Log Out'}</span>
                        </button>
                      </motion.div>
                    )
                  ) : !householdSuccess ? (
                    <motion.form
                      id="household-registration-form"
                      onSubmit={handleHouseholdSubmit}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="space-y-6"
                    >
                      <div className="flex items-center space-x-3 mb-2">
                        <Home className="w-6 h-6 text-emerald-600" />
                        <h3 className="text-lg font-bold font-display text-stone-900">Household Profiling Form</h3>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                        
                        {/* Name */}
                        <div className="text-left flex flex-col gap-1.5 col-span-2">
                          <label className="text-xs font-bold text-stone-700 uppercase tracking-wide">
                            Full Name <span className="text-red-500">*</span>
                          </label>
                          <input
                            type="text"
                            id="household-input-name"
                            required
                            placeholder="e.g. Ashmitha Karumuri"
                            value={householdForm.fullName}
                            onChange={(e) => setHouseholdForm({ ...householdForm, fullName: e.target.value })}
                            className="bg-stone-50 border border-stone-200 focus:border-emerald-500 rounded-xl px-4 py-3 text-sm focus:outline-none transition-all duration-200"
                          />
                        </div>

                        {/* Address */}
                        <div className="text-left flex flex-col gap-1.5 col-span-2">
                          <label className="text-xs font-bold text-stone-700 uppercase tracking-wide">
                            Address <span className="text-red-500">*</span>
                          </label>
                          <input
                            type="text"
                            id="household-input-address"
                            required
                            placeholder="e.g. Apt 4B, Green Meadows Residency"
                            value={householdForm.address}
                            onChange={(e) => setHouseholdForm({ ...householdForm, address: e.target.value })}
                            className="bg-stone-50 border border-stone-200 focus:border-emerald-500 rounded-xl px-4 py-3 text-sm focus:outline-none transition-all duration-200"
                          />
                        </div>

                        {/* City */}
                        <div className="text-left flex flex-col gap-1.5 text-stone-700">
                          <label className="text-xs font-bold uppercase tracking-wide">City</label>
                          <input
                            type="text"
                            id="household-input-city"
                            placeholder="e.g. Bengaluru"
                            value={householdForm.city}
                            onChange={(e) => setHouseholdForm({ ...householdForm, city: e.target.value })}
                            className="bg-stone-50 border border-stone-200 focus:border-emerald-500 rounded-xl px-4 py-3 text-sm focus:outline-none transition-all duration-200"
                          />
                        </div>

                        {/* Phone */}
                        <div className="text-left flex flex-col gap-1.5">
                          <label className="text-xs font-bold text-stone-700 uppercase tracking-wide">
                            Phone Number <span className="text-red-500">*</span>
                          </label>
                          <input
                            type="tel"
                            id="household-input-phone"
                            required
                            placeholder="e.g. +91 94520 12345"
                            value={householdForm.phone}
                            onChange={(e) => setHouseholdForm({ ...householdForm, phone: e.target.value })}
                            className="bg-stone-50 border border-stone-200 focus:border-emerald-500 rounded-xl px-4 py-3 text-sm focus:outline-none transition-all duration-200"
                          />
                        </div>

                        {/* Email */}
                        <div className="text-left flex flex-col gap-1.5">
                          <label className="text-xs font-bold text-stone-700 uppercase tracking-wide">
                            Email Address <span className="text-red-500">*</span>
                          </label>
                          <input
                            type="email"
                            id="household-input-email"
                            required
                            placeholder="e.g. ashmitha@gmail.com"
                            value={householdForm.email}
                            onChange={(e) => setHouseholdForm({ ...householdForm, email: e.target.value })}
                            className="bg-stone-50 border border-stone-200 focus:border-emerald-500 rounded-xl px-4 py-3 text-sm focus:outline-none transition-all duration-200"
                          />
                        </div>

                        {/* Frequency */}
                        <div className="text-left flex flex-col gap-1.5">
                          <label className="text-xs font-bold text-stone-700 uppercase tracking-wide">Frequency of Pooja</label>
                          <select
                            id="household-input-frequency"
                            value={householdForm.poojaFrequency}
                            onChange={(e) => setHouseholdForm({ ...householdForm, poojaFrequency: e.target.value as 'Daily' | 'Weekly' | 'Occasional' })}
                            className="bg-stone-50 border border-stone-200 focus:border-emerald-500 rounded-xl px-4 py-3 text-sm focus:outline-none transition-all duration-200"
                          >
                            <option value="Daily">Daily</option>
                            <option value="Weekly">Weekly</option>
                            <option value="Occasional">Occasional</option>
                          </select>
                        </div>

                        {/* Amount of waste generated */}
                        <div className="text-left flex flex-col gap-1.5 col-span-2">
                          <label className="text-xs font-bold text-stone-700 uppercase tracking-wide">
                            Estimated Flower Waste (kg per week)
                          </label>
                          <input
                            type="number"
                            id="household-input-waste"
                            min="0"
                            placeholder="e.g. 1.5"
                            value={householdForm.flowerWastePerWeek}
                            onChange={(e) => setHouseholdForm({ ...householdForm, flowerWastePerWeek: e.target.value })}
                            className="bg-stone-50 border border-stone-200 focus:border-emerald-500 rounded-xl px-4 py-3 text-sm focus:outline-none transition-all duration-200"
                          />
                        </div>

                      </div>

                      <button
                        type="submit"
                        id="household-form-submit-btn"
                        className="w-full py-4 bg-emerald-700 hover:bg-emerald-800 text-white font-bold rounded-2xl transition-all duration-300 shadow-md hover:-translate-y-0.5 cursor-pointer"
                      >
                        Register Household
                      </button>
                    </motion.form>
                  ) : (
                    <motion.div
                      key="household-success"
                      initial={{ scale: 0.95, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      className="py-12 text-center"
                    >
                      <div className="w-16 h-16 bg-emerald-100 text-emerald-700 rounded-full flex items-center justify-center mx-auto mb-6">
                        <ShieldCheck className="w-8 h-8 animate-bounce" />
                      </div>
                      <h3 className="text-2xl font-bold font-display text-stone-900 mb-3">
                        Thank you for joining EcoPuja.
                      </h3>
                      <p className="text-sm text-stone-600 max-w-md mx-auto mb-8">
                        Your household profile is registered. Check your email for nearby decentralized community green dry flower bin drops where you can drop your segregated packages weekly!
                      </p>
                      <button
                        id="btn-household-reset"
                        onClick={() => setHouseholdSuccess(false)}
                        className="px-6 py-2.5 bg-emerald-700 text-white font-bold rounded-xl text-xs hover:bg-emerald-800 transition-colors cursor-pointer"
                      >
                        Register Another Household
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>

              </div>
            </div>

            {/* Visual description text panel */}
            <div className="lg:col-span-5 text-left order-1 lg:order-2 text-stone-850">
              <span className="text-amber-700 text-xs font-bold uppercase tracking-widest bg-amber-100 px-3 py-1 rounded-full inline-block mb-4">
                Household Bin Network
              </span>
              <h2 className="text-2xl sm:text-4xl font-extrabold font-display tracking-tight text-stone-900 mb-6">
                Register Your Household Pooja Space
              </h2>
              <p className="text-stone-600 text-sm leading-relaxed mb-6">
                Even small regular worship corners accumulate high volumes of flower waste over a calendar year. Engage your family in circular ecology. Register to locate nearby community flower drying compartments or request direct weekly pick-up routes.
              </p>

              <div className="space-y-4">
                <div className="flex gap-3.5 items-start">
                  <div className="p-2 bg-amber-50 rounded-xl text-amber-700">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-stone-900 text-sm">Find Local Dry-Flower Bins</h4>
                    <p className="text-stone-500 text-xs mt-0.5">Locate eco-painted drop boxes at local community gates and market compounds.</p>
                  </div>
                </div>
                <div className="flex gap-3.5 items-start">
                  <div className="p-2 bg-amber-50 rounded-xl text-amber-700">
                    <HeartPulse className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-stone-900 text-sm">Circular Rewards Vouchers</h4>
                    <p className="text-stone-500 text-xs mt-0.5">Receive high-grade organic fertilizers or agarbathis returned as free gifts twice annually!</p>
                  </div>
                </div>
              </div>
            </div>

          </div>

        </div>
      </section>

    </div>
  );
}

import { useState, useMemo } from 'react';
import { PRESET_VENDORS } from '../data';
import { Vendor } from '../types';
import { Search, Filter, Phone, Mail, Landmark, Sparkles, MapPin, CheckCircle, ArrowRight, HeartHandshake } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useAuth } from '../context/AuthContext';

interface VendorsProps {
  vendorsList?: Vendor[];
}

export default function Vendors({ vendorsList = PRESET_VENDORS }: VendorsProps) {
  const { user, profile } = useAuth();
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [connectedVendor, setConnectedVendor] = useState<Vendor | null>(null);

  const categories = ['All', 'Agarbathi Maker', 'Perfume Maker', 'Compost Maker', 'Natural Dye Producer', 'Candle Maker'];

  // Unify static database vendors with the authenticated vendor profile session
  const unifiedVendors = useMemo(() => {
    const list = [...vendorsList];
    if (user && profile && profile.role === 'vendor') {
      const alreadyPresent = list.some(v => v.id === profile.uid || v.email === profile.email);
      if (!alreadyPresent) {
        // Render current session vendor first at the top of the directory with verified flair
        list.unshift({
          id: profile.uid,
          name: profile.name || 'My Green Ventures',
          businessType: profile.businessType || 'Agarbathi Maker',
          location: `${profile.city || 'Varanasi'}, India`,
          description: profile.description || 'Dried temple flowers circular recycling hub.',
          contactNumber: profile.phone || '+91 99000 11122',
          email: profile.email,
        });
      }
    }
    return list;
  }, [vendorsList, user, profile]);

  // Filter & Search Logic
  const filteredVendors = useMemo(() => {
    return unifiedVendors.filter((vendor) => {
      const matchesCategory = selectedCategory === 'All' || vendor.businessType === selectedCategory;
      const matchesSearch = 
        vendor.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        vendor.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
        vendor.description.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [unifiedVendors, selectedCategory, searchQuery]);

  const handleConnect = (vendor: Vendor) => {
    setConnectedVendor(vendor);
  };

  const handleCloseConnect = () => {
    setConnectedVendor(null);
  };

  return (
    <section id="vendors" className="py-24 bg-white border-b border-stone-200/50 relative overflow-hidden">
      <div className="absolute top-1/4 right-0 w-80 h-80 bg-emerald-100/10 rounded-full filter blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 left-0 w-80 h-80 bg-amber-100/10 rounded-full filter blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-emerald-700 text-xs font-bold uppercase tracking-widest bg-emerald-100 px-3.5 py-1.5 rounded-full">
            Our Certified Partner Network
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold font-display tracking-tight text-stone-900 mt-4 mb-4">
            Connect with Registered Green Vendors
          </h2>
          <p className="text-stone-600 text-base sm:text-lg leading-relaxed">
            These authorized companies buy and collect dried/segregated sacred floral waste from our nodes, transforming them into high-value clean consumer goods.
          </p>
        </div>

        {/* Vendor registration check flag */}
        {user && profile && profile.role === 'vendor' && (
          <div className="bg-emerald-50 border border-emerald-200 p-5 rounded-2xl mb-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-left">
            <div className="space-y-1">
              <span className="text-[9px] font-extrabold font-mono uppercase bg-emerald-100 text-emerald-800 px-2.5 py-0.5 rounded-full">
                Your Listing is Active
              </span>
              <h4 className="text-sm font-bold text-stone-900">
                Logged in as Vendor Partner: <span className="text-emerald-700">{profile.name}</span>
              </h4>
              <p className="text-xs text-stone-550 leading-relaxed">
                Your company detail is published dynamically below. High-worship temples and household donors have immediate capability to connect with your staff. Keep details updated in your profile.
              </p>
            </div>
            <button
              id="btn-trigger-profile-from-banner"
              onClick={() => {
                const profileBtn = document.getElementById('nav-profile-btn') || document.getElementById('nav-mobile-badge-btn');
                if (profileBtn) profileBtn.click();
              }}
              className="px-4 py-2 border border-emerald-600 text-emerald-800 hover:bg-emerald-600 hover:text-white font-bold rounded-xl text-xs transition-colors shrink-0 cursor-pointer"
            >
              Update Vendor Profile
            </button>
          </div>
        )}

        {/* Search and Category Filter Layout */}
        <div id="vendor-controls" className="bg-stone-50 border border-stone-200/50 p-6 rounded-3xl mb-12 shadow-sm space-y-6">
          <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
            
            {/* Search Input */}
            <div className="relative w-full md:max-w-md text-left flex flex-col gap-1">
              <label htmlFor="vendor-search" className="sr-only">Search partners</label>
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-stone-400">
                <Search className="w-5 h-5" />
              </div>
              <input
                type="text"
                id="vendor-search"
                placeholder="Search by vendor name, city or state..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-11 pr-4 py-3 bg-white border border-stone-200 rounded-2xl text-stone-900 focus:outline-none focus:border-emerald-500 text-sm transition-all shadow-inner"
              />
            </div>

            {/* Total Results Counter */}
            <div className="text-xs font-bold text-stone-500 font-mono">
              Displaying <span className="text-emerald-700 text-sm font-semibold">{filteredVendors.length}</span> verified partners
            </div>
          </div>

          {/* Categories Button Tabs Scroll bar */}
          <div className="flex items-center gap-2 overflow-x-auto pb-2 no-scrollbar scroll-smooth">
            <span className="text-[10px] font-bold uppercase text-stone-400 mr-2 shrink-0 flex items-center gap-1">
              <Filter className="w-3.5 h-3.5" /> Filter by line:
            </span>
            {categories.map((cat) => {
              const isSelected = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  id={`vendor-filter-${cat.replace(/\s+/g, '-').toLowerCase()}`}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 py-2 rounded-xl text-xs font-bold shrink-0 transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-emerald-700 text-white shadow-md'
                      : 'bg-white text-stone-600 border border-stone-200 hover:bg-stone-100 hover:text-stone-900'
                  }`}
                >
                  {cat === 'All' ? 'All Classes' : `${cat}s`}
                </button>
              );
            })}
          </div>
        </div>

        {/* Vendors Grid */}
        <div id="vendors-list-grid" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence mode="popLayout">
            {filteredVendors.map((vendor) => {
              const isUserVendor = user && profile && vendor.id === profile.uid;
              return (
                <motion.div
                  key={vendor.id}
                  id={`vendor-card-${vendor.id}`}
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.2 }}
                  className={`border rounded-3xl p-6 sm:p-8 flex flex-col justify-between shadow-sm hover:shadow-md transition-all duration-300 relative group text-left ${
                    isUserVendor 
                      ? 'bg-gradient-to-br from-emerald-50/70 to-teal-55/70 border-emerald-300 ring-2 ring-emerald-500/10' 
                      : 'bg-stone-50 border-stone-200/60'
                  }`}
                >
                  <div>
                    {/* Category Stamp */}
                    <div className="flex items-center justify-between mb-5">
                      <span className="text-[9px] font-extrabold uppercase tracking-widest bg-emerald-100 text-emerald-800 px-2.5 py-1 rounded-md font-mono">
                        {vendor.businessType}
                      </span>
                      {isUserVendor ? (
                        <span className="text-[10px] bg-emerald-600 text-white font-bold px-2.5 py-0.5 rounded-full font-mono flex items-center gap-1">
                          <Sparkles className="w-3 h-3 animate-spin-slow" /> Your Spot
                        </span>
                      ) : (
                        <span className="flex items-center gap-1 text-[10px] text-stone-500 font-bold font-mono">
                          <MapPin className="w-3.5 h-3.5 text-stone-400" />
                          {vendor.location.split(',')[1]?.trim() || vendor.location}
                        </span>
                      )}
                    </div>

                    {/* Business Name */}
                    <h3 className="text-lg font-bold text-stone-950 font-display mb-3 group-hover:text-emerald-700 transition-colors">
                      {vendor.name}
                    </h3>

                    {/* Description */}
                    <p className="text-xs text-stone-600 leading-relaxed mb-6">
                      {vendor.description}
                    </p>
                  </div>

                  {/* Details Footer and Connect Action */}
                  <div className="pt-4 border-t border-stone-200/60 space-y-3.5">
                    <div className="space-y-1.5">
                      <div className="flex items-center gap-2 text-stone-500 hover:text-stone-800 text-xs font-medium">
                        <Phone className="w-3.5 h-3.5 text-stone-400 shrink-0" />
                        <span>{vendor.contactNumber}</span>
                      </div>
                      <div className="flex items-center gap-2 text-stone-500 hover:text-stone-800 text-xs font-medium">
                        <Mail className="w-3.5 h-3.5 text-stone-400 shrink-0" />
                        <span>{vendor.email}</span>
                      </div>
                    </div>

                    <button
                      id={`vendor-connect-btn-${vendor.id}`}
                      onClick={() => handleConnect(vendor)}
                      disabled={isUserVendor}
                      className={`w-full py-3 text-white font-bold rounded-xl text-xs transition-colors flex items-center justify-center gap-2 cursor-pointer shadow-sm ${
                        isUserVendor 
                          ? 'bg-stone-300 cursor-not-allowed text-stone-550' 
                          : 'bg-emerald-500 hover:bg-emerald-600 active:bg-emerald-700 shadow-emerald-700/10'
                      }`}
                    >
                      <HeartHandshake className="w-4 h-4" />
                      <span>{isUserVendor ? 'Registered Supplier Spot' : 'Connect and Supply'}</span>
                      {!isUserVendor && <ArrowRight className="w-3.5 h-3.5 rounded-full" />}
                    </button>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>

          {/* No Results Fallback */}
          {filteredVendors.length === 0 && (
            <div id="vendors-no-results" className="col-span-1 md:col-span-2 lg:col-span-3 text-center py-16 bg-stone-50 border border-stone-100 rounded-3xl">
              <Landmark className="w-12 h-12 text-stone-400 mx-auto mb-4 animate-bounce" />
              <h4 className="text-lg font-bold text-stone-800">No certified vendors match.</h4>
              <p className="text-stone-500 text-xs max-w-sm mx-auto mt-1">
                Try clearing your search filters or modifying search keywords to locate additional partner companies.
              </p>
              <button
                id="btn-vendors-clear-filter"
                onClick={() => { setSelectedCategory('All'); setSearchQuery(''); }}
                className="mt-4 px-4 py-2 bg-emerald-700 text-white font-bold text-xs rounded-xl hover:bg-emerald-800 transition-colors cursor-pointer"
              >
                Clear All Search Logs
              </button>
            </div>
          )}
        </div>

        {/* Connect Confirmation Overlay Modal */}
        <AnimatePresence>
          {connectedVendor && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
              {/* Dark backdrop */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.6 }}
                exit={{ opacity: 0 }}
                onClick={handleCloseConnect}
                className="absolute inset-0 bg-stone-950"
              />

              {/* Modal Body */}
              <motion.div
                id="vendor-connect-modal"
                initial={{ scale: 0.95, opacity: 0, y: 15 }}
                animate={{ scale: 1, opacity: 1, y: 0 }}
                exit={{ scale: 0.95, opacity: 0, y: 15 }}
                className="relative bg-white p-8 rounded-3xl w-full max-w-md shadow-2xl z-10 border border-stone-100 text-center"
              >
                <div className="w-16 h-16 bg-emerald-100 text-emerald-700 rounded-full flex items-center justify-center mx-auto mb-6">
                  <CheckCircle className="w-8 h-8 animate-pulse" />
                </div>

                <h3 className="text-xl font-extrabold font-display text-stone-900 mb-3">
                  Successfully Connected!
                </h3>
                
                <p className="text-sm text-stone-600 leading-relaxed mb-6">
                  EcoPuja has securely notified <strong className="text-emerald-700">{connectedVendor.name}</strong> of your interest to supply flower waste from your registered compound in <strong className="text-stone-800">{connectedVendor.location.split(',')[0]}</strong>.
                </p>

                <div className="bg-stone-50 border border-stone-200/50 p-4 rounded-2xl text-left text-xs text-stone-550 mb-6 space-y-1">
                  <span className="font-bold text-stone-700 uppercase block mb-1">Direct Contact Details:</span>
                  <div>• Business: {connectedVendor.businessType}</div>
                  <div>• Office Line: {connectedVendor.contactNumber}</div>
                  <div>• Email address: {connectedVendor.email}</div>
                </div>

                <button
                  id="btn-confirm-connect-modal-close"
                  onClick={handleCloseConnect}
                  className="w-full py-3 bg-stone-900 text-white font-bold rounded-xl text-xs hover:bg-stone-800 transition-colors cursor-pointer"
                >
                  Return to Network Directory
                </button>
              </motion.div>
            </div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}

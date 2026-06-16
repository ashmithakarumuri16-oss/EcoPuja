import { useState, useEffect } from 'react';
import { Flower, Menu, X, Leaf, User, LogIn } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useAuth } from '../context/AuthContext';
import AuthModal from './AuthModal';
import ProfileModal from './ProfileModal';

interface NavbarProps {
  activeSection: string;
  onNavClick: (sectionId: string) => void;
}

export default function Navbar({ activeSection, onNavClick }: NavbarProps) {
  const { user, profile } = useAuth();
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [authInitialTab, setAuthInitialTab] = useState<'login' | 'signup'>('login');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'impact', label: 'Environmental Impact' },
    { id: 'ideas', label: 'Reuse Ideas' },
    { id: 'register-temple', label: 'Register Temple' },
    { id: 'register-household', label: 'Register Household' },
    { id: 'vendors', label: 'Vendors' },
    { id: 'contact', label: 'Contact' },
  ];

  const handleItemClick = (id: string) => {
    onNavClick(id);
    setIsOpen(false);
  };

  return (
    <nav
      id="navbar"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-white/80 backdrop-blur-md shadow-md py-3 border-b border-stone-200/50'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div
            id="nav-logo-container"
            className="flex items-center space-x-2 cursor-pointer group"
            onClick={() => handleItemClick('home')}
          >
            <div className="relative flex items-center justify-center w-10 h-10 bg-emerald-500 rounded-full text-white overflow-hidden shadow-sm group-hover:bg-emerald-600 transition-colors duration-300">
              <Flower className="w-6 h-6 animate-spin-slow" />
              <Leaf className="w-3 h-3 absolute bottom-1 right-1 text-emerald-100" />
            </div>
            <div>
              <span className="text-xl font-bold font-display tracking-tight text-stone-900 group-hover:text-emerald-700 transition-colors duration-300">
                Eco<span className="text-emerald-600">Puja</span>
              </span>
              <span className="block text-[8px] tracking-wider text-emerald-700 font-bold uppercase -mt-1 font-mono">
                Sacred Recycling
              </span>
            </div>
          </div>

          {/* Desktop Nav Items */}
          <div id="desktop-menu" className="hidden lg:flex items-center space-x-1">
            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  id={`nav-item-${item.id}`}
                  onClick={() => handleItemClick(item.id)}
                  className={`relative px-3 py-1.5 rounded-full text-xs font-semibold tracking-tight transition-all duration-300 cursor-pointer ${
                    isActive
                      ? 'text-emerald-800'
                      : 'text-stone-600 hover:text-emerald-600 hover:bg-stone-100/50'
                  }`}
                >
                  {isActive && (
                    <motion.div
                      layoutId="activeNavBackground"
                      className="absolute inset-0 bg-emerald-100/60 rounded-full -z-10"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                  {item.label}
                </button>
              );
            })}

            {/* Premium Portal Portal triggers */}
            {user ? (
              <button
                id="nav-profile-btn"
                onClick={() => setIsProfileOpen(true)}
                className="ml-4 px-4 py-2 bg-emerald-100/80 text-emerald-800 border border-emerald-200 hover:bg-emerald-200/80 rounded-full text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 shrink-0"
              >
                <User className="w-4 h-4 text-emerald-700 animate-pulse" />
                <span className="max-w-[100px] truncate">{profile?.name || user.email}</span>
              </button>
            ) : (
              <button
                id="nav-login-btn"
                onClick={() => { setAuthInitialTab('login'); setIsAuthOpen(true); }}
                className="ml-4 px-4 py-2 bg-emerald-600 hover:bg-emerald-700 active:bg-emerald-800 text-white rounded-full text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 shadow-sm shadow-emerald-700/10 shrink-0"
              >
                <LogIn className="w-3.5 h-3.5" />
                <span>Member Portal</span>
              </button>
            )}
          </div>

          {/* Mobile Menu Button */}
          <div className="lg:hidden flex items-center gap-3">
            {user && (
              <button
                id="nav-mobile-badge-btn"
                onClick={() => setIsProfileOpen(true)}
                className="p-1.5 bg-emerald-100 border border-emerald-200 text-emerald-800 rounded-full cursor-pointer flex items-center justify-center"
                aria-label="My Profile"
              >
                <User className="w-4 h-4" />
              </button>
            )}

            <button
              id="mobile-menu-btn"
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-full text-stone-600 hover:text-emerald-600 hover:bg-stone-100/80 transition-colors cursor-pointer"
              aria-label="Toggle Menu"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            id="mobile-drawer"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="lg:hidden bg-white border-b border-stone-200 overflow-hidden shadow-lg"
          >
            <div className="px-4 pt-3 pb-6 space-y-1 sm:px-6">
              {navItems.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <button
                    key={item.id}
                    id={`mobile-nav-item-${item.id}`}
                    onClick={() => handleItemClick(item.id)}
                    className={`block w-full text-left px-4 py-2.5 rounded-xl text-base font-medium transition-all cursor-pointer ${
                      isActive
                        ? 'bg-emerald-50 text-emerald-800 font-semibold border-l-4 border-emerald-500 pl-3'
                        : 'text-stone-600 hover:bg-stone-50 hover:text-emerald-600'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}

              <div className="pt-4 border-t border-stone-100 flex flex-col gap-2.5 px-4">
                {user ? (
                  <button
                    id="mobile-nav-profile-btn"
                    onClick={() => { setIsProfileOpen(true); setIsOpen(false); }}
                    className="w-full py-3 bg-emerald-50 text-emerald-800 border border-emerald-200/50 rounded-xl text-sm font-bold text-center flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <User className="w-4 h-4 text-emerald-700" />
                    <span>My Profile Dashboard</span>
                  </button>
                ) : (
                  <button
                    id="mobile-nav-login-btn"
                    onClick={() => { setAuthInitialTab('login'); setIsAuthOpen(true); setIsOpen(false); }}
                    className="w-full py-3 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-sm font-bold text-center flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <LogIn className="w-4 h-4" />
                    <span>Portal Log In / Register</span>
                  </button>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Global Modals */}
      <AuthModal 
        isOpen={isAuthOpen} 
        onClose={() => setIsAuthOpen(false)} 
        initialTab={authInitialTab}
      />
      <ProfileModal 
        isOpen={isProfileOpen} 
        onClose={() => setIsProfileOpen(false)} 
      />
    </nav>
  );
}

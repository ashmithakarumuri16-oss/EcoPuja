import { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Awareness from './components/Awareness';
import Impact from './components/Impact';
import ReuseIdeas from './components/ReuseIdeas';
import Registrations from './components/Registrations';
import Vendors from './components/Vendors';
import AboutContact from './components/AboutContact';
import Footer from './components/Footer';
import { Temple, Household, Message } from './types';
import { Leaf, ArrowUp } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function App() {
  const [activeSection, setActiveSection] = useState<string>('home');
  const [temples, setTemples] = useState<Temple[]>([]);
  const [households, setHouseholds] = useState<Household[]>([]);
  const [messages, setMessages] = useState<Message[]>([]);
  const [showScrollTop, setShowScrollTop] = useState<boolean>(false);

  // Initialize and load saved registrations from localStorage if premium persistence is active
  useEffect(() => {
    try {
      const savedTemples = localStorage.getItem('ecopuja_temples');
      const savedHouseholds = localStorage.getItem('ecopuja_households');
      if (savedTemples) setTemples(JSON.parse(savedTemples));
      if (savedHouseholds) setHouseholds(JSON.parse(savedHouseholds));
    } catch (e) {
      console.warn('LocalStorage not accessible: ', e);
    }
  }, []);

  // Update show scroll top button
  useEffect(() => {
    const handleScrollButton = () => {
      setShowScrollTop(window.scrollY > 500);
    };
    window.addEventListener('scroll', handleScrollButton);
    return () => window.removeEventListener('scroll', handleScrollButton);
  }, []);

  // Real-time Scroll Spy to highlight corresponding navbar item
  useEffect(() => {
    const sections = ['home', 'about', 'impact', 'ideas', 'register-temple', 'register-household', 'vendors', 'contact'];
    
    const handleScrollSpy = () => {
      const scrollPosition = window.scrollY + 160; // Offset matching top sticky header height + safety pad
      
      for (const sect of sections) {
        const el = document.getElementById(sect);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(sect);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScrollSpy);
    return () => window.removeEventListener('scroll', handleScrollSpy);
  }, []);

  // Soft-scrolling jump control
  const handleNavClick = (sectionId: string) => {
    setActiveSection(sectionId);
    const element = document.getElementById(sectionId);
    if (element) {
      const yOffset = -70; // Header heights offset compensation
      const y = element.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  // State addition callback functions
  const handleAddTemple = (newTemple: Temple) => {
    const updated = [newTemple, ...temples];
    setTemples(updated);
    try {
      localStorage.setItem('ecopuja_temples', JSON.stringify(updated));
    } catch (e) {
      console.error(e);
    }
  };

  const handleAddHousehold = (newHH: Household) => {
    const updated = [newHH, ...households];
    setHouseholds(updated);
    try {
      localStorage.setItem('ecopuja_households', JSON.stringify(updated));
    } catch (e) {
      console.error(e);
    }
  };

  const handleSendMessage = (newMsg: { name: string; email: string; message: string }) => {
    const msg: Message = {
      ...newMsg,
      createdAt: new Date().toISOString(),
    };
    setMessages([msg, ...messages]);
  };

  return (
    <div id="ecopuja-root" className="min-h-screen text-stone-900 bg-stone-50 select-none antialiased">
      
      {/* Decorative Natural Header Sparkles */}
      <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-emerald-500 via-amber-400 to-floral-orange z-50" />

      {/* Persistent Navigation */}
      <Navbar activeSection={activeSection} onNavClick={handleNavClick} />

      {/* Hero Landing Stage */}
      <Hero 
        onGetStarted={() => handleNavClick('awareness')} 
        onExploreIdeas={() => handleNavClick('ideas')} 
      />

      {/* Ecological Warnings Block */}
      <Awareness />

      {/* About & Mission-Vision block */}
      <AboutContact onSendMessage={handleSendMessage} />

      {/* Dynamic Environmental Stats & Interactive Simulation Map */}
      <Impact />

      {/* Flower Reuse Recipes Directory */}
      <ReuseIdeas />

      {/* Dual forms: Register Temple and Household */}
      <Registrations 
        onAddTemple={handleAddTemple} 
        onAddHousehold={handleAddHousehold} 
      />

      {/* Dynamic search Partner Vendors directory */}
      <Vendors />

      {/* Universal Footer */}
      <Footer onNavClick={handleNavClick} />

      {/* Float to top anchor */}
      <AnimatePresence>
        {showScrollTop && (
          <motion.button
            id="scroll-to-top-btn"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="fixed bottom-6 right-6 z-40 bg-emerald-600 hover:bg-emerald-700 text-white p-3.5 rounded-full shadow-lg transition-transform hover:-translate-y-1 cursor-pointer focus:outline-none flex items-center justify-center"
            aria-label="Scroll to top"
          >
            <ArrowUp className="w-5 h-5" />
          </motion.button>
        )}
      </AnimatePresence>

    </div>
  );
}

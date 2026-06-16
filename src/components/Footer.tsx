import { Flower, Mail, MapPin, Phone, Github, Leaf } from 'lucide-react';

interface FooterProps {
  onNavClick: (sectionId: string) => void;
}

export default function Footer({ onNavClick }: FooterProps) {
  const quickLinks = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About EcoPuja' },
    { id: 'impact', label: 'Environmental Impact' },
    { id: 'ideas', label: 'Flower Reuse Ideas' },
    { id: 'register-temple', label: 'Temple Joint-venture' },
    { id: 'register-household', label: 'Household Dropoff' },
    { id: 'vendors', label: 'Green Partner Directory' },
    { id: 'contact', label: 'Collaboration Desk' },
  ];

  return (
    <footer id="footer" className="bg-stone-900 text-stone-100 border-t border-stone-800">
      
      {/* Upper Footer section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 text-left">
          
          {/* Col 1: Brand Paragraph */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2.5 cursor-pointer group" onClick={() => onNavClick('home')}>
              <div className="flex items-center justify-center w-9 h-9 bg-emerald-500 rounded-full text-white shadow-md">
                <Flower className="w-5 h-5 animate-spin-slow" />
              </div>
              <span className="text-xl font-bold font-display tracking-tight text-white group-hover:text-emerald-400 transition-colors">
                Eco<span className="text-emerald-400">Puja</span>
              </span>
            </div>
            
            <p className="text-stone-400 text-xs leading-relaxed">
              EcoPuja is a collaborative green tech initiative upcycling residual temple and household flower offerings into charcoal-less wellness products, protecting sacred lakes, rivers, and aquatic life.
            </p>

            <div className="flex items-center gap-2 text-[10px] text-stone-500 font-mono">
              <Leaf className="w-3.5 h-3.5 text-emerald-500" />
              <span>Cooperating with 120+ Temple Trusts</span>
            </div>
          </div>

          {/* Col 2: Quick Links */}
          <div>
            <h4 className="text-sm font-bold uppercase text-stone-200 tracking-wider mb-5 font-display">
              Useful Quick Links
            </h4>
            <div className="grid grid-cols-1 gap-2.5">
              {quickLinks.map((link) => (
                <button
                  key={link.id}
                  id={`footer-link-${link.id}`}
                  onClick={() => onNavClick(link.id)}
                  className="text-stone-400 hover:text-emerald-400 text-xs font-semibold text-left transition-colors cursor-pointer py-1 block"
                >
                  {link.label}
                </button>
              ))}
            </div>
          </div>

          {/* Col 3: Practical Info */}
          <div>
            <h4 className="text-sm font-bold uppercase text-stone-200 tracking-wider mb-5 font-display">
              Contact Information
            </h4>
            <div className="space-y-4 text-stone-400 text-xs">
              <div className="flex items-start gap-2.5">
                <Phone className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <span>+91 98765 00987</span>
              </div>
              <div className="flex items-start gap-2.5">
                <Mail className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <span>hello@ecopuja.org</span>
              </div>
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <span className="leading-relaxed">303, Shanti Niketan Block, Bengaluru, KA - 560001</span>
              </div>
            </div>
          </div>

          {/* Col 4: Small eco recommendation stamp */}
          <div className="space-y-4">
            <h4 className="text-sm font-bold uppercase text-stone-200 tracking-wider mb-5 font-display">
              Our Core Pledge
            </h4>
            <div className="p-4 bg-stone-800/60 border border-stone-800 rounded-2xl">
              <p className="text-[11px] text-stone-300 italic leading-relaxed">
                "We pledge that every single gram of flower waste received is upcycled using fully non-toxic, zero-carbon methods. 100% of the processing yarn, clays, and bindings used are certified bio-compostable."
              </p>
              <span className="block text-[9px] text-emerald-400 font-bold uppercase tracking-wider mt-3 font-mono">
                — Certified Circular Policy
              </span>
            </div>
          </div>

        </div>
      </div>

      {/* Behind fine line copyright logo */}
      <div className="border-t border-stone-800 bg-stone-950/40 py-6 text-center text-xs text-stone-500 font-mono">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <span>© 2026 EcoPuja. All Rights Reserved.</span>
          <span className="text-[10px] text-stone-600">
            Engineered for Rivers Restorations • Designed with Modern React & Tailwind CSS
          </span>
        </div>
      </div>
    </footer>
  );
}

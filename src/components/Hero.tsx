import { ChevronDown, ArrowRight, Flower, ShieldAlert, Sparkles } from 'lucide-react';
import { motion } from 'motion/react';

const heroBg = '/src/assets/images/ecopuja_hero_1781601712633.jpg';

interface HeroProps {
  onGetStarted: () => void;
  onExploreIdeas: () => void;
}

export default function Hero({ onGetStarted, onExploreIdeas }: HeroProps) {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16">
      {/* Background Image with advanced masking & overlays */}
      <div className="absolute inset-0 z-0">
        <img
          src={heroBg}
          alt="EcoPuja Sacred Flowers and Pristine River"
          className="w-full h-full object-cover scale-105 select-none"
          referrerPolicy="no-referrer"
        />
        {/* Soft ecological gradient masks to guarantee perfect light text readability */}
        <div className="absolute inset-0 bg-gradient-to-r from-stone-950/85 via-stone-900/75 to-emerald-950/80" />
        <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-transparent to-stone-950/40" />
        
        {/* Organic floating particles */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,_var(--color-primary-light)_0%,_transparent_20%)] opacity-35" />
      </div>

      {/* Floating Animated Botanical Elements */}
      <div className="absolute top-1/4 left-10 w-16 h-16 opacity-20 pointer-events-none animate-float">
        <Flower className="w-full h-full text-floral-orange" />
      </div>
      <div className="absolute bottom-1/4 right-10 w-20 h-20 opacity-25 pointer-events-none animate-float" style={{ animationDelay: '2s' }}>
        <Flower className="w-full h-full text-floral-yellow" />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
        {/* Intro Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center space-x-2 bg-emerald-500/20 border border-emerald-400/40 px-4 py-1.5 rounded-full text-emerald-300 text-xs font-semibold uppercase tracking-wider mb-8 backdrop-blur-sm shadow-inner"
        >
          <Sparkles className="w-4 h-4 text-floral-amber animate-pulse" />
          <span>Bridging Traditions & Sustainability</span>
        </motion.div>

        {/* Core Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="text-4xl sm:text-5xl md:text-6xl font-extrabold font-display leading-[1.1] tracking-tight mb-6"
        >
          EcoPuja - Transforming <br className="hidden sm:inline" />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-amber-300 to-floral-orange">
            Sacred Flowers
          </span>{' '}
          into Sustainable Products
        </motion.h1>

        {/* Sub-headline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="max-w-3xl mx-auto text-base sm:text-lg md:text-xl text-stone-200 font-medium leading-relaxed mb-10"
        >
          Together let's protect rivers, lakes, and aquatic life by reusing temple flowers responsibly. Join a circular community renewing worship offerings.
        </motion.p>

        {/* Action CTAs */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <button
            id="hero-cta-get-started"
            onClick={onGetStarted}
            className="w-full sm:w-auto px-8 py-4 bg-emerald-500 hover:bg-emerald-600 active:bg-emerald-700 text-white font-bold rounded-2xl flex items-center justify-center space-x-2.5 transition-all duration-300 shadow-lg shadow-emerald-950/40 hover:-translate-y-0.5 cursor-pointer"
          >
            <span>Get Started</span>
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1" />
          </button>

          <button
            id="hero-cta-explore-ideas"
            onClick={onExploreIdeas}
            className="w-full sm:w-auto px-8 py-4 bg-white/10 hover:bg-white/20 active:bg-white/30 text-white font-semibold rounded-2xl border border-white/20 hover:border-white/40 flex items-center justify-center space-x-2 backdrop-blur-sm transition-all duration-300 cursor-pointer"
          >
            <span>Browse Recovery Ideas</span>
            <Flower className="w-5 h-5 text-floral-amber" />
          </button>
        </motion.div>

        {/* Warning Quick Facts Snippet */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.9 }}
          transition={{ duration: 1, delay: 0.6 }}
          className="mt-16 max-w-xl mx-auto p-4 rounded-2xl bg-stone-900/40 border border-stone-800/60 backdrop-blur-md flex items-center justify-center space-x-3 text-xs text-stone-300"
        >
          <ShieldAlert className="w-5 h-5 text-orange-400 shrink-0" />
          <p className="text-left leading-normal">
            <strong>Critical Alert:</strong> Over <span className="text-orange-400 font-bold">8,000,000 tons</span> of toxic floral disposal enters lakes and rivers in India yearly, suffocating bio-creatures.
          </p>
        </motion.div>
      </div>

      {/* Down arrow indicator */}
      <div 
        id="hero-scroll-indicator"
        onClick={onGetStarted}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-10 p-2 rounded-full border border-white/20 bg-black/10 hover:bg-black/30 backdrop-blur-sm cursor-pointer hover:border-emerald-500 hover:text-emerald-400 text-stone-400 transition-all duration-300"
      >
        <ChevronDown className="w-6 h-6 animate-bounce" />
      </div>
    </section>
  );
}

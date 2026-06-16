import { useState, useEffect } from 'react';
import { IMPACT_STATS } from '../data';
import { TrendingDown, Users, Award, ShieldCheck, Scale, Calculator, RefreshCw } from 'lucide-react';
import { motion } from 'motion/react';

export default function Impact() {
  // Animated Counter Values state
  const [counts, setCounts] = useState<{ [key: string]: number }>({
    'stat-discarded': 0,
    'stat-annual': 0,
    'stat-reduction': 0,
    'stat-employment': 0,
  });

  // Simple state for Interactive Waste Calculator
  const [userState, setUserState] = useState({
    sourceType: 'household' as 'household' | 'temple',
    scale: 1, // Number of households or size of temple
    avgWastePerUnit: 1.5, // kg per week for HH, or kg per day for temple
  });

  const [activeStat, setActiveStat] = useState<string>('stat-discarded');

  useEffect(() => {
    // Basic counting animator running when component mounts
    const targets = {
      'stat-discarded': 70,
      'stat-annual': 820000,
      'stat-reduction': 95,
      'stat-employment': 1250,
    };

    const duration = 1500;
    const intervals: NodeJS.Timeout[] = [];

    Object.keys(targets).forEach((key) => {
      const target = targets[key as keyof typeof targets];
      const start = 0;
      const stepTime = Math.max(Math.floor(duration / 50), 15);
      const increment = (target - start) / (duration / stepTime);

      let current = start;

      const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
          clearInterval(timer);
          setCounts((prev) => ({ ...prev, [key]: Math.round(target) }));
        } else {
          setCounts((prev) => ({ ...prev, [key]: Math.round(current) }));
        }
      }, stepTime);

      intervals.push(timer);
    });

    return () => {
      intervals.forEach((timer) => clearInterval(timer));
    };
  }, []);

  const getFormatValue = (id: string, val: number) => {
    if (id === 'stat-discarded') return `${val}%`;
    if (id === 'stat-annual') return `${val.toLocaleString()} Tons`;
    if (id === 'stat-reduction') return `${val}%`;
    if (id === 'stat-employment') return `${val}+`;
    return val.toString();
  };

  // Calculator computations
  const calculatedWaste = userState.sourceType === 'household'
    ? userState.scale * 1.5 * 52 // kg per year
    : userState.scale * 45 * 365; // kg per year

  const carbonOffset = calculatedWaste * 1.2; // organic compost offset estimation
  const potentialAgarbathi = Math.floor(calculatedWaste * 40); // 40 sticks per kg

  return (
    <section id="impact" className="py-24 bg-white relative overflow-hidden">
      {/* Decorative vector meshes */}
      <div className="absolute top-1/2 left-0 w-80 h-80 bg-emerald-500/5 rounded-full filter blur-3xl pointer-events-none" />
      <div className="absolute top-1/4 right-0 w-80 h-80 bg-orange-500/5 rounded-full filter blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-amber-700 text-xs font-bold uppercase tracking-widest bg-amber-100 px-3.5 py-1.5 rounded-full">
            The Circular Metrics
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold font-display tracking-tight text-stone-900 mt-4 mb-4">
            Environmental Impact & Recovery Statistics
          </h2>
          <p className="text-stone-600 text-base sm:text-lg leading-relaxed">
            Measuring the real conversion of waste into wonder. Our metrics represent the massive collective scale achievable when sacred materials are diverted from landfill ecosystems.
          </p>
        </div>

        {/* Dynamic Interactive Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
          {IMPACT_STATS.map((stat) => {
            const isSelected = activeStat === stat.id;
            return (
              <motion.div
                key={stat.id}
                id={`stat-card-${stat.id}`}
                onClick={() => setActiveStat(stat.id)}
                whileHover={{ y: -6, scale: 1.02 }}
                transition={{ duration: 0.2 }}
                className={`p-6 sm:p-8 rounded-3xl border text-left cursor-pointer transition-all duration-300 relative overflow-hidden ${
                  isSelected
                    ? 'border-emerald-500 bg-emerald-50/50 shadow-lg ring-2 ring-emerald-500/20'
                    : 'border-stone-200 bg-stone-50 hover:bg-stone-100/50 hover:border-stone-300'
                }`}
              >
                {/* Visual marker inside selected */}
                {isSelected && (
                  <div className="absolute top-0 right-0 w-12 h-12 bg-emerald-100 rounded-bl-3xl flex items-center justify-center text-emerald-700 font-bold text-xs">
                    ACTIVE
                  </div>
                )}

                <div className="text-3xl sm:text-4xl font-extrabold font-mono text-stone-900 tracking-tight flex items-baseline mb-3">
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-700 to-emerald-500 font-display">
                    {getFormatValue(stat.id, counts[stat.id] || stat.value)}
                  </span>
                </div>

                <h3 className="text-base font-bold text-stone-950 font-display tracking-wide mb-2">
                  {stat.label}
                </h3>
                
                <p className="text-xs text-stone-600 leading-relaxed mb-4">
                  {stat.detail}
                </p>

                {/* Progress bar visual aid */}
                <div className="w-full h-2 bg-stone-200/80 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-emerald-600 transition-all duration-1000 ease-out"
                    style={{
                      width: `${
                        stat.id === 'stat-discarded'
                          ? counts['stat-discarded']
                          : stat.id === 'stat-reduction'
                          ? counts['stat-reduction']
                          : stat.id === 'stat-annual'
                          ? (counts['stat-annual'] / 1000000) * 100
                          : (counts['stat-employment'] / 1500) * 100
                      }%`,
                    }}
                  />
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Dual Layout: Animated Progress Analytics & Interactive Calculator */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-stretch">
          
          {/* Left: Dynamic Visual Chart / Infographics */}
          <div className="bg-stone-50 border border-stone-200/60 p-8 rounded-3xl flex flex-col justify-between shadow-sm relative overflow-hidden">
            <div className="relative z-10">
              <span className="text-xs font-bold text-emerald-800 uppercase tracking-widest font-mono block mb-2">
                Flow Visualizer
              </span>
              <h3 className="text-xl sm:text-2xl font-bold text-stone-900 font-display mb-6">
                Direct Pollution Decline Projections
              </h3>
              
              <p className="text-sm text-stone-600 leading-relaxed mb-8">
                By taking discarded flowers and processing them, the overall direct BOD (Biological Oxygen Demand) and chemical load in municipal rivers decreases exponentially. Observe the visual comparison of untreated vs. recycled impacts.
              </p>

              {/* Advanced Interactive SVGs Progress Dashboard */}
              <div className="space-y-6">
                <div>
                  <div className="flex justify-between text-xs font-bold text-stone-700 mb-2">
                    <span>WITHOUT ECOPUJA (Untreated Sludge)</span>
                    <span className="text-red-600 font-mono">100% Critical Chemical Leach</span>
                  </div>
                  <div className="w-full h-8 bg-stone-200 rounded-xl overflow-hidden relative flex items-center pl-3">
                    <div className="absolute inset-y-0 left-0 bg-red-100 border-r-4 border-red-500 w-full animate-pulse" />
                    <span className="relative z-10 text-[10px] font-bold text-red-800 select-none">SEVERE ECO-DEGRADATION (BOD/COD Spike)</span>
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-xs font-bold text-stone-700 mb-2">
                    <span>WITH ECOPUJA (Active Circular Network)</span>
                    <span className="text-emerald-700 font-mono">Less than 5% Leach Residue</span>
                  </div>
                  <div className="w-full h-8 bg-stone-200 rounded-xl overflow-hidden relative flex items-center">
                    <div className="absolute inset-y-0 left-0 bg-emerald-500 w-[5%] transition-all duration-1000" />
                    <span className="relative z-10 text-[10px] font-bold text-emerald-800 pl-3 select-none">
                      NATURAL RECOVERY ACTIVE (Oxygen Balance Preserved)
                    </span>
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-xs font-bold text-stone-700 mb-2">
                    <span>COMMUNITY EMPLOYMENT GENERATION</span>
                    <span className="text-emerald-700 font-mono">+1,200 Families Empowered</span>
                  </div>
                  <div className="w-full h-8 bg-stone-200 rounded-xl overflow-hidden relative flex items-center">
                    <div className="absolute inset-y-0 left-0 bg-gradient-to-r from-emerald-500 to-teal-500 w-[84%] transition-all duration-1000" />
                    <span className="relative z-10 text-[10px] font-bold text-white pl-3 select-none">
                      DECENTRALIZED WORKER COOPERATIVES ACTIVE
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-stone-200 flex items-center justify-between text-[11px] text-stone-500 font-mono">
              <span>Standard Source: ENVIS Pollution Logs</span>
              <span className="flex items-center gap-1 text-emerald-700">
                <ShieldCheck className="w-4 h-4" /> Eco-Certified
              </span>
            </div>
          </div>

          {/* Right: Interactive Waste and Impact Calculator */}
          <div className="bg-stone-900 text-stone-100 p-8 rounded-3xl flex flex-col justify-between shadow-xl border border-stone-800 relative">
            <div className="absolute top-0 right-0 p-4 shrink-0 text-emerald-400">
              <Calculator className="w-8 h-8 opacity-70" />
            </div>

            <div>
              <div className="mb-6">
                <span className="text-emerald-400 text-xs font-bold font-mono uppercase tracking-widest block mb-1">
                  Eco-Simulator Tool
                </span>
                <h3 className="text-2xl font-bold font-display text-white">
                  My Flower Waste Calculator
                </h3>
                <p className="text-xs text-stone-400 mt-1">
                  Select your contribution type and size to calculate your positive footprint with EcoPuja.
                </p>
              </div>

              {/* Source Type Toggle Buttons */}
              <div className="flex bg-stone-800 p-1.5 rounded-xl mb-6">
                <button
                  id="calc-toggle-household"
                  onClick={() => setUserState({ sourceType: 'household', scale: 1, avgWastePerUnit: 1.5 })}
                  className={`flex-1 py-2 text-xs font-bold rounded-lg transition-all cursor-pointer ${
                    userState.sourceType === 'household'
                      ? 'bg-emerald-500 text-white shadow-md'
                      : 'text-stone-400 hover:text-white'
                  }`}
                >
                  Household / Regular Pooja
                </button>
                <button
                  id="calc-toggle-temple"
                  onClick={() => setUserState({ sourceType: 'temple', scale: 1, avgWastePerUnit: 45 })}
                  className={`flex-1 py-2 text-xs font-bold rounded-lg transition-all cursor-pointer ${
                    userState.sourceType === 'temple'
                      ? 'bg-emerald-500 text-white shadow-md'
                      : 'text-stone-400 hover:text-white'
                  }`}
                >
                  Temple / Places of Worship
                </button>
              </div>

              {/* Scale Input Group */}
              <div className="mb-6 space-y-3">
                <div className="flex justify-between items-center text-xs font-semibold">
                  <span className="text-stone-300">
                    {userState.sourceType === 'household'
                      ? 'How many Households?'
                      : 'Scale of Temple Compound:'}
                  </span>
                  <span className="text-emerald-400 font-mono font-bold text-sm bg-stone-800/80 px-2.5 py-1 rounded-md">
                    {userState.scale}{' '}
                    {userState.sourceType === 'household'
                      ? userState.scale === 1
                        ? 'Household'
                        : 'Households'
                      : userState.scale === 1
                      ? 'Medium Mandir'
                      : 'Large Regional Complex'}
                  </span>
                </div>
                
                <input
                  type="range"
                  id="calc-scale-slider"
                  min="1"
                  max={userState.sourceType === 'household' ? '50' : '10'}
                  value={userState.scale}
                  onChange={(e) => setUserState({ ...userState, scale: parseInt(e.target.value) })}
                  className="w-full accent-emerald-500 h-2 bg-stone-700 rounded-lg cursor-pointer"
                />
                
                <p className="text-[10px] text-stone-500 italic">
                  {userState.sourceType === 'household'
                    ? '*Estimates average 1.5kg waste per week per household worship room.'
                    : '*Estimates average 45kg waste per day for small/medium worship structures.'}
                </p>
              </div>

              {/* Calculator Output Display Card */}
              <div className="bg-stone-800/50 border border-stone-800 p-5 rounded-2xl grid grid-cols-3 gap-4 text-center mt-6">
                <div>
                  <span className="block text-[9px] text-stone-400 font-bold uppercase tracking-wider mb-1">
                    Annual Waste
                  </span>
                  <span className="text-lg font-bold font-mono text-emerald-400">
                    {calculatedWaste.toLocaleString()}
                  </span>
                  <span className="block text-[9px] text-stone-500 font-semibold">kg generated</span>
                </div>
                <div>
                  <span className="block text-[9px] text-stone-400 font-bold uppercase tracking-wider mb-1">
                    CO2 Offset
                  </span>
                  <span className="text-lg font-bold font-mono text-amber-400">
                    {carbonOffset.toFixed(1)}
                  </span>
                  <span className="block text-[9px] text-stone-500 font-semibold">kg organic save</span>
                </div>
                <div>
                  <span className="block text-[9px] text-stone-400 font-bold uppercase tracking-wider mb-1">
                    Incense Sticks
                  </span>
                  <span className="text-lg font-bold font-mono text-teal-400">
                    {potentialAgarbathi.toLocaleString()}
                  </span>
                  <span className="block text-[9px] text-stone-500 font-semibold">handmade pieces</span>
                </div>
              </div>
            </div>

            <div className="mt-8 pt-5 border-t border-stone-800 text-[10px] text-stone-400 flex items-center justify-between font-mono">
              <span className="flex items-center gap-1">
                <RefreshCw className="w-3.5 h-3.5 text-emerald-400 animate-spin-slow" /> Circular Upcycling Model
              </span>
              <span>Based on true compost yields</span>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

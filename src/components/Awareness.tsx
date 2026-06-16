import { AWARENESS_CARDS } from '../data';
import { Droplets, Waves, AlertTriangle, ShieldAlert, BadgeInfo } from 'lucide-react';
import { motion } from 'motion/react';

export default function Awareness() {
  const customIcon = (iconName: string) => {
    switch (iconName) {
      case 'Droplets':
        return <Droplets className="w-10 h-10 text-cyan-600" />;
      case 'Waves':
        return <Waves className="w-10 h-10 text-emerald-600" />;
      default:
        return <AlertTriangle className="w-10 h-10 text-orange-600" />;
    }
  };

  return (
    <section id="awareness" className="py-24 bg-stone-100/50 border-y border-stone-200/40 relative">
      <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/5 rounded-full filter blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-amber-500/5 rounded-full filter blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-emerald-700 text-xs font-bold uppercase tracking-widest bg-emerald-100/80 px-3.5 py-1.5 rounded-full">
            The Ecological Challenge
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold font-display tracking-tight text-stone-900 mt-4 mb-5">
            How Sacred Flowers Inadvertently Harm Nature
          </h2>
          <p className="text-stone-600 text-base sm:text-lg leading-relaxed">
            In our traditions, flowers represent pure offerings. But when millions of tons of flower waste end up discarded in static lakes and running rivers, they trigger a heavy chain of pollution.
          </p>
        </div>

        {/* Dual Card Grid (Rivers vs. Lakes) */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          
          {/* Rivers Block */}
          <motion.div
            id="river-threats-card"
            whileHover={{ y: -5 }}
            transition={{ duration: 0.3 }}
            className={`rounded-3xl border ${AWARENESS_CARDS.rivers.accentColor} p-8 sm:p-10 shadow-lg relative overflow-hidden`}
          >
            <div className="absolute top-0 right-0 w-44 h-44 bg-cyan-100/20 rounded-full filter blur-2xl z-0" />
            
            <div className="relative z-10">
              <div className="flex items-center space-x-4 mb-8">
                <div className={`p-4 rounded-2xl ${AWARENESS_CARDS.rivers.iconColor} shadow-inner`}>
                  {customIcon(AWARENESS_CARDS.rivers.icon)}
                </div>
                <div>
                  <h3 className="text-2xl font-bold font-display text-cyan-950">
                    River Disposals
                  </h3>
                  <span className="text-xs text-cyan-700 font-semibold tracking-wide block">
                    Flowing Water Ecosystem Fragility
                  </span>
                </div>
              </div>

              <div className="space-y-6">
                {AWARENESS_CARDS.rivers.points.map((pt, idx) => (
                  <div key={idx} className="flex gap-4 items-start group">
                    <span className="flex-shrink-0 w-7 h-7 rounded-lg bg-cyan-100 text-cyan-800 text-xs font-bold flex items-center justify-center font-mono mt-0.5">
                      0{idx + 1}
                    </span>
                    <div>
                      <h4 className="font-semibold text-cyan-950 group-hover:text-cyan-700 transition-colors duration-200 text-base">
                        {pt.title}
                      </h4>
                      <p className="text-cyan-900/70 text-sm leading-relaxed mt-1">
                        {pt.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Lakes Block */}
          <motion.div
            id="lake-threats-card"
            whileHover={{ y: -5 }}
            transition={{ duration: 0.3 }}
            className={`rounded-3xl border ${AWARENESS_CARDS.lakes.accentColor} p-8 sm:p-10 shadow-lg relative overflow-hidden`}
          >
            <div className="absolute top-0 right-0 w-44 h-44 bg-emerald-100/20 rounded-full filter blur-2xl z-0" />

            <div className="relative z-10">
              <div className="flex items-center space-x-4 mb-8">
                <div className={`p-4 rounded-2xl ${AWARENESS_CARDS.lakes.iconColor} shadow-inner`}>
                  {customIcon(AWARENESS_CARDS.lakes.icon)}
                </div>
                <div>
                  <h3 className="text-2xl font-bold font-display text-emerald-950">
                    Lake Disposals
                  </h3>
                  <span className="text-xs text-emerald-700 font-semibold tracking-wide block">
                    Standing Water Ecosystem Fragility
                  </span>
                </div>
              </div>

              <div className="space-y-6">
                {AWARENESS_CARDS.lakes.points.map((pt, idx) => (
                  <div key={idx} className="flex gap-4 items-start group">
                    <span className="flex-shrink-0 w-7 h-7 rounded-lg bg-emerald-100 text-emerald-800 text-xs font-bold flex items-center justify-center font-mono mt-0.5">
                      0{idx + 1}
                    </span>
                    <div>
                      <h4 className="font-semibold text-emerald-950 group-hover:text-emerald-700 transition-colors duration-200 text-base">
                        {pt.title}
                      </h4>
                      <p className="text-emerald-900/70 text-sm leading-relaxed mt-1">
                        {pt.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

        </div>

        {/* Warning Callout Footer */}
        <div className="mt-16 bg-amber-50 border border-amber-200/60 rounded-2xl p-6 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center space-x-4">
            <span className="p-3 bg-amber-100 rounded-xl text-amber-700 shrink-0">
              <ShieldAlert className="w-6 h-6 animate-pulse" />
            </span>
            <div>
              <h4 className="font-bold text-amber-950 text-sm">Did you know? Pesticides stay active inside the water!</h4>
              <p className="text-amber-900/70 text-xs mt-0.5 leading-relaxed">
                Worship flowers originate from heavy pesticide farming. Dumping flowers into pure water leaches heavy chemical agents that remain active for years, degrading rural water supply.
              </p>
            </div>
          </div>
          <div className="text-amber-800 text-xs font-semibold bg-amber-100 px-4 py-2 rounded-xl shrink-0 border border-amber-200">
            Target: Zero Flower Dumping
          </div>
        </div>
      </div>
    </section>
  );
}

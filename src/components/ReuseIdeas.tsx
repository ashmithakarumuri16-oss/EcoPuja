import { useState } from 'react';
import { REUSE_IDEAS } from '../data';
import { ReuseIdea } from '../types';
import { X, CheckCircle, Flame, Star, BookOpen, Sparkles, Heart } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function ReuseIdeas() {
  const [selectedIdea, setSelectedIdea] = useState<ReuseIdea | null>(null);

  const handleLearnMore = (idea: ReuseIdea) => {
    setSelectedIdea(idea);
  };

  const handleCloseModal = () => {
    setSelectedIdea(null);
  };

  return (
    <section id="ideas" className="py-24 bg-stone-50 border-b border-stone-200/50 relative">
      <div className="absolute top-1/3 left-10 w-44 h-44 bg-floral-rose/5 rounded-full filter blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/3 right-10 w-44 h-44 bg-floral-orange/5 rounded-full filter blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-emerald-700 text-xs font-bold uppercase tracking-widest bg-emerald-100 px-3.5 py-1.5 rounded-full">
            The Circular Playbook
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold font-display tracking-tight text-stone-900 mt-4 mb-4">
            How Sacred Flowers Can Be Reused
          </h2>
          <p className="text-stone-600 text-base sm:text-lg leading-relaxed">
            By shifting from disposal to creative reclamation, these eight beautiful pathways breathe new medicinal, decorative, and functional life into daily devotional waste.
          </p>
        </div>

        {/* Ideas Responsive Grid Layout (Eight Cards) */}
        <div id="ideas-cards-grid" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {REUSE_IDEAS.map((idea) => (
            <motion.div
              key={idea.id}
              id={`idea-card-${idea.id}`}
              whileHover={{ y: -8 }}
              className="bg-white border border-stone-200/60 rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                {/* Product Image */}
                <div className="relative h-52 w-full overflow-hidden bg-stone-100 group">
                  <img
                    src={idea.imageUrl}
                    alt={idea.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    referrerPolicy="no-referrer"
                  />
                  {/* Score badge overlay */}
                  <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-md px-2.5 py-1.5 rounded-xl border border-stone-100 text-[10px] font-bold text-stone-900 flex items-center gap-1 shadow-sm">
                    <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
                    <span>Eco Rank {idea.impactScore}/10</span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <h3 className="text-lg font-bold text-stone-950 font-display mb-2 group-hover:text-emerald-700 transition-colors">
                    {idea.title}
                  </h3>
                  <p className="text-xs text-stone-500 italic font-medium leading-relaxed mb-3">
                    {idea.tagline}
                  </p>
                  <p className="text-xs text-stone-600 leading-relaxed mb-4">
                    {idea.description}
                  </p>
                </div>
              </div>

              {/* Action */}
              <div className="px-6 pb-6 pt-2 border-t border-stone-100">
                <button
                  id={`btn-learn-more-${idea.id}`}
                  onClick={() => handleLearnMore(idea)}
                  className="w-full py-2.5 bg-emerald-50 hover:bg-emerald-600 text-emerald-800 hover:text-white font-bold rounded-xl text-xs transition-all duration-300 flex items-center justify-center space-x-1.5 px-4 cursor-pointer border border-emerald-100 hover:border-emerald-600"
                >
                  <BookOpen className="w-3.5 h-3.5" />
                  <span>Learn Manufacturing Process</span>
                </button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Step-by-Step Flow Overlay Modal */}
        <AnimatePresence>
          {selectedIdea && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
              {/* Dark backdrop */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.6 }}
                exit={{ opacity: 0 }}
                onClick={handleCloseModal}
                className="absolute inset-0 bg-stone-950"
              />

              {/* Modal Body */}
              <motion.div
                id="idea-detail-modal"
                initial={{ scale: 0.95, opacity: 0, y: 20 }}
                animate={{ scale: 1, opacity: 1, y: 0 }}
                exit={{ scale: 0.95, opacity: 0, y: 20 }}
                transition={{ type: 'spring', duration: 0.5 }}
                className="relative bg-white rounded-3xl w-full max-w-3xl max-h-[85vh] overflow-y-auto shadow-2xl z-10 border border-stone-100"
              >
                {/* Hero banner inside modal */}
                <div className="relative h-60 w-full bg-stone-900">
                  <img
                    src={selectedIdea.imageUrl}
                    alt={selectedIdea.title}
                    className="w-full h-full object-cover opacity-80"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-stone-900/40 to-stone-950/50" />
                  
                  <button
                    id="modal-close-btn"
                    onClick={handleCloseModal}
                    className="absolute top-4 right-4 bg-white/20 hover:bg-white/40 text-white rounded-full p-2 backdrop-blur-md border border-white/20 transition-all cursor-pointer"
                    aria-label="Close modal"
                  >
                    <X className="w-5 h-5" />
                  </button>

                  <div className="absolute bottom-6 left-6 right-6 text-white text-left">
                    <span className="text-[10px] bg-emerald-500 font-bold uppercase tracking-widest px-2.5 py-1 rounded-md mb-2 inline-block">
                      Recycling Guide
                    </span>
                    <h3 className="text-2xl sm:text-3xl font-extrabold font-display">
                      {selectedIdea.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-stone-200 mt-1 italic font-medium">
                      {selectedIdea.tagline}
                    </p>
                  </div>
                </div>

                {/* Information Layout */}
                <div className="p-6 sm:p-8 text-left">
                  
                  {/* Detailed Description */}
                  <div className="mb-8">
                    <h4 className="text-xs font-bold uppercase tracking-wider text-stone-400 mb-2">
                      Overview & Principle
                    </h4>
                    <p className="text-stone-700 text-sm leading-relaxed">
                      {selectedIdea.extendedDescription}
                    </p>
                  </div>

                  {/* Two Column details: Steps on left, Benefits on right */}
                  <div className="grid grid-cols-1 md:grid-cols-5 gap-8">
                    
                    {/* Steps List */}
                    <div className="md:col-span-3">
                      <h4 className="text-xs font-bold uppercase tracking-wider text-stone-400 mb-4 flex items-center gap-1.5">
                        <Sparkles className="w-4 h-4 text-emerald-600" />
                        Manufacturing Methodology
                      </h4>

                      <div className="space-y-4">
                        {selectedIdea.steps.map((step, idx) => (
                          <div key={idx} className="flex gap-3">
                            <span className="flex-shrink-0 w-6 h-6 rounded-full bg-emerald-50 border border-emerald-100 text-emerald-800 text-[10px] font-bold flex items-center justify-center font-mono">
                              {idx + 1}
                            </span>
                            <p className="text-stone-700 text-xs leading-relaxed mt-0.5">
                              {step}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Benefits List */}
                    <div className="md:col-span-2">
                      <div className="bg-stone-50 border border-stone-200/50 p-5 rounded-2xl">
                        <h4 className="text-xs font-bold uppercase tracking-wider text-emerald-800 mb-4 flex items-center gap-1.5">
                          <Heart className="w-4 h-4" />
                          Key Eco-Benefits
                        </h4>

                        <div className="space-y-3">
                          {selectedIdea.benefits.map((benefit, idx) => (
                            <div key={idx} className="flex gap-2.5 items-start">
                              <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5 animate-pulse" />
                              <p className="text-stone-700 text-xs leading-normal">
                                {benefit}
                              </p>
                            </div>
                          ))}
                        </div>

                        {/* Impact Level Gauge */}
                        <div className="mt-6 pt-5 border-t border-stone-200">
                          <span className="block text-[10px] font-bold text-stone-400 uppercase mb-2">
                            Sustainability Index
                          </span>
                          <div className="flex justify-between items-center text-xs font-bold text-stone-800 mb-1.5">
                            <span>Ecological Feasibility</span>
                            <span>{selectedIdea.impactScore * 10}%</span>
                          </div>
                          <div className="w-full h-1.5 bg-stone-200 rounded-full overflow-hidden">
                            <div
                              className="h-full bg-gradient-to-r from-emerald-500 to-teal-500 rounded-full"
                              style={{ width: `${selectedIdea.impactScore * 10}%` }}
                            />
                          </div>
                        </div>
                      </div>
                    </div>

                  </div>
                </div>

                {/* Footer Modal Controls */}
                <div className="px-6 py-4 bg-stone-50 border-t border-stone-100 flex justify-end">
                  <button
                    id="btn-close-modal-bottom"
                    onClick={handleCloseModal}
                    className="px-5 py-2 bg-stone-900 text-stone-100 font-bold rounded-xl text-xs hover:bg-stone-800 cursor-pointer"
                  >
                    Got it, Close Guide
                  </button>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}

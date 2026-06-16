import { useState, FormEvent } from 'react';
import { Target, Eye, Mail, Phone, MapPin, Globe, Sparkles, MessageSquareCode, Send, ArrowUpRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface AboutContactProps {
  onSendMessage: (msg: { name: string; email: string; message: string }) => void;
}

export default function AboutContact({ onSendMessage }: AboutContactProps) {
  // Contact Form States
  const [form, setForm] = useState({
    name: '',
    email: '',
    message: '',
  });

  const [success, setSuccess] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) {
      alert('Please fill out all contact fields.');
      return;
    }

    onSendMessage({
      name: form.name,
      email: form.email,
      message: form.message,
    });

    setSuccess(true);
    setForm({ name: '', email: '', message: '' });
  };

  return (
    <div id="about-contact-block" className="relative">
      
      {/* ----------------- About Section ----------------- */}
      <section id="about" className="py-24 bg-stone-50 border-b border-stone-200/50 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            
            {/* Visual illustrative panel */}
            <div className="text-left space-y-6">
              <span className="text-emerald-700 text-xs font-bold uppercase tracking-widest bg-emerald-100 px-3.5 py-1.5 rounded-full inline-block">
                Who We Are
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold font-display tracking-tight text-stone-900 leading-tight">
                About the EcoPuja Initiative
              </h2>
              
              <p className="text-stone-600 text-sm leading-relaxed sm:text-base">
                EcoPuja is a circular community initiative that bridges regional temples, domestic households, and certified eco-friendly vendors to reduce bulk flower waste waterborne pollution. 
              </p>
              
              <p className="text-stone-600 text-sm leading-relaxed">
                By organizing daily flower segregations, setting up cooperative collection pathways, and teaching standard upcycling recipes, we prevent sacred residual blooms from clogging major rivers, converting local worship trash into chemical-free organic gold.
              </p>

              <div className="pt-4 border-t border-stone-200 grid grid-cols-2 gap-6">
                <div>
                  <h4 className="text-xl font-bold text-emerald-800 font-display">12 Tons +</h4>
                  <p className="text-stone-500 text-xs mt-0.5">Disposal diverted monthly</p>
                </div>
                <div>
                  <h4 className="text-xl font-bold text-emerald-800 font-display">400 +</h4>
                  <p className="text-stone-500 text-xs mt-0.5">Active households registered</p>
                </div>
              </div>
            </div>

            {/* Mission & Vision Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              
              {/* Mission Card */}
              <motion.div
                id="mission-card"
                whileHover={{ y: -5 }}
                className="bg-white border border-stone-200/60 p-8 rounded-3xl shadow-sm text-left flex flex-col justify-between"
              >
                <div>
                  <div className="w-12 h-12 bg-emerald-100 rounded-2xl flex items-center justify-center text-emerald-700 mb-6">
                    <Target className="w-6 h-6" />
                  </div>
                  <h3 className="text-lg font-bold font-display text-stone-900 mb-2">Our Mission</h3>
                  <p className="text-emerald-800 font-medium text-xs italic mb-4 leading-relaxed">
                    "Protect nature while preserving traditions."
                  </p>
                  <p className="text-stone-500 text-xs leading-relaxed">
                    By making flower recycling easy, we empower believers to perform pujas fully while fully conserving river ecosystems.
                  </p>
                </div>
              </motion.div>

              {/* Vision Card */}
              <motion.div
                id="vision-card"
                whileHover={{ y: -5 }}
                className="bg-white border border-stone-200/60 p-8 rounded-3xl shadow-sm text-left flex flex-col justify-between"
              >
                <div>
                  <div className="w-12 h-12 bg-amber-100 rounded-2xl flex items-center justify-center text-amber-700 mb-6">
                    <Eye className="w-6 h-6" />
                  </div>
                  <h3 className="text-lg font-bold font-display text-stone-900 mb-2">Our Vision</h3>
                  <p className="text-amber-800 font-medium text-xs italic mb-4 leading-relaxed">
                    "A future where every sacred flower gets a second life."
                  </p>
                  <p className="text-stone-500 text-xs leading-relaxed">
                    We aim to build zero-floral-waste municipalities across the country, protecting water lines of national spiritual hotspots.
                  </p>
                </div>
              </motion.div>

            </div>

          </div>

        </div>
      </section>

      {/* ----------------- Contact Section ----------------- */}
      <section id="contact" className="py-24 bg-white relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
            
            {/* Contact Details Panel */}
            <div className="lg:col-span-5 text-left flex flex-col justify-between">
              <div>
                <span className="text-emerald-700 text-xs font-bold uppercase tracking-widest bg-emerald-100 px-3 py-1 rounded-full inline-block mb-4">
                  Get in Touch
                </span>
                <h2 className="text-3xl sm:text-4xl font-extrabold font-display tracking-tight text-stone-900 mb-6 font-display">
                  Let's Collaborate for Cleaner Rivers
                </h2>
                <p className="text-stone-600 text-sm leading-relaxed mb-10">
                  Have inquiries, suggestion guides, or want to sponsor free flower-bins inside your housing complex? Write us a line or call our local command office directly, and our coordinators will reach out.
                </p>

                {/* Direct info cards */}
                <div className="space-y-6">
                  <div className="flex gap-4">
                    <span className="p-3 bg-stone-100 rounded-2xl text-stone-600 shrink-0">
                      <Phone className="w-5 h-5" />
                    </span>
                    <div>
                      <h4 className="font-bold text-stone-900 text-sm">Direct Phone Line</h4>
                      <p className="text-stone-500 text-xs mt-0.5">+91 98765 00987</p>
                      <p className="text-stone-400 text-[10px] italic">Mon-Sat, 9AM to 6PM</p>
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <span className="p-3 bg-stone-100 rounded-2xl text-stone-600 shrink-0">
                      <Mail className="w-5 h-5" />
                    </span>
                    <div>
                      <h4 className="font-bold text-stone-900 text-sm">Central email support</h4>
                      <p className="text-stone-500 text-xs mt-0.5">hello@ecopuja.org</p>
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <span className="p-3 bg-stone-100 rounded-2xl text-stone-600 shrink-0">
                      <MapPin className="w-5 h-5" />
                    </span>
                    <div>
                      <h4 className="font-bold text-stone-900 text-sm">Main Office</h4>
                      <p className="text-stone-500 text-xs mt-0.5">303, Shanti Niketan Block, Bengaluru, KA - 560001</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Social Media Links with customized Icons */}
              <div className="pt-8 lg:pt-0">
                <h4 className="text-xs font-bold uppercase text-stone-400 tracking-wider mb-3">
                  Follow the Flower Journey
                </h4>
                <div className="flex gap-3">
                  {['Twitter', 'Instagram', 'LinkedIn', 'YouTube'].map((social) => (
                    <a
                      key={social}
                      href={`https://${social.toLowerCase()}.com/ecopuja`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-3 py-1.5 bg-stone-50 hover:bg-emerald-50 text-stone-600 hover:text-emerald-700 border border-stone-200 hover:border-emerald-200 text-xs font-semibold rounded-xl transition-all duration-300 flex items-center gap-1 cursor-pointer"
                    >
                      <span>{social}</span>
                      <ArrowUpRight className="w-3 h-3 text-stone-400" />
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {/* Interactive Contact Form Panel */}
            <div className="lg:col-span-7">
              <div className="bg-stone-50 border border-stone-200/60 p-8 sm:p-10 rounded-3xl shadow-sm relative overflow-hidden h-full">
                
                <AnimatePresence mode="wait">
                  {!success ? (
                    <motion.form
                      id="contact-form"
                      onSubmit={handleSubmit}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="space-y-6 text-left"
                    >
                      <div className="flex items-center space-x-3 mb-2">
                        <MessageSquareCode className="w-6 h-6 text-emerald-600" />
                        <h3 className="text-lg font-bold font-display text-stone-900">Send an Inquiry Message</h3>
                      </div>

                      {/* Name input */}
                      <div className="flex flex-col gap-1.5">
                        <label className="text-xs font-bold text-stone-700 uppercase tracking-wide">
                          Your Name <span className="text-red-500">*</span>
                        </label>
                        <input
                          type="text"
                          id="contact-input-name"
                          required
                          placeholder="e.g. Ashmitha K."
                          value={form.name}
                          onChange={(e) => setForm({ ...form, name: e.target.value })}
                          className="bg-white border border-stone-200 focus:border-emerald-500 rounded-xl px-4 py-3 text-sm focus:outline-none transition-all duration-200"
                        />
                      </div>

                      {/* Email input */}
                      <div className="flex flex-col gap-1.5">
                        <label className="text-xs font-bold text-stone-700 uppercase tracking-wide">
                          Your Email Address <span className="text-red-500">*</span>
                        </label>
                        <input
                          type="email"
                          id="contact-input-email"
                          required
                          placeholder="e.g. ashmitha@gmail.com"
                          value={form.email}
                          onChange={(e) => setForm({ ...form, email: e.target.value })}
                          className="bg-white border border-stone-200 focus:border-emerald-500 rounded-xl px-4 py-3 text-sm focus:outline-none transition-all duration-200"
                        />
                      </div>

                      {/* Message body input */}
                      <div className="flex flex-col gap-1.5">
                        <label className="text-xs font-bold text-stone-700 uppercase tracking-wide">
                          Your Inquiry Message <span className="text-red-500">*</span>
                        </label>
                        <textarea
                          id="contact-input-message"
                          required
                          rows={4}
                          placeholder="Tell us what you have in mind..."
                          value={form.message}
                          onChange={(e) => setForm({ ...form, message: e.target.value })}
                          className="bg-white border border-stone-200 focus:border-emerald-500 rounded-xl px-4 py-3 text-sm focus:outline-none transition-all duration-200 resize-none"
                        />
                      </div>

                      <button
                        type="submit"
                        id="contact-form-submit-btn"
                        className="w-full py-4 bg-emerald-700 hover:bg-emerald-800 text-white font-bold rounded-2xl transition-all duration-300 shadow-md hover:-translate-y-0.5 cursor-pointer flex items-center justify-center gap-2"
                      >
                        <Send className="w-4 h-4" />
                        <span>Send Message</span>
                      </button>
                    </motion.form>
                  ) : (
                    <motion.div
                      key="contact-success"
                      initial={{ scale: 0.95, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      className="py-12 text-center flex flex-col justify-center items-center h-full"
                    >
                      <div className="w-16 h-16 bg-emerald-100 text-emerald-700 rounded-full flex items-center justify-center mb-6">
                        <Sparkles className="w-8 h-8 animate-bounce text-emerald-600" />
                      </div>
                      <h3 className="text-2xl font-bold font-display text-stone-900 mb-3">
                        Thank you for contacting EcoPuja.
                      </h3>
                      <p className="text-sm text-stone-600 max-w-sm mx-auto mb-8 leading-relaxed">
                        Message sent! Our central team will review your inquiry and respond to your email back within 48 business hours.
                      </p>
                      <button
                        id="btn-contact-reset"
                        onClick={() => setSuccess(false)}
                        className="px-6 py-2.5 bg-emerald-700 text-white font-bold rounded-xl text-xs hover:bg-emerald-800 transition-colors cursor-pointer"
                      >
                        Send Another Message
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>

              </div>
            </div>

          </div>

        </div>
      </section>

    </div>
  );
}

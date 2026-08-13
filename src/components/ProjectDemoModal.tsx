import React, { useState } from 'react';
import { Project } from '../types';
import { X, ExternalLink, ShoppingBag, Check, Users, Calendar, HeartHandshake, Home, Sparkles, PhoneCall } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';

interface ProjectDemoModalProps {
  project: Project | null;
  onClose: () => void;
}

export const ProjectDemoModal: React.FC<ProjectDemoModalProps> = ({ project, onClose }) => {
  if (!project) return null;

  // Favic Fashion Demo State
  const [selectedCategory, setSelectedCategory] = useState<'All' | 'Men' | 'Women' | 'Kids'>('All');
  const [cartCount, setCartCount] = useState(2);
  const [cartOpen, setCartOpen] = useState(false);

  // Event Centre Demo State
  const [eventGuestCount, setEventGuestCount] = useState(150);
  const [selectedPackage, setSelectedPackage] = useState<'Standard' | 'Premium' | 'VIP'>('Premium');

  const favicProducts = [
    { id: 1, name: 'Family Matching Casual Set', category: 'Kids', price: '₦24,500', rating: '4.9', emoji: '👕' },
    { id: 2, name: 'Executive Velvet Blazer', category: 'Men', price: '₦45,000', rating: '5.0', emoji: '🧥' },
    { id: 3, name: 'Floral Summer Dress', category: 'Women', price: '₦32,000', rating: '4.8', emoji: '👗' },
    { id: 4, name: 'Kids Organic Cotton Duo', category: 'Kids', price: '₦18,500', rating: '4.7', emoji: '👔' },
  ];

  const filteredFavicProducts = selectedCategory === 'All'
    ? favicProducts
    : favicProducts.filter(p => p.category === selectedCategory);

  const projectTitle = project.title || (project as any).name || 'Portfolio Showcase';

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-slate-950/90 backdrop-blur-lg animate-in fade-in duration-200 overflow-y-auto">
      <div className="bg-slate-900 border border-white/15 rounded-2xl max-w-4xl w-full my-auto overflow-hidden shadow-2xl relative flex flex-col max-h-[90vh]">
        
        {/* Modal Top Navigation Bar */}
        <div className="bg-slate-950 px-6 py-4 border-b border-white/10 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-3">
            <span className="px-2.5 py-1 rounded bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 font-mono text-xs uppercase font-bold">
              {project.status || 'Portfolio Project'}
            </span>
            <h3 className="font-display font-bold text-white text-lg truncate">
              {projectTitle}
            </h3>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl bg-white/5 text-slate-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
            aria-label="Close Modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body / Demo Interface */}
        <div className="p-6 overflow-y-auto space-y-6">
          
          {/* Disclaimer Banner */}
          <div className="p-3.5 rounded-xl bg-amber-500/10 border border-amber-500/20 text-amber-300 text-xs flex items-center justify-between">
            <span>
              💡 <strong>Portfolio Project Demo:</strong> This is a concept prototype designed to showcase modern layouts, responsive navigation, and user conversion flows.
            </span>
          </div>

          {/* FAVIC FASHION INTERACTIVE DEMO */}
          {project.id === 'favic-fashion' && (
            <div className="bg-slate-950 border border-white/10 rounded-xl overflow-hidden p-4 sm:p-6">
              
              {/* E-commerce Store Header */}
              <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-white/10 mb-6">
                <div>
                  <h4 className="font-display font-extrabold text-2xl text-white tracking-wider">
                    FAVIC <span className="text-emerald-400 font-normal text-sm">FASHION BRAND</span>
                  </h4>
                  <p className="text-xs text-slate-400">Family Apparel &amp; Lifestyle Store Concept</p>
                </div>

                <div className="flex items-center gap-3">
                  <button
                    onClick={() => setCartOpen(!cartOpen)}
                    className="relative px-3.5 py-2 rounded-lg bg-emerald-500 text-slate-950 font-bold text-xs flex items-center gap-2 hover:bg-emerald-400 transition-colors cursor-pointer"
                  >
                    <ShoppingBag className="w-4 h-4" />
                    <span>Cart ({cartCount})</span>
                  </button>
                </div>
              </div>

              {/* Categories Navigation */}
              <div className="flex items-center gap-2 mb-6 overflow-x-auto pb-2">
                {(['All', 'Men', 'Women', 'Kids'] as const).map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-colors shrink-0 ${
                      selectedCategory === cat
                        ? 'bg-white text-slate-950'
                        : 'bg-white/5 text-slate-400 hover:text-white'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              {/* E-commerce Products Showcase Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {filteredFavicProducts.map((p) => (
                  <div key={p.id} className="bg-slate-900 border border-white/10 rounded-xl p-3.5 flex flex-col justify-between">
                    <div>
                      <div className="h-28 bg-slate-950 rounded-lg flex items-center justify-center text-4xl mb-3 border border-white/5 relative">
                        <span>{p.emoji}</span>
                        <span className="absolute top-2 right-2 text-[10px] bg-slate-800 text-slate-300 px-2 py-0.5 rounded font-mono">
                          ★ {p.rating}
                        </span>
                      </div>
                      <span className="text-[10px] text-emerald-400 uppercase font-mono tracking-wider font-bold">
                        {p.category}
                      </span>
                      <h5 className="font-bold text-xs text-white mt-1 mb-2 line-clamp-1">{p.name}</h5>
                    </div>
                    <div className="flex items-center justify-between pt-2 border-t border-white/5">
                      <span className="text-xs font-bold text-slate-200">{p.price}</span>
                      <button
                        onClick={() => setCartCount(cartCount + 1)}
                        className="p-1.5 rounded bg-emerald-500/20 text-emerald-400 hover:bg-emerald-500 hover:text-slate-950 transition-colors text-xs font-bold cursor-pointer"
                        title="Add to Cart"
                      >
                        + Add
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              {/* Shopping Cart Drawer Preview */}
              {cartOpen && (
                <div className="mt-6 p-4 rounded-xl bg-slate-900 border border-emerald-500/30 text-xs">
                  <div className="flex items-center justify-between mb-3">
                    <span className="font-bold text-white text-sm">Shopping Cart Summary</span>
                    <button onClick={() => setCartOpen(false)} className="text-slate-400 hover:text-white">✕</button>
                  </div>
                  <div className="space-y-2 mb-3">
                    <div className="flex justify-between text-slate-300">
                      <span>Favic Velvet Blazer (Qty 1)</span>
                      <span>₦45,000</span>
                    </div>
                    <div className="flex justify-between text-slate-300">
                      <span>Family Casual Set (Qty 1)</span>
                      <span>₦24,500</span>
                    </div>
                  </div>
                  <div className="pt-2 border-t border-white/10 flex justify-between font-bold text-emerald-400">
                    <span>Total Estimated:</span>
                    <span>₦69,500</span>
                  </div>
                  <a
                    href={`https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent('Hello G SENT, I would like an e-commerce website similar to Favic Fashion.')}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 w-full py-2 bg-emerald-500 text-slate-950 font-bold rounded-lg text-center block"
                  >
                    Order Similar E-commerce Store
                  </a>
                </div>
              )}
            </div>
          )}

          {/* EVENT CENTRE DEMO */}
          {project.id === 'event-centre' && (
            <div className="bg-slate-950 border border-white/10 rounded-xl p-6 space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-white/10">
                <div>
                  <h4 className="font-display font-extrabold text-2xl text-white">
                    GRAND OAK EVENT PALACE
                  </h4>
                  <p className="text-xs text-slate-400">Luxury Venue Hall &amp; Reception Centre Concept</p>
                </div>
                <span className="text-xs font-mono bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-3 py-1 rounded-full">
                  Capacity: Up to 500 Guests
                </span>
              </div>

              {/* Interactive Booking Calculator Concept */}
              <div className="bg-slate-900 border border-white/10 rounded-xl p-4 sm:p-5">
                <h5 className="font-bold text-sm text-white mb-3 flex items-center gap-2">
                  <Users className="w-4 h-4 text-emerald-400" />
                  <span>Instant Venue Estimate Calculator</span>
                </h5>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                  <div>
                    <label className="text-xs text-slate-400 block mb-1">Expected Guests: {eventGuestCount}</label>
                    <input
                      type="range"
                      min="50"
                      max="500"
                      step="25"
                      value={eventGuestCount}
                      onChange={(e) => setEventGuestCount(Number(e.target.value))}
                      className="w-full accent-emerald-500 cursor-pointer"
                    />
                  </div>

                  <div>
                    <label className="text-xs text-slate-400 block mb-1">Package Tier</label>
                    <div className="flex gap-2">
                      {(['Standard', 'Premium', 'VIP'] as const).map((pkg) => (
                        <button
                          key={pkg}
                          onClick={() => setSelectedPackage(pkg)}
                          className={`flex-1 py-1.5 rounded text-xs font-semibold ${
                            selectedPackage === pkg ? 'bg-emerald-500 text-slate-950' : 'bg-slate-800 text-slate-300'
                          }`}
                        >
                          {pkg}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="pt-3 border-t border-white/10 flex items-center justify-between text-xs">
                  <span className="text-slate-400">Estimated Venue Hall Rate:</span>
                  <span className="font-bold text-emerald-400 text-sm">
                    ₦{selectedPackage === 'Standard' ? (eventGuestCount * 1200).toLocaleString() : selectedPackage === 'Premium' ? (eventGuestCount * 1800).toLocaleString() : (eventGuestCount * 2500).toLocaleString()}
                  </span>
                </div>
              </div>
            </div>
          )}

          {/* MIDE AESTHETICS DEMO */}
          {project.id === 'mide-aesthetics' && (
            <div className="bg-slate-950 border border-white/10 rounded-xl p-6 space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-white/10">
                <div>
                  <h4 className="font-display font-extrabold text-2xl text-white">
                    MIDE AESTHETICS STUDIO
                  </h4>
                  <p className="text-xs text-slate-400">Skincare, Laser Therapy &amp; Wellness Spa</p>
                </div>
                <span className="text-xs font-mono bg-rose-500/10 text-rose-300 border border-rose-500/20 px-3 py-1 rounded-full">
                  By Appointment Only
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="bg-slate-900 border border-white/10 p-3.5 rounded-xl">
                  <span className="text-xs text-rose-400 font-bold">Deep Hydration Facial</span>
                  <p className="text-[11px] text-slate-400 mt-1">Exfoliation, hyaluronic infusion &amp; LED therapy.</p>
                  <span className="text-xs font-mono font-bold text-white mt-2 block">₦35,000</span>
                </div>
                <div className="bg-slate-900 border border-white/10 p-3.5 rounded-xl">
                  <span className="text-xs text-rose-400 font-bold">Skin Rejuvenation Peel</span>
                  <p className="text-[11px] text-slate-400 mt-1">Chemical peel targeting hyperpigmentation.</p>
                  <span className="text-xs font-mono font-bold text-white mt-2 block">₦45,000</span>
                </div>
                <div className="bg-slate-900 border border-white/10 p-3.5 rounded-xl">
                  <span className="text-xs text-rose-400 font-bold">Full Body Polish &amp; Massage</span>
                  <p className="text-[11px] text-slate-400 mt-1">Organic botanical scrub with aromatherapeutic massage.</p>
                  <span className="text-xs font-mono font-bold text-white mt-2 block">₦55,000</span>
                </div>
              </div>
            </div>
          )}

          {/* G&G HOMES DEMO */}
          {project.id === 'g-and-g-homes' && (
            <div className="bg-slate-950 border border-white/10 rounded-xl p-6 space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-white/10">
                <div>
                  <h4 className="font-display font-extrabold text-2xl text-white">
                    G&amp;G REAL ESTATE &amp; HOMES
                  </h4>
                  <p className="text-xs text-slate-400">Luxury Residential Property Showcase</p>
                </div>
                <span className="text-xs font-mono bg-blue-500/10 text-blue-300 border border-blue-500/20 px-3 py-1 rounded-full">
                  Verified Properties
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="bg-slate-900 border border-white/10 p-4 rounded-xl flex flex-col justify-between">
                  <div>
                    <span className="text-xs text-blue-400 font-bold">4-Bedroom Fully Detached Duplex</span>
                    <p className="text-xs text-slate-300 mt-1">Lekki Phase 1 • Swimming Pool • Smart Automation</p>
                  </div>
                  <div className="mt-3 pt-2 border-t border-white/5 flex justify-between items-center text-xs">
                    <span className="font-bold text-white">₦220,000,000</span>
                    <span className="text-emerald-400">Available</span>
                  </div>
                </div>

                <div className="bg-slate-900 border border-white/10 p-4 rounded-xl flex flex-col justify-between">
                  <div>
                    <span className="text-xs text-blue-400 font-bold">3-Bedroom Luxury Apartment</span>
                    <p className="text-xs text-slate-300 mt-1">Ikoyi • Ocean View • 24/7 Power Security</p>
                  </div>
                  <div className="mt-3 pt-2 border-t border-white/5 flex justify-between items-center text-xs">
                    <span className="font-bold text-white">₦165,000,000</span>
                    <span className="text-emerald-400">Available</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Features Breakdown */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">
              Key Features Built in this Concept:
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {project.features.map((feat, i) => (
                <div key={i} className="flex items-center gap-2 text-xs text-slate-200 bg-slate-950/60 p-2.5 rounded-lg border border-white/5">
                  <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                  <span>{feat}</span>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* Modal Footer */}
        <div className="bg-slate-950 px-6 py-4 border-t border-white/10 flex items-center justify-between shrink-0">
          <span className="text-xs text-slate-400 hidden sm:inline">
            Need a similar website for your business?
          </span>
          <div className="flex items-center gap-3 w-full sm:w-auto justify-end">
            <button
              onClick={onClose}
              className="px-4 py-2 rounded-xl bg-slate-800 text-slate-300 text-xs font-semibold hover:bg-slate-700 transition-colors cursor-pointer"
            >
              Close
            </button>
            <a
              href={`https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(`Hello G SENT, I saw your ${projectTitle} project on your portfolio website and would like a similar build for my business.`)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-2 rounded-xl bg-emerald-500 text-slate-950 font-bold text-xs hover:bg-emerald-400 transition-colors flex items-center gap-1.5"
            >
              <span>Order Similar Site</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

      </div>
    </div>
  );
};

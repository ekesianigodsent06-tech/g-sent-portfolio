import React, { useState } from 'react';
import { PRICING_TIERS } from '../data/portfolioData';
import { Check, Info, Calculator, ArrowRight, ShieldCheck } from 'lucide-react';

export const PricingSection: React.FC = () => {
  // Interactive Project Cost Estimator state
  const [calcType, setCalcType] = useState<'business' | 'ecommerce' | 'maintenance'>('business');
  const [calcPages, setCalcPages] = useState<number>(5);
  const [calcNeedCart, setCalcNeedCart] = useState<boolean>(false);
  const [calcNeedRedesign, setCalcNeedRedesign] = useState<boolean>(false);
  const [calcNeedMaintenance, setCalcNeedMaintenance] = useState<boolean>(true);

  const calculateEstimate = () => {
    let base = 80000;
    if (calcType === 'ecommerce') base = 180000;
    if (calcType === 'maintenance') return 10000;

    // Additional page pricing above 5 pages
    if (calcPages > 5) {
      base += (calcPages - 5) * 8000;
    }

    if (calcNeedCart && calcType !== 'ecommerce') {
      base += 40000;
    }

    if (calcNeedRedesign) {
      base += 20000;
    }

    return base;
  };

  const estimatedTotal = calculateEstimate();

  const scrollToContact = () => {
    const el = document.querySelector('#contact');
    if (el) {
      const offsetTop = el.getBoundingClientRect().top + window.pageYOffset - 80;
      window.scrollTo({ top: offsetTop, behavior: 'smooth' });
    }
  };

  return (
    <section id="pricing" className="py-20 sm:py-24 bg-[#050505] border-t border-white/5 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 min-w-0 max-w-full">
        
        {/* Header */}
        <div className="max-w-3xl mb-12 sm:mb-16 min-w-0 max-w-full">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-bold uppercase tracking-wider mb-4">
            Transparent Pricing
          </div>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight leading-tight mb-4 break-words">
            Starting Investment Guidance
          </h2>
          <p className="text-slate-400 text-base sm:text-lg break-words">
            Clear, straightforward starting estimates. No hidden fees or unexpected costs.
          </p>
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 mb-12 min-w-0 max-w-full">
          {PRICING_TIERS.map((tier, idx) => (
            <div
              key={idx}
              className={`p-5 sm:p-6 lg:p-8 rounded-3xl border flex flex-col justify-between transition-all duration-300 relative min-w-0 max-w-full overflow-hidden ${
                tier.popular
                  ? 'bg-slate-900 border-emerald-500/50 shadow-2xl shadow-emerald-950/30'
                  : 'bg-slate-900/60 border-white/10 hover:border-white/20'
              }`}
            >
              {tier.popular && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-emerald-500 text-slate-950 text-[10px] font-extrabold uppercase tracking-widest px-3 py-1 rounded-full shadow-md whitespace-nowrap z-10">
                  Most Requested
                </div>
              )}

              <div className="min-w-0 max-w-full">
                <h3 className="font-display text-xl sm:text-2xl font-bold text-white mb-2 break-words">
                  {tier.title}
                </h3>
                <p className="text-xs sm:text-sm text-slate-400 leading-relaxed mb-6 break-words">
                  {tier.tagline}
                </p>

                {/* Starting Price Display inside Box */}
                <div className="mb-6 p-4 sm:p-5 rounded-2xl bg-slate-950/90 border border-white/15 shadow-inner group-hover:border-emerald-500/40 transition-colors min-w-0 max-w-full overflow-hidden">
                  <span className="text-[11px] text-slate-400 font-mono font-semibold uppercase tracking-wider block mb-1.5 break-words">
                    Starting Investment
                  </span>
                  <div className="flex flex-wrap items-baseline gap-x-2 gap-y-1 min-w-0 max-w-full">
                    <span className="font-display font-extrabold text-2xl xs:text-3xl sm:text-3xl lg:text-3xl xl:text-4xl text-emerald-400 tracking-tight break-words max-w-full">
                      {tier.startingPrice}
                    </span>
                    <span className="text-xs sm:text-sm text-slate-400 font-mono whitespace-normal break-words">
                      {tier.unit}
                    </span>
                  </div>
                </div>

                {/* Features List */}
                <ul className="space-y-3 mb-8 min-w-0 max-w-full">
                  {tier.features.map((feature, fIdx) => (
                    <li key={fIdx} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-300 min-w-0 max-w-full">
                      <Check className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                      <span className="break-words min-w-0 flex-1">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Action Button */}
              <button
                onClick={scrollToContact}
                className={`w-full py-3.5 px-4 rounded-xl font-bold text-xs sm:text-sm transition-all active:scale-95 cursor-pointer flex items-center justify-center gap-2 min-w-0 max-w-full break-words ${
                  tier.popular
                    ? 'bg-emerald-500 text-slate-950 hover:bg-emerald-400 shadow-lg shadow-emerald-500/10'
                    : 'bg-slate-800 text-white hover:bg-slate-700 border border-white/10'
                }`}
              >
                <span className="break-words">{tier.ctaText || 'Request a Quote'}</span>
                <ArrowRight className="w-4 h-4 shrink-0" />
              </button>
            </div>
          ))}
        </div>

        {/* Required Pricing Disclaimer Note */}
        <div className="p-4 sm:p-5 rounded-2xl bg-slate-900/80 border border-white/10 text-slate-300 text-xs sm:text-sm flex items-start sm:items-center gap-3 mb-12 sm:mb-16 min-w-0 max-w-full overflow-hidden">
          <Info className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5 sm:mt-0" />
          <p className="break-words min-w-0 flex-1">
            <strong>Pricing Note:</strong> Final pricing depends on the project's features, content, custom integrations and specific business requirements.
          </p>
        </div>

        {/* INTERACTIVE PROJECT ESTIMATOR TOOL */}
        <div className="bg-gradient-to-br from-slate-900 via-slate-900 to-emerald-950/30 border border-emerald-500/30 rounded-3xl p-5 sm:p-8 lg:p-10 min-w-0 max-w-full overflow-hidden">
          <div className="flex items-center gap-3 mb-6 min-w-0 max-w-full">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0">
              <Calculator className="w-5 h-5" />
            </div>
            <div className="min-w-0 flex-1">
              <h3 className="font-display text-xl sm:text-2xl font-bold text-white break-words">
                Interactive Project Cost Estimator
              </h3>
              <p className="text-xs text-slate-400 break-words">
                Select your required project features to generate a customized starting estimate.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch min-w-0 max-w-full">
            
            {/* Options Panel */}
            <div className="lg:col-span-7 space-y-5 min-w-0 max-w-full">
              
              {/* Type Selection */}
              <div className="min-w-0 max-w-full">
                <label className="text-xs font-bold uppercase tracking-wider text-slate-300 block mb-2 break-words">
                  1. Website Type
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 min-w-0 max-w-full">
                  <button
                    type="button"
                    onClick={() => setCalcType('business')}
                    className={`py-2.5 px-3 rounded-xl text-xs font-semibold border transition-all text-center break-words min-w-0 ${
                      calcType === 'business'
                        ? 'bg-emerald-500 text-slate-950 border-emerald-400 font-bold'
                        : 'bg-slate-950 text-slate-300 border-white/10 hover:border-white/20'
                    }`}
                  >
                    Business Site
                  </button>
                  <button
                    type="button"
                    onClick={() => setCalcType('ecommerce')}
                    className={`py-2.5 px-3 rounded-xl text-xs font-semibold border transition-all text-center break-words min-w-0 ${
                      calcType === 'ecommerce'
                        ? 'bg-emerald-500 text-slate-950 border-emerald-400 font-bold'
                        : 'bg-slate-950 text-slate-300 border-white/10 hover:border-white/20'
                    }`}
                  >
                    E-commerce
                  </button>
                  <button
                    type="button"
                    onClick={() => setCalcType('maintenance')}
                    className={`py-2.5 px-3 rounded-xl text-xs font-semibold border transition-all text-center break-words min-w-0 ${
                      calcType === 'maintenance'
                        ? 'bg-emerald-500 text-slate-950 border-emerald-400 font-bold'
                        : 'bg-slate-950 text-slate-300 border-white/10 hover:border-white/20'
                    }`}
                  >
                    Maintenance
                  </button>
                </div>
              </div>

              {calcType !== 'maintenance' && (
                <>
                  {/* Page Slider */}
                  <div className="min-w-0 max-w-full">
                    <div className="flex justify-between items-center text-xs mb-2">
                      <span className="font-bold uppercase tracking-wider text-slate-300 break-words">
                        2. Estimated Pages
                      </span>
                      <span className="font-mono text-emerald-400 font-bold">{calcPages} Pages</span>
                    </div>
                    <input
                      type="range"
                      min="1"
                      max="15"
                      value={calcPages}
                      onChange={(e) => setCalcPages(Number(e.target.value))}
                      className="w-full accent-emerald-500 cursor-pointer min-w-0"
                    />
                  </div>

                  {/* Add-on Checkboxes */}
                  <div className="space-y-2 pt-2 min-w-0 max-w-full">
                    <label className="flex items-start gap-2.5 text-xs text-slate-300 cursor-pointer break-words min-w-0">
                      <input
                        type="checkbox"
                        checked={calcNeedCart}
                        onChange={(e) => setCalcNeedCart(e.target.checked)}
                        className="rounded accent-emerald-500 w-4 h-4 cursor-pointer mt-0.5 shrink-0"
                        disabled={calcType === 'ecommerce'}
                      />
                      <span className="min-w-0 flex-1">Add custom shopping cart / payment gateway concept (+₦40,000)</span>
                    </label>

                    <label className="flex items-start gap-2.5 text-xs text-slate-300 cursor-pointer break-words min-w-0">
                      <input
                        type="checkbox"
                        checked={calcNeedRedesign}
                        onChange={(e) => setCalcNeedRedesign(e.target.checked)}
                        className="rounded accent-emerald-500 w-4 h-4 cursor-pointer mt-0.5 shrink-0"
                      />
                      <span className="min-w-0 flex-1">Redesigning existing website &amp; content (+₦20,000)</span>
                    </label>
                  </div>
                </>
              )}

            </div>

            {/* Price Preview Result Display */}
            <div className="lg:col-span-5 bg-slate-950 border border-white/15 rounded-2xl p-5 sm:p-6 flex flex-col justify-between h-full min-w-0 max-w-full overflow-hidden">
              <div>
                <span className="text-[11px] font-mono text-slate-400 uppercase tracking-widest block mb-2 break-words">
                  Estimated Starting Price
                </span>
                <div className="p-4 rounded-xl bg-slate-900 border border-emerald-500/30 mb-3 shadow-inner min-w-0 max-w-full overflow-hidden">
                  <div className="font-display font-extrabold text-2xl sm:text-3xl lg:text-3xl xl:text-4xl text-emerald-400 break-words tracking-tight flex flex-wrap items-baseline gap-1.5 min-w-0 max-w-full">
                    <span>₦{estimatedTotal.toLocaleString()}</span>
                    {calcType === 'maintenance' && <span className="text-xs sm:text-sm text-slate-400 font-normal font-mono">/month</span>}
                  </div>
                </div>
                <p className="text-[11px] text-slate-400 leading-relaxed break-words">
                  Includes mobile-first design, fast speed optimization, contact form setup, and WhatsApp integration.
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-white/10 min-w-0 max-w-full">
                <button
                  onClick={scrollToContact}
                  className="w-full py-3 px-4 bg-emerald-500 text-slate-950 font-bold rounded-xl text-xs sm:text-sm hover:bg-emerald-400 transition-colors flex items-center justify-center gap-2 cursor-pointer break-words min-w-0 max-w-full"
                >
                  <span className="break-words">Submit Inquiry with this Estimate</span>
                  <ArrowRight className="w-4 h-4 shrink-0" />
                </button>
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
};

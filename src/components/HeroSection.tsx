import React, { useState } from 'react';
import { ArrowUpRight, ArrowDown, Smartphone, Monitor, Tablet, Code2, Sparkles, CheckCircle2, Globe, Layout, Eye } from 'lucide-react';

export const HeroSection: React.FC = () => {
  const [devicePreview, setDevicePreview] = useState<'desktop' | 'tablet' | 'mobile'>('desktop');

  const scrollToSection = (id: string) => {
    const el = document.querySelector(id);
    if (el) {
      const offsetTop = el.getBoundingClientRect().top + window.pageYOffset - 80;
      window.scrollTo({ top: offsetTop, behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="relative pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden bg-[#050505]">
      {/* Subtle Background Radial Gradients */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-emerald-500/10 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute top-10 right-10 w-96 h-96 bg-indigo-600/10 blur-[140px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Text Block */}
          <div className="lg:col-span-7 flex flex-col items-start">
            
            {/* Eyebrow */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10 mb-6">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-slate-300">
                WEB DESIGN &amp; DEVELOPMENT
              </span>
            </div>

            {/* Main Heading */}
            <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-white leading-[1.1] mb-6">
              Websites that make your business look <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-teal-300 to-indigo-300">professional.</span>
            </h1>

            {/* Supporting Text */}
            <p className="text-base sm:text-lg text-slate-400 leading-relaxed mb-8 max-w-2xl">
              I design and build modern, responsive websites for businesses, brands and entrepreneurs. Focused on performance, clarity, and converting visitors into paying clients.
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap items-center gap-4 w-full sm:w-auto mb-10">
              <button
                onClick={() => scrollToSection('#projects')}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 bg-white text-slate-950 hover:bg-slate-200 px-7 py-4 rounded-xl text-sm font-bold transition-all shadow-xl shadow-white/5 active:scale-95 cursor-pointer"
              >
                <span>View My Work</span>
                <ArrowDown className="w-4 h-4" />
              </button>

              <button
                onClick={() => scrollToSection('#contact')}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 bg-slate-900 text-slate-200 hover:text-white hover:bg-slate-800 border border-white/10 px-7 py-4 rounded-xl text-sm font-semibold transition-all active:scale-95 cursor-pointer"
              >
                <span>Let's Work Together</span>
                <ArrowUpRight className="w-4 h-4 text-emerald-400" />
              </button>
            </div>

            {/* Highlights Bar */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 pt-6 border-t border-white/10 w-full">
              <div className="flex items-center gap-2 text-xs font-semibold text-slate-300">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Mobile-First Optimized</span>
              </div>
              <div className="flex items-center gap-2 text-xs font-semibold text-slate-300">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Clean &amp; Fast Code</span>
              </div>
              <div className="flex items-center gap-2 text-xs font-semibold text-slate-300 col-span-2 sm:col-span-1">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Business Growth Focused</span>
              </div>
            </div>

          </div>

          {/* Right Visual Element: Modern Interactive Browser Interface Mockup */}
          <div className="lg:col-span-5">
            <div className="relative rounded-2xl bg-slate-900/90 border border-white/10 p-3 sm:p-4 shadow-2xl shadow-emerald-950/20">
              
              {/* Browser Header Bar */}
              <div className="flex items-center justify-between pb-3 px-1 border-b border-white/10 mb-3">
                <div className="flex items-center gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-rose-500/80" />
                  <div className="w-3 h-3 rounded-full bg-amber-500/80" />
                  <div className="w-3 h-3 rounded-full bg-emerald-500/80" />
                </div>

                {/* Mock URL Bar */}
                <div className="flex-1 max-w-[200px] mx-3 bg-slate-950/80 border border-white/10 rounded-md px-3 py-1 text-[11px] text-slate-400 font-mono flex items-center justify-between truncate">
                  <span className="flex items-center gap-1.5 truncate">
                    <Globe className="w-3 h-3 text-emerald-400 shrink-0" />
                    <span>gsent.dev/preview</span>
                  </span>
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                </div>

                {/* Device View Mode Selector */}
                <div className="flex items-center bg-slate-950/80 p-0.5 rounded-lg border border-white/10">
                  <button
                    onClick={() => setDevicePreview('desktop')}
                    className={`p-1 rounded ${
                      devicePreview === 'desktop' ? 'bg-white/15 text-white' : 'text-slate-500 hover:text-slate-300'
                    }`}
                    title="Desktop Preview"
                  >
                    <Monitor className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={() => setDevicePreview('tablet')}
                    className={`p-1 rounded ${
                      devicePreview === 'tablet' ? 'bg-white/15 text-white' : 'text-slate-500 hover:text-slate-300'
                    }`}
                    title="Tablet Preview"
                  >
                    <Tablet className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={() => setDevicePreview('mobile')}
                    className={`p-1 rounded ${
                      devicePreview === 'mobile' ? 'bg-white/15 text-white' : 'text-slate-500 hover:text-slate-300'
                    }`}
                    title="Mobile Preview"
                  >
                    <Smartphone className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              {/* Dynamic Mockup Stage Frame */}
              <div className="bg-[#080d1a] rounded-xl border border-white/5 p-4 sm:p-5 flex flex-col justify-between min-h-[320px] transition-all duration-300 relative overflow-hidden">
                
                {/* Background Grid Pattern */}
                <div 
                  className="absolute inset-0 opacity-15 pointer-events-none" 
                  style={{
                    backgroundImage: 'radial-gradient(rgba(255, 255, 255, 0.2) 1px, transparent 1px)',
                    backgroundSize: '16px 16px'
                  }} 
                />

                {/* Simulated Website Content Layout according to preview mode */}
                <div className={`mx-auto transition-all duration-300 w-full ${
                  devicePreview === 'desktop' ? 'max-w-full' : devicePreview === 'tablet' ? 'max-w-[80%]' : 'max-w-[55%]'
                }`}>
                  
                  {/* Top Bar of Simulated Website */}
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-2">
                      <div className="w-6 h-6 rounded bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center font-bold text-[10px] text-emerald-400">
                        G
                      </div>
                      <div className="h-2.5 w-16 bg-slate-700/60 rounded" />
                    </div>
                    <div className="flex items-center gap-1.5">
                      <div className="h-2 w-8 bg-slate-800 rounded hidden sm:block" />
                      <div className="h-2 w-8 bg-slate-800 rounded hidden sm:block" />
                      <div className="h-5 w-14 bg-emerald-500 rounded text-[9px] font-bold text-slate-950 flex items-center justify-center">
                        Contact
                      </div>
                    </div>
                  </div>

                  {/* Simulated Hero Card */}
                  <div className="bg-slate-900/90 border border-white/10 rounded-xl p-4 mb-4">
                    <div className="flex items-center gap-1.5 mb-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                      <div className="h-2 w-24 bg-emerald-400/40 rounded" />
                    </div>
                    <div className="h-4 w-3/4 bg-white/90 rounded mb-2" />
                    <div className="h-2.5 w-full bg-slate-700/60 rounded mb-1.5" />
                    <div className="h-2.5 w-4/5 bg-slate-700/60 rounded mb-3" />
                    
                    <div className="flex items-center gap-2">
                      <div className="h-6 w-20 bg-white rounded flex items-center justify-center text-[9px] font-bold text-slate-950">
                        Explore
                      </div>
                      <div className="h-6 w-20 bg-slate-800 rounded border border-white/10 flex items-center justify-center text-[9px] text-slate-300">
                        Details
                      </div>
                    </div>
                  </div>

                  {/* Simulated Feature Grid */}
                  <div className="grid grid-cols-2 gap-2">
                    <div className="bg-slate-900/60 border border-white/5 rounded-lg p-2.5">
                      <div className="w-4 h-4 rounded bg-indigo-500/20 text-indigo-400 flex items-center justify-center mb-1 text-[10px]">
                        ⚡
                      </div>
                      <div className="h-2 w-12 bg-slate-300/80 rounded mb-1" />
                      <div className="h-1.5 w-full bg-slate-800 rounded" />
                    </div>
                    <div className="bg-slate-900/60 border border-white/5 rounded-lg p-2.5">
                      <div className="w-4 h-4 rounded bg-emerald-500/20 text-emerald-400 flex items-center justify-center mb-1 text-[10px]">
                        📱
                      </div>
                      <div className="h-2 w-14 bg-slate-300/80 rounded mb-1" />
                      <div className="h-1.5 w-full bg-slate-800 rounded" />
                    </div>
                  </div>

                </div>

                {/* Footer status bar inside mockup */}
                <div className="mt-4 pt-3 border-t border-white/5 flex items-center justify-between text-[11px] text-slate-400 font-mono">
                  <span className="flex items-center gap-1">
                    <span className="w-2 h-2 rounded-full bg-emerald-400" />
                    <span>Responsive Layout Engine</span>
                  </span>
                  <span className="text-slate-400 uppercase tracking-wider text-[10px]">
                    {devicePreview} mode
                  </span>
                </div>

              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

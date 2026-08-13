import React from 'react';
import { PROCESS_STEPS } from '../data/portfolioData';
import { Search, Palette, Code2, Rocket, CheckCircle2 } from 'lucide-react';

export const ProcessSection: React.FC = () => {
  const icons = [Search, Palette, Code2, Rocket];

  return (
    <section id="process" className="py-24 bg-[#080d1a] border-t border-white/5 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="max-w-3xl mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-bold uppercase tracking-wider mb-4">
            How I Work
          </div>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight leading-tight mb-4">
            A Structured, Stress-Free Process
          </h2>
          <p className="text-slate-400 text-base sm:text-lg">
            From initial business discovery to live launch, every project follows a clear 4-step framework to ensure timely delivery and clear communication.
          </p>
        </div>

        {/* 4 Stage Process Cards Timeline Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {PROCESS_STEPS.map((step, idx) => {
            const Icon = icons[idx];
            return (
              <div
                key={step.number}
                className="group p-6 rounded-2xl bg-slate-900/90 border border-white/10 hover:border-emerald-500/40 transition-all duration-300 flex flex-col justify-between relative overflow-hidden"
              >
                {/* Step Number Backdrop */}
                <div className="absolute top-2 right-4 font-display font-extrabold text-6xl text-white/5 group-hover:text-emerald-500/10 transition-colors pointer-events-none select-none">
                  {step.number}
                </div>

                <div>
                  {/* Step Header */}
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 flex items-center justify-center font-bold text-sm group-hover:bg-emerald-500 group-hover:text-slate-950 transition-colors">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="font-mono text-xs text-emerald-400 font-bold uppercase tracking-widest">
                      Stage {step.number}
                    </span>
                  </div>

                  <h3 className="font-display text-2xl font-bold text-white mb-3 group-hover:text-emerald-400 transition-colors">
                    {step.title}
                  </h3>

                  <p className="text-sm text-slate-300 leading-relaxed mb-6">
                    {step.description}
                  </p>
                </div>

                {/* Sub-details list */}
                <div className="pt-4 border-t border-white/5 space-y-2">
                  {step.details.map((detail, dIdx) => (
                    <div key={dIdx} className="flex items-start gap-2 text-xs text-slate-400">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                      <span>{detail}</span>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};

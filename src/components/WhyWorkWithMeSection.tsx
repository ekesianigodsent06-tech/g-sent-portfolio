import React from 'react';
import { WHY_WORK_WITH_ME } from '../data/portfolioData';
import { Smartphone, Sparkles, LayoutGrid, Code2, Target, Headphones } from 'lucide-react';

export const WhyWorkWithMeSection: React.FC = () => {
  const getIcon = (name: string) => {
    switch (name) {
      case 'Smartphone': return Smartphone;
      case 'Sparkles': return Sparkles;
      case 'LayoutGrid': return LayoutGrid;
      case 'Code2': return Code2;
      case 'Target': return Target;
      case 'Headphones': return Headphones;
      default: return Sparkles;
    }
  };

  return (
    <section className="py-24 bg-[#080d1a] border-t border-white/5 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="max-w-3xl mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-bold uppercase tracking-wider mb-4">
            Why Work With Me
          </div>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight leading-tight">
            Built for Real Business Performance
          </h2>
        </div>

        {/* 6 Reasons Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {WHY_WORK_WITH_ME.map((item, idx) => {
            const IconComponent = getIcon(item.icon);
            return (
              <div
                key={idx}
                className="p-6 sm:p-8 rounded-2xl bg-slate-900/80 border border-white/10 hover:border-emerald-500/40 transition-all duration-300 group flex flex-col justify-between"
              >
                <div>
                  <div className="w-12 h-12 rounded-xl bg-slate-800 text-emerald-400 border border-white/10 flex items-center justify-center mb-6 group-hover:bg-emerald-500 group-hover:text-slate-950 transition-colors">
                    <IconComponent className="w-6 h-6" />
                  </div>

                  <h3 className="font-display text-xl font-bold text-white mb-2 group-hover:text-emerald-400 transition-colors">
                    {item.title}
                  </h3>

                  <p className="text-sm text-slate-400 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};

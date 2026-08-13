import React from 'react';
import { Building, UserCheck, Layout, ShoppingBag, Smartphone, Check } from 'lucide-react';

export const AboutSection: React.FC = () => {
  const capabilities = [
    {
      title: 'Modern Business Websites',
      description: 'Credible, structured websites that showcase business services, location, information, and capture client inquiries.',
      icon: Building
    },
    {
      title: 'Portfolio Websites',
      description: 'Sleek visual showcases for creatives, executives, freelancers and personal brands seeking a distinct online identity.',
      icon: UserCheck
    },
    {
      title: 'Landing Pages',
      description: 'High-converting single-page experiences focused on marketing campaigns, product launches, or lead generation.',
      icon: Layout
    },
    {
      title: 'E-commerce Websites',
      description: 'Functional online store fronts complete with product displays, shopping cart flows, and seamless checkout design.',
      icon: ShoppingBag
    },
    {
      title: 'Responsive Mobile Experiences',
      description: 'Mobile-first website engineering that guarantees your site looks crisp and loads rapidly on smartphones and tablets.',
      icon: Smartphone
    }
  ];

  return (
    <section id="about" className="py-24 bg-slate-950 border-t border-white/5 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Block */}
        <div className="max-w-3xl mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-bold uppercase tracking-wider mb-4">
            About G SENT
          </div>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight leading-tight mb-6">
            Building digital presences that make businesses stand out.
          </h2>
          <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
            G SENT is a web design and development brand created to solve a common problem for businesses: outdated, non-responsive, or overly complicated websites. Every project is crafted with a focus on clean layout, speed, usability, and business credibility.
          </p>
        </div>

        {/* Capabilities Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {capabilities.map((item, index) => {
            const Icon = item.icon;
            return (
              <div
                key={index}
                className="group p-6 rounded-2xl bg-slate-900/60 border border-white/10 hover:border-emerald-500/40 transition-all duration-300 hover:-translate-y-1"
              >
                <div className="w-12 h-12 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 flex items-center justify-center mb-5 group-hover:scale-110 group-hover:bg-emerald-500 group-hover:text-slate-950 transition-all">
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="font-display text-xl font-bold text-white mb-2 group-hover:text-emerald-400 transition-colors">
                  {item.title}
                </h3>
                <p className="text-sm text-slate-400 leading-relaxed">
                  {item.description}
                </p>
              </div>
            );
          })}

          {/* Philosophy Card */}
          <div className="p-6 rounded-2xl bg-gradient-to-br from-slate-900 via-slate-900 to-emerald-950/40 border border-emerald-500/30 flex flex-col justify-between">
            <div>
              <div className="text-xs font-bold uppercase tracking-widest text-emerald-400 mb-3">
                Core Focus
              </div>
              <h3 className="font-display text-xl font-bold text-white mb-3">
                Design with Purpose
              </h3>
              <p className="text-sm text-slate-300 leading-relaxed mb-4">
                No bloated page builders or unnecessary clutter. Just clean, hand-crafted code that loads instantly and serves your business goals directly.
              </p>
            </div>
            <div className="pt-4 border-t border-white/10 flex items-center justify-between text-xs text-slate-400 font-mono">
              <span>Mobile-First • Optimized</span>
              <Check className="w-4 h-4 text-emerald-400" />
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

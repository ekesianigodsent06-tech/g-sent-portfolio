import React, { useState } from 'react';
import { projects } from '../data/projects';
import { Project } from '../types';
import { ProjectDemoModal } from './ProjectDemoModal';
import { ExternalLink, ArrowRight, ShoppingBag, Calendar, CheckCircle2, Sparkles, Home, HeartHandshake } from 'lucide-react';

export const ProjectsSection: React.FC = () => {
  const [activeProject, setActiveProject] = useState<Project | null>(null);

  const favicProject = projects.find(p => p.id === 'favic-fashion') || projects[0];
  const eventProject = projects.find(p => p.id === 'event-centre') || projects[1];
  const mideProject = projects.find(p => p.id === 'mide-aesthetics') || projects[2];
  const ggProject = projects.find(p => p.id === 'g-and-g-homes') || projects[3];

  return (
    <section id="projects" className="py-24 bg-[#050505] border-t border-white/5 relative">
      
      {/* Background Ambient Lighting */}
      <div className="absolute top-1/3 left-0 w-96 h-96 bg-emerald-500/5 blur-[150px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-bold uppercase tracking-wider mb-4">
              Selected Projects
            </div>
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight">
              Featured Portfolio Work
            </h2>
          </div>
          <div className="max-w-md">
            <p className="text-slate-400 text-sm sm:text-base mb-2">
              Explore portfolio concepts and website builds designed to deliver modern aesthetics, fast load speeds, and high conversion rates.
            </p>
            <span className="text-xs text-emerald-400/90 font-mono flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              <span>All projects shown are selected portfolio &amp; concept builds.</span>
            </span>
          </div>
        </div>

        {/* BENTO GRID LAYOUT */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          
          {/* PROJECT 1: FAVIC FASHION (Featured Large Bento Card - Col Span 7) */}
          <div className="lg:col-span-7 bg-slate-900/80 border border-white/10 hover:border-emerald-500/40 rounded-3xl p-6 sm:p-8 flex flex-col justify-between group transition-all duration-300 relative overflow-hidden shadow-2xl">
            
            <div className="relative z-10">
              
              {/* Category & Status */}
              <div className="flex items-center justify-between mb-6">
                <span className="px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-300 font-mono text-xs uppercase font-bold tracking-wider">
                  {favicProject.category}
                </span>
                <span className="text-[11px] font-mono text-slate-400 bg-white/5 border border-white/10 px-2.5 py-1 rounded-md">
                  {favicProject.status}
                </span>
              </div>

              {/* Title & Description */}
              <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-white mb-3 group-hover:text-emerald-400 transition-colors">
                {favicProject.title}
              </h3>
              <p className="text-sm text-slate-300 leading-relaxed mb-6 max-w-xl">
                {favicProject.description}
              </p>

              {/* Feature Chips */}
              <div className="flex flex-wrap gap-2 mb-8">
                {favicProject.features.slice(0, 4).map((f, i) => (
                  <span key={i} className="text-xs bg-slate-950/80 border border-white/10 text-slate-300 px-3 py-1 rounded-lg flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                    <span>{f}</span>
                  </span>
                ))}
              </div>

              {/* Visual Placeholder Image & Mockup */}
              <div className="rounded-2xl border border-white/10 overflow-hidden mb-8 relative group-hover:border-emerald-500/30 transition-colors shadow-inner">
                <div className="relative h-56 sm:h-64 overflow-hidden">
                  <img 
                    src={favicProject.image} 
                    alt={favicProject.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent" />
                  
                  <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between bg-slate-950/80 backdrop-blur-md p-3 rounded-xl border border-white/10">
                    <div className="flex items-center gap-2">
                      <ShoppingBag className="w-4 h-4 text-purple-400" />
                      <span className="font-display font-bold text-xs text-white">Favic Fashion Direct Order</span>
                    </div>
                    <span className="text-[10px] bg-emerald-500/20 text-emerald-300 px-2 py-0.5 rounded font-mono">
                      WhatsApp Checkout
                    </span>
                  </div>
                </div>
              </div>

            </div>

            {/* CTA Button */}
            <div className="relative z-10 pt-4 border-t border-white/10 flex items-center justify-between">
              <button
                onClick={() => setActiveProject(favicProject)}
                className="inline-flex items-center gap-2.5 bg-white text-slate-950 hover:bg-slate-200 px-5 py-2.5 rounded-xl text-xs font-bold transition-all shadow-md active:scale-95 cursor-pointer"
              >
                <span>View Interactive Demo</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </button>
              <span className="text-xs text-slate-400 font-mono">E-commerce Prototype</span>
            </div>

          </div>

          {/* PROJECT 2: EVENT CENTRE WEBSITE (Col Span 5) */}
          <div className="lg:col-span-5 bg-slate-900/80 border border-white/10 hover:border-emerald-500/40 rounded-3xl p-6 sm:p-8 flex flex-col justify-between group transition-all duration-300 relative overflow-hidden shadow-2xl">
            
            <div className="relative z-10">
              <div className="flex items-center justify-between mb-6">
                <span className="px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-300 font-mono text-xs uppercase font-bold tracking-wider">
                  {eventProject.category}
                </span>
                <span className="text-[11px] font-mono text-slate-400 bg-white/5 border border-white/10 px-2.5 py-1 rounded-md">
                  {eventProject.status}
                </span>
              </div>

              <h3 className="font-display text-2xl font-bold text-white mb-2 group-hover:text-emerald-400 transition-colors">
                {eventProject.title}
              </h3>
              <p className="text-xs text-slate-300 leading-relaxed mb-6">
                {eventProject.description}
              </p>

              {/* Visual Placeholder Image */}
              <div className="rounded-2xl border border-white/10 overflow-hidden mb-6 relative group-hover:border-emerald-500/30 transition-colors">
                <div className="relative h-44 overflow-hidden">
                  <img 
                    src={eventProject.image} 
                    alt={eventProject.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/30 to-transparent" />
                  
                  <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between bg-slate-950/80 backdrop-blur-md p-2.5 rounded-lg border border-white/10">
                    <div className="flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5 text-amber-400" />
                      <span className="text-[11px] text-slate-200 font-medium">Availability Calculator</span>
                    </div>
                    <span className="text-[10px] text-amber-300 font-mono">Bookings</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="relative z-10 pt-3 border-t border-white/10 flex items-center justify-between">
              <button
                onClick={() => setActiveProject(eventProject)}
                className="inline-flex items-center gap-2 bg-slate-800 text-slate-200 hover:text-white hover:bg-slate-700 px-4 py-2.5 rounded-xl text-xs font-semibold transition-all cursor-pointer"
              >
                <span>View Details &amp; Demo</span>
                <ArrowRight className="w-3.5 h-3.5 text-emerald-400" />
              </button>
              <span className="text-[11px] text-slate-400 font-mono">Event Showcase</span>
            </div>

          </div>

          {/* PROJECT 3: MIDE AESTHETICS (Col Span 6) */}
          <div className="lg:col-span-6 bg-slate-900/80 border border-white/10 hover:border-emerald-500/40 rounded-3xl p-6 sm:p-8 flex flex-col justify-between group transition-all duration-300 relative overflow-hidden shadow-xl">
            
            <div className="relative z-10">
              <div className="flex items-center justify-between mb-4">
                <span className="px-3 py-1 rounded-full bg-rose-500/10 border border-rose-500/20 text-rose-300 font-mono text-xs uppercase font-bold tracking-wider">
                  {mideProject.category}
                </span>
                <span className="text-[11px] font-mono text-slate-400 bg-white/5 border border-white/10 px-2 py-0.5 rounded">
                  {mideProject.status}
                </span>
              </div>

              <h3 className="font-display text-xl sm:text-2xl font-bold text-white mb-2 group-hover:text-emerald-400 transition-colors">
                {mideProject.title}
              </h3>
              <p className="text-xs text-slate-300 leading-relaxed mb-6">
                {mideProject.description}
              </p>

              {/* Visual Image Banner */}
              <div className="rounded-xl border border-white/10 overflow-hidden mb-6 relative">
                <div className="relative h-40 overflow-hidden">
                  <img 
                    src={mideProject.image} 
                    alt={mideProject.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent" />
                  <div className="absolute bottom-2.5 left-3 flex items-center gap-1.5 text-xs text-slate-200 bg-slate-950/80 px-2.5 py-1 rounded-md border border-white/10">
                    <HeartHandshake className="w-3.5 h-3.5 text-rose-400" />
                    <span>Beauty &amp; Treatment Menu</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="relative z-10 pt-3 border-t border-white/10 flex items-center justify-between">
              <button
                onClick={() => setActiveProject(mideProject)}
                className="inline-flex items-center gap-2 bg-slate-800 text-slate-200 hover:text-white hover:bg-slate-700 px-4 py-2 rounded-lg text-xs font-semibold transition-all cursor-pointer"
              >
                <span>View Treatment Menu</span>
                <ArrowRight className="w-3.5 h-3.5 text-emerald-400" />
              </button>
              <span className="text-[11px] text-slate-400 font-mono">Spa &amp; Clinic</span>
            </div>

          </div>

          {/* PROJECT 4: G&G HOMES (Col Span 6) */}
          <div className="lg:col-span-6 bg-slate-900/80 border border-white/10 hover:border-emerald-500/40 rounded-3xl p-6 sm:p-8 flex flex-col justify-between group transition-all duration-300 relative overflow-hidden shadow-xl">
            
            <div className="relative z-10">
              <div className="flex items-center justify-between mb-4">
                <span className="px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-300 font-mono text-xs uppercase font-bold tracking-wider">
                  {ggProject.category}
                </span>
                <span className="text-[11px] font-mono text-slate-400 bg-white/5 border border-white/10 px-2 py-0.5 rounded">
                  {ggProject.status}
                </span>
              </div>

              <h3 className="font-display text-xl sm:text-2xl font-bold text-white mb-2 group-hover:text-emerald-400 transition-colors">
                {ggProject.title}
              </h3>
              <p className="text-xs text-slate-300 leading-relaxed mb-6">
                {ggProject.description}
              </p>

              {/* Visual Image Banner */}
              <div className="rounded-xl border border-white/10 overflow-hidden mb-6 relative">
                <div className="relative h-40 overflow-hidden">
                  <img 
                    src={ggProject.image} 
                    alt={ggProject.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent" />
                  <div className="absolute bottom-2.5 left-3 flex items-center gap-1.5 text-xs text-slate-200 bg-slate-950/80 px-2.5 py-1 rounded-md border border-white/10">
                    <Home className="w-3.5 h-3.5 text-blue-400" />
                    <span>Real Estate Showcase</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="relative z-10 pt-3 border-t border-white/10 flex items-center justify-between">
              <button
                onClick={() => setActiveProject(ggProject)}
                className="inline-flex items-center gap-2 bg-slate-800 text-slate-200 hover:text-white hover:bg-slate-700 px-4 py-2 rounded-lg text-xs font-semibold transition-all cursor-pointer"
              >
                <span>View Property Tour</span>
                <ArrowRight className="w-3.5 h-3.5 text-emerald-400" />
              </button>
              <span className="text-[11px] text-slate-400 font-mono">Real Estate</span>
            </div>

          </div>

        </div>

      </div>

      {/* Interactive Project Modal */}
      <ProjectDemoModal
        project={activeProject}
        onClose={() => setActiveProject(null)}
      />

    </section>
  );
};

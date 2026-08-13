import React from 'react';
import { ArrowUp } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';

const TikTokIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M16.6 5.82c-.9-.98-1.4-2.26-1.4-3.62h-3.2v14.28a2.66 2.66 0 1 1-2.66-2.66c.29 0 .57.05.83.13V10.7a5.86 5.86 0 0 0-.83-.06A5.86 5.86 0 1 0 15.2 16.5v-7.3a8.99 8.99 0 0 0 5.2 1.66V7.66a5.6 5.6 0 0 1-3.8-1.84Z" />
  </svg>
);

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'Services', href: '#services' },
    { name: 'Projects', href: '#projects' },
    { name: 'About', href: '#about' },
    { name: 'Process', href: '#process' },
    { name: 'Pricing', href: '#pricing' },
    { name: 'Contact', href: '#contact' },
  ];

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const element = document.querySelector(href);
    if (element) {
      const offsetTop = element.getBoundingClientRect().top + window.pageYOffset - 80;
      window.scrollTo({ top: offsetTop, behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-slate-950 border-t border-white/10 pt-16 pb-12 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top Footer Section */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          
          {/* Brand Info */}
          <div className="md:col-span-6 space-y-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-emerald-500 text-slate-950 font-display font-extrabold flex items-center justify-center text-sm">
                G
              </div>
              <span className="font-display font-extrabold text-2xl text-white tracking-tight">
                G SENT
              </span>
            </div>
            
            <p className="text-sm text-slate-400 max-w-sm leading-relaxed">
              "Modern Websites. Built to Make Businesses Stand Out."
            </p>

            <p className="text-xs text-slate-500 font-mono">
              Web Design &amp; Freelance Development Studio
            </p>
          </div>

          {/* Quick Navigation Links */}
          <div className="md:col-span-3 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-widest text-slate-300">
              Navigation
            </h4>
            <ul className="space-y-2">
              {navLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    onClick={(e) => handleNavClick(e, link.href)}
                    className="text-xs text-slate-400 hover:text-emerald-400 transition-colors"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Social Placeholders & Back to Top */}
          <div className="md:col-span-3 space-y-4 flex flex-col justify-between">
            <div>
              <h4 className="text-xs font-bold uppercase tracking-widest text-slate-300 mb-3">
                Connect
              </h4>
              <div className="flex items-center gap-3">
                {siteConfig.socialLinks.tiktok && (
                  <a
                    href={siteConfig.socialLinks.tiktok}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2.5 rounded-xl bg-slate-900 border border-white/10 text-slate-400 hover:text-white hover:border-emerald-500/40 transition-colors"
                    title="TikTok"
                  >
                    <TikTokIcon className="w-4 h-4" />
                  </a>
                )}
              </div>
            </div>

            <button
              onClick={scrollToTop}
              className="inline-flex items-center gap-2 text-xs font-semibold text-slate-400 hover:text-white group transition-colors cursor-pointer pt-4"
            >
              <span>Back to top</span>
              <div className="p-1.5 rounded-lg bg-slate-900 border border-white/10 group-hover:border-emerald-500/40">
                <ArrowUp className="w-3.5 h-3.5 text-emerald-400" />
              </div>
            </button>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>© 2026 G SENT. All rights reserved.</p>
          <div className="flex items-center gap-4 font-mono text-[11px]">
            <span>Fast • Mobile-First • Business Focused</span>
          </div>
        </div>

      </div>
    </footer>
  );
};

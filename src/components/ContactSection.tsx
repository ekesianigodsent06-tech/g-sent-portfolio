import React, { useState } from 'react';
import { ContactFormData } from '../types';
import { siteConfig } from '../data/siteConfig';
import { Send, CheckCircle2, MessageSquare, Mail, PhoneCall, ArrowRight, AlertCircle } from 'lucide-react';

export const ContactSection: React.FC = () => {
  const [formData, setFormData] = useState<ContactFormData>({
    name: '',
    email: '',
    businessName: '',
    websiteType: 'Business / Portfolio Website',
    budget: '₦100,000 - ₦250,000',
    message: ''
  });

  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(false);

    try {
      const response = await fetch(`https://formsubmit.co/ajax/${siteConfig.email}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json'
        },
        body: JSON.stringify({
          _subject: `New project inquiry from ${formData.name} — G SENT website`,
          Name: formData.name,
          Email: formData.email,
          'Business Name': formData.businessName || 'Not provided',
          'Website Type': formData.websiteType,
          'Estimated Budget': formData.budget,
          Message: formData.message
        })
      });

      if (!response.ok) throw new Error('Submission failed');

      setSubmitted(true);
      setFormData({
        name: '',
        email: '',
        businessName: '',
        websiteType: 'Business / Portfolio Website',
        budget: '₦100,000 - ₦250,000',
        message: ''
      });
    } catch {
      setError(true);
    } finally {
      setLoading(false);
    }
  };

  const handleWhatsAppClick = () => {
    const text = encodeURIComponent(
      `Hello G SENT, I saw your web development portfolio and I would like to start a project for my business.`
    );
    window.open(`https://wa.me/${siteConfig.whatsappNumber}?text=${text}`, '_blank');
  };

  return (
    <section id="contact" className="py-24 bg-[#050505] border-t border-white/5 relative">
      
      {/* Ambient Lighting */}
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-emerald-500/10 blur-[150px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Left Column: Contact info & WhatsApp CTA */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-bold uppercase tracking-wider mb-4">
                Get In Touch
              </div>

              <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight leading-tight mb-4">
                Let's discuss your website project.
              </h2>

              <p className="text-slate-300 text-base sm:text-lg leading-relaxed mb-8">
                Tell me about your business and website requirements. I respond promptly with project scope, timeline, and starting quote estimates.
              </p>

              {/* Direct Quick WhatsApp Button */}
              <div className="mb-8">
                <button
                  onClick={handleWhatsAppClick}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-3 bg-[#25D366] text-slate-950 font-bold px-7 py-4 rounded-xl text-sm hover:bg-[#20bd5a] transition-all shadow-xl shadow-[#25D366]/10 active:scale-95 cursor-pointer"
                >
                  <MessageSquare className="w-5 h-5 fill-current" />
                  <span>Chat directly on WhatsApp</span>
                  <ArrowRight className="w-4 h-4 ml-1" />
                </button>
                <p className="text-[11px] text-slate-400 mt-2 font-mono">
                  Instant response via WhatsApp for urgent project inquiries.
                </p>
              </div>
            </div>

            {/* Direct Contact Info Card */}
            <div className="p-6 rounded-2xl bg-slate-900/80 border border-white/10 space-y-4">
              <div className="flex items-center gap-3 text-slate-300 text-xs">
                <PhoneCall className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Phone / WhatsApp: <a href={`https://wa.me/${siteConfig.whatsappNumber}`} target="_blank" rel="noopener noreferrer" className="text-white font-mono hover:text-emerald-400">{siteConfig.whatsappFormatted}</a></span>
              </div>
              <div className="flex items-center gap-3 text-slate-300 text-xs">
                <Mail className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Email Address: <a href={`mailto:${siteConfig.email}`} className="text-white font-mono hover:text-emerald-400">{siteConfig.email}</a></span>
              </div>
            </div>

          </div>

          {/* Right Column: Lead Form */}
          <div className="lg:col-span-7">
            <div className="bg-slate-900/90 border border-white/10 rounded-3xl p-6 sm:p-10 shadow-2xl">
              
              {submitted ? (
                <div className="text-center py-12 space-y-4 animate-in fade-in zoom-in-95 duration-200">
                  <div className="w-16 h-16 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center mx-auto border border-emerald-500/30">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h3 className="font-display font-extrabold text-2xl text-white">
                    Inquiry Received!
                  </h3>
                  <p className="text-slate-300 text-sm max-w-md mx-auto leading-relaxed">
                    Thank you for reaching out to G SENT. Your message has been submitted. I will review your business requirements and reply shortly.
                  </p>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="mt-4 px-6 py-2.5 rounded-xl bg-slate-800 text-slate-200 text-xs font-semibold hover:bg-slate-700 transition-colors cursor-pointer"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <h3 className="font-display font-bold text-xl text-white mb-2">
                    Start a Project
                  </h3>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    {/* Name */}
                    <div>
                      <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-2">
                        Your Name *
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Alex Johnson"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full bg-slate-950 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500 transition-colors"
                      />
                    </div>

                    {/* Email */}
                    <div>
                      <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-2">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        required
                        placeholder="alex@yourbusiness.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full bg-slate-950 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500 transition-colors"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    {/* Business Name */}
                    <div>
                      <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-2">
                        Business Name
                      </label>
                      <input
                        type="text"
                        placeholder="e.g. Favic Apparel Ltd"
                        value={formData.businessName}
                        onChange={(e) => setFormData({ ...formData, businessName: e.target.value })}
                        className="w-full bg-slate-950 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500 transition-colors"
                      />
                    </div>

                    {/* Website Type */}
                    <div>
                      <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-2">
                        Website Type *
                      </label>
                      <select
                        value={formData.websiteType}
                        onChange={(e) => setFormData({ ...formData, websiteType: e.target.value })}
                        className="w-full bg-slate-950 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-emerald-500 transition-colors cursor-pointer"
                      >
                        <option value="Business / Portfolio Website">Business / Portfolio Website</option>
                        <option value="E-commerce Website">E-commerce Website</option>
                        <option value="Website Redesign">Website Redesign</option>
                        <option value="Website Maintenance">Website Maintenance</option>
                        <option value="Other Custom Request">Other Custom Request</option>
                      </select>
                    </div>
                  </div>

                  {/* Budget Dropdown */}
                  <div>
                    <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-2">
                      Estimated Budget Range
                    </label>
                    <select
                      value={formData.budget}
                      onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                      className="w-full bg-slate-950 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-emerald-500 transition-colors cursor-pointer"
                    >
                      <option value="₦100,000 - ₦180,000">₦100,000 - ₦180,000 (Standard Business Site)</option>
                      <option value="₦180,000 - ₦300,000">₦180,000 - ₦300,000 (E-commerce / Custom Store)</option>
                      <option value="₦300,000+">₦300,000+ (Complex Custom Portal)</option>
                      <option value="₦30,000/month">₦30,000/month (Ongoing Maintenance)</option>
                    </select>
                  </div>

                  {/* Message */}
                  <div>
                    <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-2">
                      Project Message / Requirements *
                    </label>
                    <textarea
                      required
                      rows={4}
                      placeholder="Describe what you want to build, key pages needed, target deadline, or any specific feature requests..."
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full bg-slate-950 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500 transition-colors resize-none"
                    />
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full py-4 px-6 bg-emerald-500 text-slate-950 font-bold rounded-xl text-sm hover:bg-emerald-400 transition-all shadow-xl shadow-emerald-500/10 active:scale-98 flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                  >
                    {loading ? (
                      <span>Sending Inquiry...</span>
                    ) : (
                      <>
                        <span>Submit Project Inquiry</span>
                        <Send className="w-4 h-4" />
                      </>
                    )}
                  </button>

                  {error && (
                    <div className="flex items-start gap-2 text-red-400 text-xs bg-red-500/10 border border-red-500/20 rounded-xl px-4 py-3">
                      <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                      <span>
                        Something went wrong sending your message. Please try again, or reach out directly via WhatsApp or{' '}
                        <a href={`mailto:${siteConfig.email}`} className="underline hover:text-red-300">email</a>.
                      </span>
                    </div>
                  )}

                </form>
              )}

            </div>
          </div>

        </div>

      </div>
    </section>
  );
};

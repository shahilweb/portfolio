import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Mail, 
  Phone, 
  MapPin, 
  Send, 
  Github, 
  Linkedin, 
  Instagram, 
  CheckCircle2, 
  Loader2, 
  MessageSquare,
  Sparkles
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { ProfileData } from '../../types';
import { SectionHeading } from '../ui/SectionHeading';
import { GlassCard } from '../ui/GlassCard';
import { TiltCard } from '../ui/TiltCard';
import { MagneticButton } from '../ui/MagneticButton';
import { contactService } from '../../services/api';

interface ContactSectionProps {
  profile: ProfileData;
  onToast: (type: 'success' | 'error' | 'info', title: string, message: string) => void;
}

export const ContactSection: React.FC<ContactSectionProps> = ({ profile, onToast }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      onToast('error', 'Validation Error', 'Please fill in all required fields.');
      return;
    }

    // Basic email pattern check
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      onToast('error', 'Invalid Email', 'Please enter a valid email address.');
      return;
    }

    setLoading(true);

    try {
      const res = await contactService.sendMessage(formData);
      setSubmitted(true);
      
      // Trigger festive confetti celebration
      try {
        confetti({
          particleCount: 80,
          spread: 70,
          origin: { y: 0.6 }
        });
      } catch {
        // graceful if canvas fails
      }

      onToast('success', 'Message Sent!', res.message || 'Shahil will get back to you soon.');
      setFormData({ name: '', email: '', subject: '', message: '' });
    } catch (err: any) {
      onToast('error', 'Submission Failed', err?.message || 'Could not send message. Please try again or email directly.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="py-20 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <SectionHeading
          badge="Get in Touch"
          title="Let's Build Something Exceptional Together"
          subtitle="Whether you have an opportunity, a project proposal, or just want to connect over software engineering and algorithms, my inbox is open."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* Left Column: Direct Contact Details & Socials (5 cols) */}
          <div className="lg:col-span-5 space-y-6">
            <GlassCard className="p-6 sm:p-8" glow glowColor="indigo">
              <div className="space-y-6">
                
                <div>
                  <h3 className="font-display font-bold text-2xl text-slate-900 dark:text-white">
                    Contact Information
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-1">
                    Direct access to Shahil Ahamad. Reach out anytime.
                  </p>
                </div>

                <div className="space-y-4">
                  {/* Email */}
                  <a
                    href={`mailto:${profile.email}`}
                    className="flex items-center gap-4 p-3.5 rounded-xl bg-white/70 dark:bg-white/5 border border-amber-900/10 dark:border-white/10 hover:border-indigo-500/40 hover:scale-[1.02] transition-all group"
                  >
                    <div className="p-3 rounded-xl bg-indigo-500/10 dark:bg-indigo-500/20 text-indigo-600 dark:text-indigo-400 group-hover:bg-indigo-500 group-hover:text-white transition-colors">
                      <Mail className="w-5 h-5" />
                    </div>
                    <div className="min-w-0">
                      <span className="text-[11px] font-mono text-slate-400 block">Email</span>
                      <span className="text-xs sm:text-sm font-semibold text-slate-900 dark:text-slate-100 truncate block">
                        {profile.email}
                      </span>
                    </div>
                  </a>

                  {/* Phone */}
                  <a
                    href={`tel:${profile.phone}`}
                    className="flex items-center gap-4 p-3.5 rounded-xl bg-white/70 dark:bg-white/5 border border-amber-900/10 dark:border-white/10 hover:border-indigo-500/40 hover:scale-[1.02] transition-all group"
                  >
                    <div className="p-3 rounded-xl bg-emerald-500/10 dark:bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 group-hover:bg-emerald-500 group-hover:text-white transition-colors">
                      <Phone className="w-5 h-5" />
                    </div>
                    <div className="min-w-0">
                      <span className="text-[11px] font-mono text-slate-400 block">Phone / WhatsApp</span>
                      <span className="text-xs sm:text-sm font-semibold text-slate-900 dark:text-slate-100">
                        {profile.phone}
                      </span>
                    </div>
                  </a>

                  {/* Location */}
                  <div className="flex items-center gap-4 p-3.5 rounded-xl bg-white/70 dark:bg-white/5 border border-amber-900/10 dark:border-white/10">
                    <div className="p-3 rounded-xl bg-violet-500/10 dark:bg-violet-500/20 text-violet-600 dark:text-violet-400">
                      <MapPin className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="text-[11px] font-mono text-slate-400 block">Location</span>
                      <span className="text-xs sm:text-sm font-semibold text-slate-900 dark:text-slate-100">
                        {profile.location}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Social Profiles Grid */}
                <div className="pt-4 border-t border-amber-900/10 dark:border-white/10">
                  <span className="text-xs font-mono font-bold uppercase tracking-wider text-slate-900 dark:text-slate-200 block mb-3">
                    Connect on Socials
                  </span>
                  <div className="flex items-center gap-3">
                    <a
                      href={profile.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl bg-slate-900 dark:bg-white/10 text-white hover:bg-indigo-600 dark:hover:bg-white/20 transition-all text-xs font-mono font-medium shadow-sm"
                    >
                      <Github className="w-4 h-4" />
                      <span>GitHub</span>
                    </a>
                    <a
                      href={profile.linkedinUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl bg-[#0A66C2] text-white hover:bg-[#004182] transition-all text-xs font-mono font-medium shadow-sm"
                    >
                      <Linkedin className="w-4 h-4" />
                      <span>LinkedIn</span>
                    </a>
                    <a
                      href={profile.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl bg-gradient-to-tr from-amber-500 via-rose-500 to-purple-600 text-white hover:opacity-90 transition-all text-xs font-mono font-medium shadow-sm"
                    >
                      <Instagram className="w-4 h-4" />
                      <span>Instagram</span>
                    </a>
                  </div>
                </div>

              </div>
            </GlassCard>
          </div>

          {/* Right Column: Working Contact Form (7 cols) */}
          <div className="lg:col-span-7">
            <TiltCard maxTilt={4} scale={1.01}>
              <GlassCard className="p-6 sm:p-8" glow glowColor="violet">
                
                <div className="mb-6 flex items-center justify-between">
                  <div>
                    <h3 className="font-display font-bold text-2xl text-slate-900 dark:text-white">
                      Send a Message
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-1">
                      Directly stored in MySQL and forwarded to Shahil's notification service.
                    </p>
                  </div>
                  <div className="p-3 rounded-2xl bg-indigo-500/10 dark:bg-indigo-500/20 text-indigo-500">
                    <MessageSquare className="w-6 h-6" />
                  </div>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Name */}
                    <div className="space-y-1.5">
                      <label className="text-xs font-mono font-semibold text-slate-700 dark:text-slate-300">
                        Your Name *
                      </label>
                      <input
                        type="text"
                        name="name"
                        required
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="e.g. John Doe"
                        className="w-full px-4 py-3 rounded-xl bg-white/80 dark:bg-[#080A10]/90 border border-amber-900/15 dark:border-indigo-500/30 text-slate-900 dark:text-white placeholder-slate-400 text-sm focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 transition-all"
                      />
                    </div>

                    {/* Email */}
                    <div className="space-y-1.5">
                      <label className="text-xs font-mono font-semibold text-slate-700 dark:text-slate-300">
                        Your Email *
                      </label>
                      <input
                        type="email"
                        name="email"
                        required
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="john@company.com"
                        className="w-full px-4 py-3 rounded-xl bg-white/80 dark:bg-[#080A10]/90 border border-amber-900/15 dark:border-indigo-500/30 text-slate-900 dark:text-white placeholder-slate-400 text-sm focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 transition-all"
                      />
                    </div>
                  </div>

                  {/* Subject */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-mono font-semibold text-slate-700 dark:text-slate-300">
                      Subject
                    </label>
                    <input
                      type="text"
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      placeholder="Project Collaboration / Opportunity / Inquiry"
                      className="w-full px-4 py-3 rounded-xl bg-white/80 dark:bg-[#080A10]/90 border border-amber-900/15 dark:border-indigo-500/30 text-slate-900 dark:text-white placeholder-slate-400 text-sm focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 transition-all"
                    />
                  </div>

                  {/* Message */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-mono font-semibold text-slate-700 dark:text-slate-300">
                      Your Message *
                    </label>
                    <textarea
                      name="message"
                      required
                      rows={5}
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Hi Shahil, I saw your portfolio and would like to discuss..."
                      className="w-full px-4 py-3 rounded-xl bg-white/80 dark:bg-[#080A10]/90 border border-amber-900/15 dark:border-indigo-500/30 text-slate-900 dark:text-white placeholder-slate-400 text-sm focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 transition-all resize-none"
                    />
                  </div>

                  {/* Submit Button */}
                  <div className="pt-2">
                    <button
                      type="submit"
                      disabled={loading}
                      className="w-full flex items-center justify-center gap-2.5 px-8 py-4 rounded-xl font-medium text-sm md:text-base cursor-pointer select-none bg-gradient-to-r from-indigo-600 via-violet-600 to-indigo-700 hover:from-indigo-500 hover:to-indigo-600 text-white shadow-lg shadow-indigo-500/25 transition-all duration-200 disabled:opacity-50"
                    >
                      {loading ? (
                        <>
                          <Loader2 className="w-5 h-5 animate-spin" />
                          <span>Delivering Message...</span>
                        </>
                      ) : (
                        <>
                          <Send className="w-5 h-5" />
                          <span>Send Message</span>
                        </>
                      )}
                    </button>
                  </div>

                  {submitted && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="p-3.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-700 dark:text-emerald-300 text-xs font-mono flex items-center gap-2"
                    >
                      <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                      <span>Thank you! Your message has been recorded and notification sent.</span>
                    </motion.div>
                  )}
                </form>

              </GlassCard>
            </TiltCard>
          </div>

        </div>

      </div>
    </section>
  );
};

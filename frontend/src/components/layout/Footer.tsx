import React from 'react';
import { Github, Linkedin, Instagram, Mail, Phone, Heart, ArrowUp, Code2 } from 'lucide-react';
import { ProfileData } from '../../types';

interface FooterProps {
  profile: ProfileData;
  onAdminClick?: () => void;
}

export const Footer: React.FC<FooterProps> = ({ profile, onAdminClick }) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative bg-white/40 dark:bg-[#05070B] border-t border-amber-900/10 dark:border-indigo-500/20 pt-16 pb-12 overflow-hidden">
      {/* Background Accent Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-24 bg-gradient-to-r from-indigo-500/10 via-violet-500/10 to-cyan-500/10 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 pb-12 border-b border-amber-900/10 dark:border-white/10">
          {/* Col 1: Bio & Branding */}
          <div className="md:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-600 via-violet-600 to-cyan-400 p-[1.5px]">
                <div className="w-full h-full bg-[#FAF7F2] dark:bg-[#080A10] rounded-[10px] flex items-center justify-center font-display font-black text-indigo-600 dark:text-indigo-400 text-base">
                  SA
                </div>
              </div>
              <div>
                <h3 className="font-display font-bold text-xl text-slate-900 dark:text-white">
                  Shahil Ahamad
                </h3>
                <p className="text-xs font-mono text-slate-500 dark:text-slate-400">
                  BCA Student — Integral University (2024–2027)
                </p>
              </div>
            </div>

            <p className="text-sm text-slate-600 dark:text-slate-400 max-w-md leading-relaxed">
              Aspiring Software Developer & Full-Stack Engineer passionate about building scalable, high-performance web systems and exploring algorithmic engineering.
            </p>

            <div className="flex items-center gap-3 pt-2">
              <a
                href={profile.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub Profile"
                className="w-10 h-10 rounded-xl bg-white/70 dark:bg-white/5 border border-amber-900/10 dark:border-white/10 flex items-center justify-center text-slate-700 dark:text-slate-300 hover:text-indigo-600 dark:hover:text-white hover:border-indigo-500/40 hover:scale-110 transition-all"
              >
                <Github className="w-4 h-4" />
              </a>
              <a
                href={profile.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn Profile"
                className="w-10 h-10 rounded-xl bg-white/70 dark:bg-white/5 border border-amber-900/10 dark:border-white/10 flex items-center justify-center text-slate-700 dark:text-slate-300 hover:text-indigo-600 dark:hover:text-white hover:border-indigo-500/40 hover:scale-110 transition-all"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href={profile.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram Profile"
                className="w-10 h-10 rounded-xl bg-white/70 dark:bg-white/5 border border-amber-900/10 dark:border-white/10 flex items-center justify-center text-slate-700 dark:text-slate-300 hover:text-indigo-600 dark:hover:text-white hover:border-indigo-500/40 hover:scale-110 transition-all"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href={`mailto:${profile.email}`}
                aria-label="Send Email"
                className="w-10 h-10 rounded-xl bg-white/70 dark:bg-white/5 border border-amber-900/10 dark:border-white/10 flex items-center justify-center text-slate-700 dark:text-slate-300 hover:text-indigo-600 dark:hover:text-white hover:border-indigo-500/40 hover:scale-110 transition-all"
              >
                <Mail className="w-4 h-4" />
              </a>
              <a
                href={`tel:${profile.phone}`}
                aria-label="Call Phone"
                className="w-10 h-10 rounded-xl bg-white/70 dark:bg-white/5 border border-amber-900/10 dark:border-white/10 flex items-center justify-center text-slate-700 dark:text-slate-300 hover:text-indigo-600 dark:hover:text-white hover:border-indigo-500/40 hover:scale-110 transition-all"
              >
                <Phone className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Col 2: Navigation Links */}
          <div className="space-y-3">
            <h4 className="text-xs font-mono font-semibold uppercase tracking-wider text-slate-900 dark:text-slate-200">
              Quick Links
            </h4>
            <ul className="space-y-2 text-sm text-slate-600 dark:text-slate-400">
              <li><a href="#about" className="hover:text-indigo-600 dark:hover:text-white transition-colors">About Me</a></li>
              <li><a href="#skills" className="hover:text-indigo-600 dark:hover:text-white transition-colors">Technical Skills</a></li>
              <li><a href="#projects" className="hover:text-indigo-600 dark:hover:text-white transition-colors">Featured Projects</a></li>
              <li><a href="#education" className="hover:text-indigo-600 dark:hover:text-white transition-colors">Education & University</a></li>
              <li><a href="#resume" className="hover:text-indigo-600 dark:hover:text-white transition-colors">Download Resume</a></li>
            </ul>
          </div>

          {/* Col 3: Status & Admin */}
          <div className="space-y-3">
            <h4 className="text-xs font-mono font-semibold uppercase tracking-wider text-slate-900 dark:text-slate-200">
              Availability
            </h4>
            <div className="p-3.5 rounded-xl bg-white/70 dark:bg-white/5 border border-amber-900/10 dark:border-white/10 space-y-2">
              <div className="flex items-center gap-2 text-xs font-mono text-emerald-600 dark:text-emerald-400">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
                <span>Open for Opportunities</span>
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Internships, Software Development & Full-Stack Projects.
              </p>
            </div>

            <button
              onClick={onAdminClick}
              className="text-xs font-mono text-slate-500 dark:text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors pt-2 block"
            >
              🔐 Admin CMS Portal
            </button>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500 dark:text-slate-400">
          <div className="flex items-center gap-2">
            <span>© {new Date().getFullYear()} Shahil Ahamad. All rights reserved.</span>
          </div>

          <div className="flex items-center gap-4">
            <span className="font-mono text-[11px] flex items-center gap-1.5">
              <Code2 className="w-3.5 h-3.5 text-indigo-500" />
              Built with React, Three.js, Spring Boot & MySQL
            </span>

            <button
              onClick={scrollToTop}
              className="p-2 rounded-lg bg-white/60 dark:bg-white/5 hover:bg-indigo-500/20 text-slate-700 dark:text-slate-300 hover:text-indigo-600 dark:hover:text-white transition-all"
              title="Scroll to Top"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};

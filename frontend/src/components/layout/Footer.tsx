import React from 'react';
import { Github, Linkedin, Instagram, Mail, Phone, ArrowUp, Code2 } from 'lucide-react';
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
    <footer className="relative bg-transparent border-t border-violet-500/15 pt-16 pb-12 overflow-hidden">
      {/* Background Accent Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-24 bg-gradient-to-r from-violet-500/10 via-purple-500/10 to-indigo-500/10 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 pb-12 border-b border-violet-500/15">
          {/* Col 1: Bio & Branding */}
          <div className="md:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-violet-600 via-purple-500 to-indigo-400 p-[1.5px] shadow-md shadow-violet-500/20">
                <div className="w-full h-full bg-[#0D0B1E] border border-violet-500/30 rounded-[10px] flex items-center justify-center font-display font-black text-violet-200 text-base">
                  SA
                </div>
              </div>
              <div>
                <h3 className="font-display font-bold text-xl text-white">
                  Shahil Ahamad
                </h3>
                <p className="text-xs font-mono text-violet-300/80">
                  BCA Student — Integral University (2024–2027)
                </p>
              </div>
            </div>

            <p className="text-sm text-slate-300 max-w-md leading-relaxed">
              Aspiring Software Developer & Cloud/Full-Stack Engineer passionate about building scalable, high-performance systems and exploring modern computational architectures.
            </p>

            <div className="flex items-center gap-3 pt-2">
              <a
                href={profile.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub Profile"
                className="w-10 h-10 rounded-xl bg-white/[0.045] border border-violet-500/20 flex items-center justify-center text-slate-200 hover:text-white hover:border-violet-400/40 hover:bg-violet-500/15 hover:scale-110 transition-all"
              >
                <Github className="w-4 h-4" />
              </a>
              <a
                href={profile.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn Profile"
                className="w-10 h-10 rounded-xl bg-white/[0.045] border border-violet-500/20 flex items-center justify-center text-slate-200 hover:text-white hover:border-violet-400/40 hover:bg-violet-500/15 hover:scale-110 transition-all"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href={profile.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram Profile"
                className="w-10 h-10 rounded-xl bg-white/[0.045] border border-violet-500/20 flex items-center justify-center text-slate-200 hover:text-white hover:border-violet-400/40 hover:bg-violet-500/15 hover:scale-110 transition-all"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href={`mailto:${profile.email}`}
                aria-label="Send Email"
                className="w-10 h-10 rounded-xl bg-white/[0.045] border border-violet-500/20 flex items-center justify-center text-slate-200 hover:text-white hover:border-violet-400/40 hover:bg-violet-500/15 hover:scale-110 transition-all"
              >
                <Mail className="w-4 h-4" />
              </a>
              <a
                href={`tel:${profile.phone}`}
                aria-label="Call Phone"
                className="w-10 h-10 rounded-xl bg-white/[0.045] border border-violet-500/20 flex items-center justify-center text-slate-200 hover:text-white hover:border-violet-400/40 hover:bg-violet-500/15 hover:scale-110 transition-all"
              >
                <Phone className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Col 2: Navigation Links */}
          <div className="space-y-3">
            <h4 className="text-xs font-mono font-semibold uppercase tracking-wider text-white">
              Quick Links
            </h4>
            <ul className="space-y-2 text-sm text-slate-300">
              <li><a href="#about" className="hover:text-violet-300 transition-colors">About Me</a></li>
              <li><a href="#skills" className="hover:text-violet-300 transition-colors">Technical Skills</a></li>
              <li><a href="#projects" className="hover:text-violet-300 transition-colors">Featured Projects</a></li>
              <li><a href="#education" className="hover:text-violet-300 transition-colors">Education & University</a></li>
              <li><a href="#resume" className="hover:text-violet-300 transition-colors">Download Resume</a></li>
            </ul>
          </div>

          {/* Col 3: Status & Admin */}
          <div className="space-y-3">
            <h4 className="text-xs font-mono font-semibold uppercase tracking-wider text-white">
              Availability
            </h4>
            <div className="p-3.5 rounded-xl bg-white/[0.045] border border-violet-500/15 space-y-2">
              <div className="flex items-center gap-2 text-xs font-mono text-emerald-400">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                <span>Open for Opportunities</span>
              </div>
              <p className="text-xs text-slate-400">
                Internships, Python/Cloud Backend & Full-Stack Roles.
              </p>
            </div>

            <button
              onClick={onAdminClick}
              className="text-xs font-mono text-slate-400 hover:text-violet-300 transition-colors pt-2 block cursor-pointer"
            >
              🔐 Admin CMS Portal
            </button>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <div className="flex items-center gap-2">
            <span>© {new Date().getFullYear()} Shahil Ahamad. All rights reserved.</span>
          </div>

          <div className="flex items-center gap-4">
            <span className="font-mono text-[11px] flex items-center gap-1.5 text-slate-400">
              <Code2 className="w-3.5 h-3.5 text-violet-400" />
              Built with React, Three.js, Spring Boot & MySQL
            </span>

            <button
              onClick={scrollToTop}
              className="p-2 rounded-lg bg-white/[0.045] border border-violet-500/20 hover:bg-violet-500/15 text-violet-200 hover:text-white transition-all cursor-pointer"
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

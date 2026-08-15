import React from 'react';
import { motion } from 'framer-motion';
import { 
  ArrowRight, 
  Download, 
  Mail, 
  Github, 
  Linkedin, 
  Instagram, 
  Sparkles, 
  Code2, 
  CheckCircle2, 
  Cpu, 
  Server 
} from 'lucide-react';
import { ProfileData } from '../../types';
import { HeroCanvas3D } from '../3d/HeroCanvas3D';
import { FloatingTechBadges } from '../3d/FloatingTechBadges';
import { TiltCard } from '../ui/TiltCard';
import { MagneticButton } from '../ui/MagneticButton';
import { GlowBadge } from '../ui/GlowBadge';

interface HeroSectionProps {
  profile: ProfileData;
  onProjectClick?: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ profile }) => {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center pt-28 pb-16 overflow-hidden"
    >
      {/* 3D Canvas in Background / Interactive Hero Field */}
      <div className="absolute inset-0 z-0 opacity-80 dark:opacity-90 pointer-events-none">
        <HeroCanvas3D />
      </div>

      {/* Floating 3D Tech Tokens */}
      <FloatingTechBadges />

      {/* Hero Content Container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Hero Text & CTAs (7 cols) */}
          <div className="lg:col-span-7 text-center lg:text-left space-y-6">
            
            {/* Status Pill Badge */}
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2"
            >
              <GlowBadge variant="green" pulse={true} icon={<Sparkles className="w-3.5 h-3.5" />}>
                BCA Student • Integral University (2024–2027)
              </GlowBadge>
            </motion.div>

            {/* Greeting & Headline */}
            <div className="space-y-2">
              <motion.p
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="text-base sm:text-lg font-mono text-indigo-600 dark:text-indigo-400 font-semibold tracking-wide"
              >
                Hi, I'm
              </motion.p>

              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="text-4xl sm:text-6xl xl:text-7xl font-display font-extrabold tracking-tight text-slate-900 dark:text-white"
              >
                Shahil{' '}
                <span className="bg-gradient-to-r from-indigo-600 via-violet-600 to-cyan-500 bg-clip-text text-transparent">
                  Ahamad
                </span>
              </motion.h1>

              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="text-sm sm:text-lg md:text-xl font-mono font-bold tracking-wider text-slate-700 dark:text-slate-300 uppercase pt-2"
              >
                ASPIRING SOFTWARE DEVELOPER & FULL-STACK DEVELOPER
              </motion.h2>
            </div>

            {/* Short Introduction */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="text-base sm:text-lg text-slate-600 dark:text-slate-300 max-w-2xl mx-auto lg:mx-0 leading-relaxed"
            >
              Passionate about engineering robust, scalable software architectures using Java, Spring Boot, React, and modern cloud technologies. Building practical systems with clean code and algorithmic precision.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="flex flex-wrap items-center justify-center lg:justify-start gap-4 pt-4"
            >
              <MagneticButton
                href="#projects"
                variant="primary"
                icon={<ArrowRight className="w-4 h-4" />}
              >
                View Projects
              </MagneticButton>

              <MagneticButton
                href={profile.resumeUrl}
                download="Shahil_Ahamad_Resume.pdf"
                variant="outline"
                icon={<Download className="w-4 h-4" />}
              >
                Download Resume
              </MagneticButton>

              <MagneticButton
                href="#contact"
                variant="glass"
                icon={<Mail className="w-4 h-4 text-indigo-500" />}
              >
                Contact Me
              </MagneticButton>
            </motion.div>

            {/* Social Links & Metrics */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="pt-6 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-6 text-sm text-slate-600 dark:text-slate-400"
            >
              <div className="flex items-center gap-3">
                <a
                  href={profile.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Shahil's GitHub"
                  className="p-2.5 rounded-xl bg-white/70 dark:bg-white/5 border border-amber-900/10 dark:border-white/10 hover:text-indigo-600 dark:hover:text-white hover:scale-110 transition-all shadow-sm"
                >
                  <Github className="w-5 h-5" />
                </a>
                <a
                  href={profile.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Shahil's LinkedIn"
                  className="p-2.5 rounded-xl bg-white/70 dark:bg-white/5 border border-amber-900/10 dark:border-white/10 hover:text-indigo-600 dark:hover:text-white hover:scale-110 transition-all shadow-sm"
                >
                  <Linkedin className="w-5 h-5" />
                </a>
                <a
                  href={profile.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Shahil's Instagram"
                  className="p-2.5 rounded-xl bg-white/70 dark:bg-white/5 border border-amber-900/10 dark:border-white/10 hover:text-indigo-600 dark:hover:text-white hover:scale-110 transition-all shadow-sm"
                >
                  <Instagram className="w-5 h-5" />
                </a>
              </div>

              <div className="hidden sm:block h-6 w-px bg-amber-900/20 dark:bg-white/20" />

              <div className="flex items-center gap-6 text-xs font-mono">
                <div>
                  <span className="font-bold text-slate-900 dark:text-white text-sm">350+</span>
                  <span className="block text-slate-500">DSA Solved</span>
                </div>
                <div>
                  <span className="font-bold text-slate-900 dark:text-white text-sm">12+</span>
                  <span className="block text-slate-500">Projects</span>
                </div>
                <div>
                  <span className="font-bold text-slate-900 dark:text-white text-sm">2024–27</span>
                  <span className="block text-slate-500">Integral Univ.</span>
                </div>
              </div>
            </motion.div>

          </div>

          {/* Right Column: 3D / Glass Profile Card with Uploaded Photo (5 cols) */}
          <div className="lg:col-span-5 flex justify-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="w-full max-w-sm sm:max-w-md"
            >
              <TiltCard maxTilt={10} scale={1.03}>
                <div className="relative rounded-3xl p-3 sm:p-4 bg-white/80 dark:bg-[#0E1324]/85 backdrop-blur-2xl border border-amber-900/15 dark:border-indigo-500/30 shadow-2xl shadow-indigo-500/10 dark:shadow-indigo-500/20">
                  
                  {/* Photo Container with Glass Frame */}
                  <div className="relative rounded-2xl overflow-hidden aspect-[4/5] bg-gradient-to-tr from-slate-900 to-indigo-950">
                    <img
                      src={profile.avatarUrl || "/assets/shahil-profile.jpg"}
                      alt="Shahil Ahamad - Developer Portfolio"
                      className="w-full h-full object-cover object-center transition-transform duration-700 hover:scale-105"
                      onError={(e) => {
                        // fallback to uploaded media path if needed
                        (e.target as HTMLImageElement).src = "/assets/shahil-profile.jpg";
                      }}
                    />

                    {/* Gradient Inner Shadow */}
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent pointer-events-none" />

                    {/* Floating Tech Pill on Photo */}
                    <div className="absolute top-3 left-3">
                      <div className="flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-mono font-medium bg-slate-950/80 backdrop-blur-md text-emerald-300 border border-emerald-500/30 shadow-lg">
                        <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                        <span>Integral Univ. • BCA</span>
                      </div>
                    </div>

                    {/* Bottom Info Overlay */}
                    <div className="absolute bottom-3 left-3 right-3 p-3 rounded-xl bg-slate-950/80 backdrop-blur-xl border border-white/10 text-white space-y-1">
                      <div className="flex items-center justify-between">
                        <h3 className="font-display font-bold text-base text-white">
                          Shahil Ahamad
                        </h3>
                        <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-indigo-500/30 text-indigo-300 border border-indigo-500/40">
                          Full-Stack Dev
                        </span>
                      </div>
                      <p className="text-[11px] text-slate-300 flex items-center gap-2">
                        <Server className="w-3 h-3 text-cyan-400" />
                        <span>Java • Spring Boot • React • MySQL</span>
                      </p>
                    </div>
                  </div>

                  {/* Quick Card Footer Highlights */}
                  <div className="mt-3 grid grid-cols-2 gap-2 pt-2 border-t border-amber-900/10 dark:border-white/10 text-xs font-mono">
                    <div className="flex items-center gap-2 px-2.5 py-1.5 rounded-lg bg-amber-500/10 dark:bg-white/5 text-amber-900 dark:text-slate-300">
                      <Cpu className="w-3.5 h-3.5 text-amber-600 dark:text-indigo-400" />
                      <span>Software Arch.</span>
                    </div>
                    <div className="flex items-center gap-2 px-2.5 py-1.5 rounded-lg bg-indigo-500/10 dark:bg-white/5 text-indigo-900 dark:text-slate-300">
                      <Code2 className="w-3.5 h-3.5 text-indigo-600 dark:text-cyan-400" />
                      <span>Clean Code</span>
                    </div>
                  </div>

                </div>
              </TiltCard>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
};

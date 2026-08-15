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
  Cloud,
  FileCode2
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
      {/* 3D Canvas in Background: Subtle 3D Glass Objects, Airflow Trails, and Minimal Atmosphere */}
      <div className="absolute inset-0 z-0 opacity-90 pointer-events-none">
        <HeroCanvas3D />
      </div>

      {/* Floating 3D Tech Tokens (Unobtrusive & Refined) */}
      <FloatingTechBadges />

      {/* Hero Content Container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          
          {/* Left Column: Hero Text & CTAs (7 cols) */}
          <div className="lg:col-span-7 text-center lg:text-left space-y-6">
            
            {/* Status Pill Badge */}
            <motion.div
              initial={{ opacity: 0, y: -15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2"
            >
              <GlowBadge variant="violet" pulse={true} icon={<Sparkles className="w-3.5 h-3.5 text-violet-300" />}>
                BCA Student • Integral University (2024–2027)
              </GlowBadge>
            </motion.div>

            {/* Greeting & Headline */}
            <div className="space-y-3">
              <motion.p
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="text-sm sm:text-base font-mono text-violet-400 font-semibold tracking-wider uppercase"
              >
                Hi, I'm
              </motion.p>

              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="text-4xl sm:text-6xl xl:text-7xl font-display font-extrabold tracking-tight text-white leading-[1.1]"
              >
                <span className="text-gradient-violet">Shahil Ahamad</span>
              </motion.h1>

              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="text-base sm:text-lg md:text-xl font-display font-semibold text-violet-300 tracking-tight"
              >
                Python Developer • Cloud & Backend Engineer • Full-Stack
              </motion.h2>
            </div>

            {/* Short Introduction */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="text-base sm:text-lg text-slate-300 max-w-2xl mx-auto lg:mx-0 leading-relaxed font-normal"
            >
              Engineering robust, scalable software architectures using Python, AWS Cloud, Java, and modern 3D web technologies. Crafting high-performance backends and intuitive user experiences with clean code and algorithmic precision.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="flex flex-wrap items-center justify-center lg:justify-start gap-4 pt-3"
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
                icon={<Download className="w-4 h-4 text-violet-300" />}
              >
                Download Resume
              </MagneticButton>

              <MagneticButton
                href="#contact"
                variant="glass"
                icon={<Mail className="w-4 h-4 text-violet-300" />}
              >
                Contact Me
              </MagneticButton>
            </motion.div>

            {/* Social Links & Metrics */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="pt-4 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-6 text-sm text-slate-300"
            >
              <div className="flex items-center gap-3">
                <a
                  href={profile.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Shahil's GitHub"
                  className="p-2.5 rounded-xl bg-white/[0.045] border border-violet-500/20 text-slate-200 hover:text-white hover:border-violet-400/40 hover:bg-violet-500/15 hover:scale-105 transition-all shadow-sm"
                >
                  <Github className="w-5 h-5" />
                </a>
                <a
                  href={profile.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Shahil's LinkedIn"
                  className="p-2.5 rounded-xl bg-white/[0.045] border border-violet-500/20 text-slate-200 hover:text-white hover:border-violet-400/40 hover:bg-violet-500/15 hover:scale-105 transition-all shadow-sm"
                >
                  <Linkedin className="w-5 h-5" />
                </a>
                <a
                  href={profile.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Shahil's Instagram"
                  className="p-2.5 rounded-xl bg-white/[0.045] border border-violet-500/20 text-slate-200 hover:text-white hover:border-violet-400/40 hover:bg-violet-500/15 hover:scale-105 transition-all shadow-sm"
                >
                  <Instagram className="w-5 h-5" />
                </a>
              </div>

              <div className="hidden sm:block h-6 w-px bg-violet-500/25" />

              <div className="flex items-center gap-6 text-xs font-mono">
                <div>
                  <span className="font-bold text-white text-sm">350+</span>
                  <span className="block text-slate-400">DSA Solved</span>
                </div>
                <div>
                  <span className="font-bold text-white text-sm">12+</span>
                  <span className="block text-slate-400">Projects</span>
                </div>
                <div>
                  <span className="font-bold text-white text-sm">2024–27</span>
                  <span className="block text-slate-400">Integral Univ.</span>
                </div>
              </div>
            </motion.div>

          </div>

          {/* Right Column: Sleek 3D Glass Profile Card with Framed Photo (5 cols) */}
          <div className="lg:col-span-5 flex justify-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 25 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="w-full max-w-[330px] sm:max-w-[360px]"
            >
              <TiltCard maxTilt={7} scale={1.01} glowColor="rgba(167, 139, 250, 0.16)">
                <div className="relative rounded-2xl p-2.5 sm:p-3 bg-white/[0.045] backdrop-blur-2xl border border-violet-400/25 shadow-[0_0_35px_rgba(167,139,250,0.18)]">
                  
                  {/* Photo Container with Natural Crop & Proportions */}
                  <div className="relative rounded-xl overflow-hidden aspect-[4/5] bg-[#07060F] border border-violet-400/20">
                    <img
                      src={profile.avatarUrl || "/assets/shahil-profile.jpg"}
                      alt="Shahil Ahamad - Developer Portfolio"
                      className="w-full h-full object-cover object-[center_18%] transition-transform duration-700 hover:scale-[1.02]"
                      onError={(e) => {
                        (e.target as HTMLImageElement).src = "/assets/shahil-profile.jpg";
                      }}
                    />

                    {/* Subtle Gradient Shadow for text integration */}
                    <div className="absolute inset-0 bg-gradient-to-t from-[#080711]/95 via-[#080711]/25 to-transparent pointer-events-none" />

                    {/* Floating Tech Pill on Photo */}
                    <div className="absolute top-2.5 left-2.5">
                      <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-mono font-medium bg-[#080711]/85 backdrop-blur-md text-violet-200 border border-violet-400/25 shadow-md">
                        <span className="w-2 h-2 rounded-full bg-violet-400 animate-pulse" />
                        <span>Integral Univ. • BCA</span>
                      </div>
                    </div>

                    {/* Integrated Bottom Info Overlay */}
                    <div className="absolute bottom-2.5 left-2.5 right-2.5 p-2.5 rounded-lg bg-[#0C0A1C]/85 backdrop-blur-xl border border-violet-400/20 text-white space-y-0.5">
                      <div className="flex items-center justify-between">
                        <h3 className="font-display font-bold text-sm text-white">
                          Shahil Ahamad
                        </h3>
                        <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-violet-500/20 text-violet-200 border border-violet-400/30">
                          Python & Cloud
                        </span>
                      </div>
                      <p className="text-[11px] text-slate-300 flex items-center gap-1.5 pt-0.5">
                        <Cloud className="w-3 h-3 text-violet-400 shrink-0" />
                        <span className="truncate">Python • AWS • Spring Boot • React</span>
                      </p>
                    </div>
                  </div>

                  {/* Quick Card Footer Highlights */}
                  <div className="mt-2.5 grid grid-cols-2 gap-2 pt-2 border-t border-violet-500/15 text-xs font-mono">
                    <div className="flex items-center gap-2 px-2.5 py-1.5 rounded-lg bg-violet-500/10 text-violet-200 border border-violet-500/15">
                      <FileCode2 className="w-3.5 h-3.5 text-violet-400" />
                      <span className="truncate">Python & Cloud</span>
                    </div>
                    <div className="flex items-center gap-2 px-2.5 py-1.5 rounded-lg bg-indigo-500/10 text-indigo-200 border border-indigo-500/15">
                      <Code2 className="w-3.5 h-3.5 text-indigo-400" />
                      <span className="truncate">Clean Architecture</span>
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





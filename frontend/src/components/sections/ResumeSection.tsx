import React from 'react';
import { motion } from 'framer-motion';
import { Download, FileText, CheckCircle2, ArrowRight, Sparkles } from 'lucide-react';
import { ProfileData } from '../../types';
import { SectionHeading } from '../ui/SectionHeading';
import { GlassCard } from '../ui/GlassCard';
import { MagneticButton } from '../ui/MagneticButton';

interface ResumeSectionProps {
  profile: ProfileData;
}

export const ResumeSection: React.FC<ResumeSectionProps> = ({ profile }) => {
  return (
    <section id="resume" className="py-20 lg:py-24 relative overflow-hidden bg-transparent scroll-mt-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <SectionHeading
          badge="Curriculum Vitae"
          title="Resume & Professional Summary"
          subtitle="A concise synthesis of academic accomplishments, cloud & software architecture proficiency, and engineering contributions."
        />

        <div className="max-w-4xl mx-auto">
          <GlassCard className="p-8 sm:p-10" glow glowColor="violet">
            
            {/* Top Resume Header */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 pb-8 border-b border-violet-500/15">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <FileText className="w-6 h-6 text-violet-400" />
                  <h3 className="text-2xl sm:text-3xl font-display font-bold text-white tracking-tight">
                    {profile.name}
                  </h3>
                </div>
                <p className="text-xs sm:text-sm font-mono text-violet-300 font-medium">
                  {profile.tagline}
                </p>
                <p className="text-xs text-slate-400 font-mono">
                  Integral University, Lucknow • {profile.email} • {profile.phone}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <MagneticButton
                  href={profile.resumeUrl}
                  download="Shahil_Ahamad_Resume.pdf"
                  variant="primary"
                  icon={<Download className="w-4 h-4" />}
                >
                  Download PDF
                </MagneticButton>
              </div>
            </div>

            {/* Resume Summary Highlights */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 py-8 border-b border-violet-500/15 text-xs sm:text-sm">
              
              {/* Core Competencies */}
              <div className="space-y-3">
                <h4 className="font-mono font-semibold uppercase text-xs tracking-wider text-white flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-violet-400" />
                  <span>Core Competencies</span>
                </h4>
                <ul className="space-y-2 text-slate-300 font-normal">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span><span className="text-white font-medium">Cloud & DevOps:</span> AWS (EC2, S3, RDS), Docker, CI/CD Pipelines, Linux CLI</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span><span className="text-white font-medium">Backend:</span> Python 3, Java 21, Spring Boot 3, REST APIs, Spring Security (JWT)</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span><span className="text-white font-medium">Frontend:</span> React 18, TypeScript, Tailwind CSS, Three.js, Framer Motion</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span><span className="text-white font-medium">Databases:</span> MySQL 8, JPA/Hibernate, Database Schema Design & Indexing</span>
                  </li>
                </ul>
              </div>

              {/* Education & Achievements */}
              <div className="space-y-3">
                <h4 className="font-mono font-semibold uppercase text-xs tracking-wider text-white flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-indigo-400" />
                  <span>Education & Highlights</span>
                </h4>
                <ul className="space-y-2 text-slate-300 font-normal">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-violet-400 shrink-0 mt-0.5" />
                    <span><span className="text-white font-medium">BCA Undergraduate:</span> Integral University, Lucknow (2024–2027)</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-violet-400 shrink-0 mt-0.5" />
                    <span><span className="text-white font-medium">Event-Club Project:</span> Full-stack event registration platform</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-violet-400 shrink-0 mt-0.5" />
                    <span><span className="text-white font-medium">Linux Command Guide:</span> Open-source system administration handbook</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-violet-400 shrink-0 mt-0.5" />
                    <span><span className="text-white font-medium">Problem Solving:</span> 350+ solved challenges on LeetCode & HackerRank</span>
                  </li>
                </ul>
              </div>

            </div>

            {/* Bottom Contact Callout */}
            <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
              <p className="text-xs font-mono text-slate-400 text-center sm:text-left">
                Looking for Python Developer, Cloud/Backend, or Full-Stack roles & internships?
              </p>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 text-xs font-mono font-bold text-violet-300 hover:text-white hover:underline cursor-pointer"
              >
                <span>Initiate Conversation</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>

          </GlassCard>
        </div>

      </div>
    </section>
  );
};

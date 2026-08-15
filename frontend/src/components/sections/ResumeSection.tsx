import React from 'react';
import { motion } from 'framer-motion';
import { Download, FileText, CheckCircle2, ArrowRight, Eye, Sparkles } from 'lucide-react';
import { ProfileData } from '../../types';
import { SectionHeading } from '../ui/SectionHeading';
import { GlassCard } from '../ui/GlassCard';
import { MagneticButton } from '../ui/MagneticButton';

interface ResumeSectionProps {
  profile: ProfileData;
}

export const ResumeSection: React.FC<ResumeSectionProps> = ({ profile }) => {
  return (
    <section id="resume" className="py-20 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <SectionHeading
          badge="Curriculum Vitae"
          title="Resume & Professional Summary"
          subtitle="A concise synthesis of academic accomplishments, enterprise tech stack proficiency, and engineering contributions."
        />

        <div className="max-w-4xl mx-auto">
          <GlassCard className="p-8 sm:p-10" glow glowColor="indigo">
            
            {/* Top Resume Header */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 pb-8 border-b border-amber-900/10 dark:border-white/10">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <FileText className="w-6 h-6 text-indigo-500" />
                  <h3 className="text-2xl sm:text-3xl font-display font-extrabold text-slate-900 dark:text-white">
                    {profile.name}
                  </h3>
                </div>
                <p className="text-xs sm:text-sm font-mono text-indigo-600 dark:text-indigo-400 font-semibold">
                  {profile.tagline}
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400">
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
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 py-8 border-b border-amber-900/10 dark:border-white/10 text-xs sm:text-sm">
              
              {/* Core Competencies */}
              <div className="space-y-3">
                <h4 className="font-mono font-bold uppercase text-xs tracking-wider text-slate-900 dark:text-slate-200 flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-indigo-500" />
                  <span>Core Competencies</span>
                </h4>
                <ul className="space-y-2 text-slate-600 dark:text-slate-300">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                    <span><strong>Backend:</strong> Java 21, Spring Boot 3, Spring Security, JWT, JPA/Hibernate</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                    <span><strong>Frontend:</strong> React 18, TypeScript, Tailwind CSS, Three.js, Framer Motion</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                    <span><strong>Databases:</strong> MySQL 8, Flyway Migrations, Indexing & Query Tuning</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                    <span><strong>DevOps & Tools:</strong> Linux/Bash, Docker, Git/GitHub, Postman, Swagger</span>
                  </li>
                </ul>
              </div>

              {/* Education & Achievements */}
              <div className="space-y-3">
                <h4 className="font-mono font-bold uppercase text-xs tracking-wider text-slate-900 dark:text-slate-200 flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-violet-500" />
                  <span>Education & Highlights</span>
                </h4>
                <ul className="space-y-2 text-slate-600 dark:text-slate-300">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-indigo-500 shrink-0 mt-0.5" />
                    <span><strong>BCA Undergraduate:</strong> Integral University (2024–2027)</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-indigo-500 shrink-0 mt-0.5" />
                    <span><strong>Event-Club Project:</strong> Full-stack event registration platform</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-indigo-500 shrink-0 mt-0.5" />
                    <span><strong>Linux Command Guide:</strong> Open-source system administration handbook</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-indigo-500 shrink-0 mt-0.5" />
                    <span><strong>Problem Solving:</strong> 350+ solved challenges on LeetCode & HackerRank</span>
                  </li>
                </ul>
              </div>

            </div>

            {/* Bottom Contact Callout */}
            <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
              <p className="text-xs font-mono text-slate-500 dark:text-slate-400 text-center sm:text-left">
                Looking for Software Developer / Full-Stack Developer roles & internships?
              </p>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 text-xs font-mono font-bold text-indigo-600 dark:text-indigo-400 hover:underline"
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

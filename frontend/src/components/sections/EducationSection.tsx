import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Calendar, MapPin, BookOpen, Award, CheckCircle2 } from 'lucide-react';
import { EducationItem } from '../../types';
import { SectionHeading } from '../ui/SectionHeading';
import { GlassCard } from '../ui/GlassCard';
import { TiltCard } from '../ui/TiltCard';

interface EducationSectionProps {
  education: EducationItem[];
}

export const EducationSection: React.FC<EducationSectionProps> = ({ education }) => {
  return (
    <section id="education" className="py-20 lg:py-24 relative overflow-hidden bg-transparent scroll-mt-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <SectionHeading
          badge="Academic Background"
          title="Education & Technical Foundations"
          subtitle="Rigorous academic grounding in computer applications, software engineering paradigms, and data systems."
        />

        <div className="max-w-4xl mx-auto space-y-6">
          {education.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
            >
              <TiltCard maxTilt={4} scale={1.01} glowColor="rgba(167, 139, 250, 0.16)">
                <GlassCard className="p-6 sm:p-8" glow glowColor="violet">
                  
                  <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 pb-6 border-b border-violet-500/15">
                    <div className="flex items-start gap-4">
                      <div className="p-3.5 rounded-2xl bg-violet-500/10 text-violet-300 border border-violet-400/25 shrink-0 shadow-sm">
                        <GraduationCap className="w-7 h-7" />
                      </div>
                      <div className="space-y-1">
                        <h3 className="text-xl sm:text-2xl font-display font-bold text-white tracking-tight">
                          {item.institution}
                        </h3>
                        <p className="text-sm font-medium text-violet-300 font-mono">
                          {item.degree} • {item.field}
                        </p>
                        <div className="flex flex-wrap items-center gap-4 text-xs font-mono text-slate-400 pt-1">
                          <span className="flex items-center gap-1.5">
                            <Calendar className="w-3.5 h-3.5 text-violet-400" />
                            {item.duration}
                          </span>
                          <span className="flex items-center gap-1.5">
                            <MapPin className="w-3.5 h-3.5 text-violet-400" />
                            {item.location}
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="shrink-0">
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono font-medium bg-emerald-500/10 text-emerald-400 border border-emerald-500/30">
                        <Award className="w-3.5 h-3.5" />
                        <span>{item.status}</span>
                      </span>
                    </div>
                  </div>

                  {/* Description */}
                  <p className="text-sm text-slate-300 leading-relaxed font-normal my-5">
                    {item.description}
                  </p>

                  {/* Coursework Grid */}
                  <div className="space-y-3 pt-2">
                    <h4 className="text-xs font-mono font-semibold uppercase tracking-wider text-white flex items-center gap-2">
                      <BookOpen className="w-4 h-4 text-violet-400" />
                      <span>Key Curriculum & Academic Focus Areas</span>
                    </h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2.5">
                      {item.courses.map((course, cIdx) => (
                        <div
                          key={cIdx}
                          className="flex items-center gap-2 p-2.5 rounded-xl bg-white/[0.045] border border-violet-500/15 text-xs font-mono text-slate-200 font-normal hover:border-violet-400/30 transition-colors"
                        >
                          <CheckCircle2 className="w-3.5 h-3.5 text-violet-400 shrink-0" />
                          <span>{course}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Highlights */}
                  {item.highlights && item.highlights.length > 0 && (
                    <div className="mt-5 pt-5 border-t border-violet-500/15 space-y-2">
                      <h4 className="text-xs font-mono font-semibold uppercase tracking-wider text-white">
                        Academic Highlights
                      </h4>
                      <ul className="space-y-1.5 text-xs text-slate-300">
                        {item.highlights.map((hl, hIdx) => (
                          <li key={hIdx} className="flex items-start gap-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-violet-400 mt-1.5 shrink-0" />
                            <span>{hl}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                </GlassCard>
              </TiltCard>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};

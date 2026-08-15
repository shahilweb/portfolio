import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, Calendar, MapPin, CheckCircle2, GitPullRequest, Code2, Terminal } from 'lucide-react';
import { ExperienceItem } from '../../types';
import { SectionHeading } from '../ui/SectionHeading';
import { GlassCard } from '../ui/GlassCard';
import { TiltCard } from '../ui/TiltCard';

interface ExperienceSectionProps {
  experience: ExperienceItem[];
}

export const ExperienceSection: React.FC<ExperienceSectionProps> = ({ experience }) => {
  const typeIcons: { [key: string]: React.ReactNode } = {
    'Personal Development': <Code2 className="w-5 h-5 text-violet-400" />,
    'Open Source': <GitPullRequest className="w-5 h-5 text-indigo-400" />,
    'Hackathon & Challenge': <Terminal className="w-5 h-5 text-purple-400" />,
    'Education & Milestone': <Briefcase className="w-5 h-5 text-violet-400" />,
  };

  return (
    <section id="experience" className="py-20 lg:py-24 relative overflow-hidden bg-transparent scroll-mt-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <SectionHeading
          badge="Learning Journey"
          title="Practical Experience & Technical Milestones"
          subtitle="A continuous trajectory of engineering scalable software, cloud systems, and open-source developer resources."
        />

        <div className="relative max-w-4xl mx-auto">
          {/* Vertical Timeline Line */}
          <div className="absolute left-4 sm:left-1/2 top-4 bottom-4 -translate-x-1/2 w-0.5 bg-gradient-to-b from-violet-500 via-purple-500 to-transparent opacity-35" />

          <div className="space-y-12">
            {experience.map((item, idx) => {
              const isEven = idx % 2 === 0;

              return (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  className={`relative flex flex-col sm:flex-row items-center gap-8 ${
                    isEven ? 'sm:flex-row-reverse' : ''
                  }`}
                >
                  {/* Timeline Center Node */}
                  <div className="absolute left-4 sm:left-1/2 -translate-x-1/2 w-9 h-9 rounded-full bg-[#080711] border-2 border-violet-400 shadow-lg shadow-violet-500/25 flex items-center justify-center z-20">
                    <span className="w-2.5 h-2.5 rounded-full bg-violet-400 animate-pulse" />
                  </div>

                  {/* Card Content Container */}
                  <div className="w-full sm:w-1/2 pl-12 sm:pl-0">
                    <TiltCard maxTilt={4} scale={1.01} glowColor="rgba(167, 139, 250, 0.16)">
                      <GlassCard className="p-5 sm:p-6" glow glowColor="violet">
                        
                        <div className="flex items-start justify-between gap-3 mb-3">
                          <div className="flex items-center gap-2.5">
                            <div className="p-2 rounded-lg bg-violet-500/10 border border-violet-400/20 text-violet-300">
                              {typeIcons[item.type] || <Briefcase className="w-4 h-4 text-violet-400" />}
                            </div>
                            <div>
                              <h3 className="font-display font-bold text-lg text-white tracking-tight">
                                {item.title}
                              </h3>
                              <p className="text-xs font-mono text-violet-300 font-medium">
                                {item.organization}
                              </p>
                            </div>
                          </div>
                        </div>

                        <div className="flex items-center gap-4 text-xs font-mono text-slate-400 mb-3">
                          <span className="flex items-center gap-1">
                            <Calendar className="w-3.5 h-3.5 text-violet-400" />
                            {item.period}
                          </span>
                          <span className="flex items-center gap-1">
                            <MapPin className="w-3.5 h-3.5 text-violet-400" />
                            {item.location}
                          </span>
                        </div>

                        <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-normal mb-3">
                          {item.description}
                        </p>

                        {/* Achievements */}
                        <div className="space-y-1.5 pt-2 border-t border-violet-500/15">
                          {item.achievements.map((ach, aIdx) => (
                            <div key={aIdx} className="flex items-start gap-2 text-xs text-slate-300 font-normal">
                              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                              <span>{ach}</span>
                            </div>
                          ))}
                        </div>

                        {/* Tech Tags */}
                        {item.technologies && item.technologies.length > 0 && (
                          <div className="flex flex-wrap gap-1.5 mt-3 pt-2.5 border-t border-violet-500/15">
                            {item.technologies.map((tech) => (
                              <span
                                key={tech}
                                className="px-2 py-0.5 rounded text-[10px] font-mono bg-violet-500/10 text-violet-200 border border-violet-500/20"
                              >
                                {tech}
                              </span>
                            ))}
                          </div>
                        )}

                      </GlassCard>
                    </TiltCard>
                  </div>

                  {/* Empty Spacer on opposite side */}
                  <div className="hidden sm:block w-1/2" />
                </motion.div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
};

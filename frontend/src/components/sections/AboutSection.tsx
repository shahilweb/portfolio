import React from 'react';
import { motion } from 'framer-motion';
import { 
  GraduationCap, 
  Code, 
  Terminal, 
  Database, 
  CheckCircle2, 
  MapPin, 
  Calendar, 
  Mail, 
  Sparkles,
  BookOpen
} from 'lucide-react';
import { ProfileData } from '../../types';
import { SectionHeading } from '../ui/SectionHeading';
import { GlassCard } from '../ui/GlassCard';
import { TiltCard } from '../ui/TiltCard';

interface AboutSectionProps {
  profile: ProfileData;
}

export const AboutSection: React.FC<AboutSectionProps> = ({ profile }) => {
  const highlights = [
    {
      icon: <GraduationCap className="w-5 h-5 text-indigo-500" />,
      title: "BCA Undergraduate (2024–2027)",
      desc: "Pursuing Bachelor of Computer Applications at Integral University, Lucknow with high dedication."
    },
    {
      icon: <Code className="w-5 h-5 text-violet-500" />,
      title: "Full-Stack Development",
      desc: "Architecting backend microservices and REST APIs with Java & Spring Boot, paired with modern React & TypeScript frontends."
    },
    {
      icon: <Terminal className="w-5 h-5 text-cyan-500" />,
      title: "Systems & Linux Enthusiast",
      desc: "Author of the Linux Command Guide with practical experience in bash automation, permissions, and POSIX workflows."
    },
    {
      icon: <Database className="w-5 h-5 text-amber-500" />,
      title: "Relational Modeling & Performance",
      desc: "Strong grasp of database normalization, indexing, query optimization, ACID transactions, and Flyway versioning."
    }
  ];

  return (
    <section id="about" className="py-20 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <SectionHeading
          badge="About Me"
          title="Building Scalable Systems & Mastering Computation"
          subtitle="Combining academic rigor at Integral University with real-world project development and algorithmic problem solving."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* Left Column: Story & Philosophy (7 cols) */}
          <div className="lg:col-span-7 space-y-6">
            <GlassCard className="p-6 sm:p-8" glow glowColor="indigo">
              <div className="space-y-4">
                <div className="flex items-center gap-2 text-xs font-mono font-bold text-indigo-600 dark:text-indigo-400 uppercase tracking-wider">
                  <Sparkles className="w-4 h-4" />
                  <span>My Journey & Philosophy</span>
                </div>

                <h3 className="text-2xl sm:text-3xl font-display font-bold text-slate-900 dark:text-white">
                  Bridging Software Architecture with Practical Engineering
                </h3>

                <p className="text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                  I am a passionate computer science student currently pursuing my <strong>Bachelor of Computer Applications (BCA) at Integral University (2024–2027)</strong> in Lucknow. My fascination with technology began with understanding how software communicates across networks and how efficient algorithms unlock immense computing power.
                </p>

                <p className="text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                  Over the past two years, I have focused on mastering full-stack enterprise patterns—utilizing <strong>Java 21, Spring Boot, Spring Security with JWT, JPA/Hibernate</strong> on the backend, alongside <strong>React, TypeScript, Tailwind CSS, and Three.js</strong> for immersive client experiences.
                </p>

                <p className="text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                  Beyond web development, I spend daily deliberate practice solving competitive algorithmic problems on LeetCode and HackerRank, as well as authoring developer references like the <strong>Linux Command Guide</strong>.
                </p>
              </div>

              {/* Key Attributes List */}
              <div className="mt-8 pt-6 border-t border-amber-900/10 dark:border-white/10 grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs font-mono text-slate-700 dark:text-slate-300">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                  <span>Clean Code & SOLID Principles</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                  <span>Restful MVC Architecture</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                  <span>350+ Algorithmic Challenges</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                  <span>Production-Ready Security (JWT)</span>
                </div>
              </div>
            </GlassCard>

            {/* University & Degree Highlight Card */}
            <GlassCard className="p-6 bg-gradient-to-br from-indigo-500/5 to-violet-500/5" hoverEffect={false}>
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-indigo-600 text-white flex items-center justify-center shadow-lg shadow-indigo-500/30">
                    <BookOpen className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-display font-bold text-lg text-slate-900 dark:text-white">
                      Integral University, Lucknow
                    </h4>
                    <p className="text-xs font-mono text-slate-500 dark:text-slate-400">
                      Bachelor of Computer Applications (BCA) • 2024–2027
                    </p>
                  </div>
                </div>
                <span className="px-3 py-1 rounded-full text-xs font-mono font-semibold bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/30">
                  Active Enrollment
                </span>
              </div>
            </GlassCard>
          </div>

          {/* Right Column: 4 Feature Highlights (5 cols) */}
          <div className="lg:col-span-5 space-y-4">
            {highlights.map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
              >
                <TiltCard maxTilt={8} scale={1.02}>
                  <div className="p-5 rounded-2xl bg-white/70 dark:bg-[#0F1322]/80 backdrop-blur-xl border border-amber-900/10 dark:border-indigo-500/20 shadow-sm hover:border-indigo-500/40 transition-all flex items-start gap-4">
                    <div className="p-3 rounded-xl bg-slate-100 dark:bg-white/5 border border-amber-900/10 dark:border-white/10 shrink-0">
                      {item.icon}
                    </div>
                    <div className="space-y-1">
                      <h4 className="font-display font-bold text-base text-slate-900 dark:text-white">
                        {item.title}
                      </h4>
                      <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                </TiltCard>
              </motion.div>
            ))}

            {/* Quick Contact & Details card */}
            <GlassCard className="p-5" glow glowColor="gold">
              <div className="grid grid-cols-2 gap-4 text-xs font-mono">
                <div>
                  <span className="text-slate-400 block">Location:</span>
                  <span className="font-bold text-slate-800 dark:text-slate-200">Lucknow, India</span>
                </div>
                <div>
                  <span className="text-slate-400 block">Email:</span>
                  <a href={`mailto:${profile.email}`} className="font-bold text-indigo-600 dark:text-indigo-400 hover:underline truncate block">
                    {profile.email}
                  </a>
                </div>
                <div>
                  <span className="text-slate-400 block">Degree:</span>
                  <span className="font-bold text-slate-800 dark:text-slate-200">BCA (Integral Univ)</span>
                </div>
                <div>
                  <span className="text-slate-400 block">Status:</span>
                  <span className="font-bold text-emerald-600 dark:text-emerald-400">Open for Work</span>
                </div>
              </div>
            </GlassCard>
          </div>

        </div>

      </div>
    </section>
  );
};

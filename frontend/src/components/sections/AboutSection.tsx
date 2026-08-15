import React from 'react';
import { motion } from 'framer-motion';
import { 
  GraduationCap, 
  Code, 
  Terminal, 
  CheckCircle2, 
  Sparkles,
  BookOpen,
  Cloud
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
      icon: <GraduationCap className="w-5 h-5 text-violet-400" />,
      title: "BCA Undergraduate (2024–2027)",
      desc: "Pursuing Bachelor of Computer Applications at Integral University, Lucknow with high dedication."
    },
    {
      icon: <Code className="w-5 h-5 text-indigo-400" />,
      title: "Full-Stack Development",
      desc: "Architecting backend microservices and REST APIs with Python & Java Spring Boot, paired with modern React & TypeScript frontends."
    },
    {
      icon: <Cloud className="w-5 h-5 text-cyan-400" />,
      title: "AWS & Cloud Infrastructure",
      desc: "Building reliable cloud-native solutions, Docker containerization, CI/CD automation pipelines, and scalable architectures."
    },
    {
      icon: <Terminal className="w-5 h-5 text-purple-400" />,
      title: "Systems & Linux Enthusiast",
      desc: "Author of the Linux Command Guide with practical experience in bash automation, permissions, and POSIX workflows."
    }
  ];

  return (
    <section id="about" className="py-20 lg:py-24 relative overflow-hidden bg-transparent scroll-mt-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <SectionHeading
          badge="About Me"
          title="Building Scalable Systems & Mastering Computation"
          subtitle="Combining academic rigor at Integral University with real-world software engineering, cloud architectures, and algorithmic problem solving."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* Left Column: Story & Philosophy (7 cols) */}
          <div className="lg:col-span-7 space-y-6">
            <GlassCard className="p-6 sm:p-8" glow glowColor="violet">
              <div className="space-y-4">
                <div className="flex items-center gap-2 text-xs font-mono font-semibold text-violet-400 uppercase tracking-widest">
                  <Sparkles className="w-4 h-4 text-violet-400" />
                  <span>Background & Engineering Philosophy</span>
                </div>

                <h3 className="text-2xl sm:text-3xl font-display font-bold text-white tracking-tight">
                  Bridging System Architecture with Software Craftsmanship
                </h3>

                <p className="text-sm sm:text-base text-slate-300 leading-relaxed font-normal">
                  I am a computer science undergraduate currently pursuing a <span className="text-white font-medium">Bachelor of Computer Applications (BCA) at Integral University (2024–2027)</span> in Lucknow. My engineering focus centers on robust backend microservices, distributed cloud architectures, and interactive modern web applications.
                </p>

                <p className="text-sm sm:text-base text-slate-300 leading-relaxed font-normal">
                  My core development stack comprises <span className="text-white font-medium">Python 3, AWS Cloud, Java 21, Spring Boot 3, and MySQL</span> for resilient data pipelines, seamlessly integrated with <span className="text-white font-medium">React 18, TypeScript, Tailwind CSS, and Three.js</span> on the frontend.
                </p>

                <p className="text-sm sm:text-base text-slate-300 leading-relaxed font-normal">
                  Committed to engineering discipline, I consistently solve competitive algorithmic problems across LeetCode and HackerRank, while authoring open-source developer resources including the <span className="text-white font-medium">Linux Command Guide</span>.
                </p>
              </div>

              {/* Key Attributes List */}
              <div className="mt-8 pt-6 border-t border-violet-500/15 grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs font-mono text-slate-300">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Clean Architecture & SOLID</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Cloud Native & RESTful APIs</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>350+ Solved Algorithmic Problems</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Production-Grade Security (JWT)</span>
                </div>
              </div>
            </GlassCard>

            {/* University & Degree Highlight Card */}
            <GlassCard className="p-6 bg-gradient-to-br from-violet-500/10 to-indigo-500/5 border border-violet-500/20" hoverEffect={false}>
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-tr from-violet-600 to-indigo-600 text-white flex items-center justify-center shadow-lg shadow-violet-500/20">
                    <BookOpen className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-display font-bold text-lg text-white">
                      Integral University, Lucknow
                    </h4>
                    <p className="text-xs font-mono text-violet-300">
                      Bachelor of Computer Applications (BCA) • 2024–2027
                    </p>
                  </div>
                </div>
                <span className="px-3 py-1 rounded-full text-xs font-mono font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/30">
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
                <TiltCard maxTilt={6} scale={1.02} glowColor="rgba(167, 139, 250, 0.15)">
                  <div className="p-5 rounded-2xl bg-white/[0.045] backdrop-blur-xl border border-violet-500/15 shadow-sm hover:border-violet-400/35 hover:bg-white/[0.065] transition-all flex items-start gap-4">
                    <div className="p-3 rounded-xl bg-violet-500/10 border border-violet-500/20 shrink-0 text-violet-300">
                      {item.icon}
                    </div>
                    <div className="space-y-1">
                      <h4 className="font-display font-bold text-base text-white">
                        {item.title}
                      </h4>
                      <p className="text-xs text-slate-300 leading-relaxed font-normal">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                </TiltCard>
              </motion.div>
            ))}

            {/* Quick Contact & Details card */}
            <GlassCard className="p-5" glow glowColor="violet">
              <div className="grid grid-cols-2 gap-4 text-xs font-mono">
                <div>
                  <span className="text-slate-400 block">Location:</span>
                  <span className="font-bold text-white">Lucknow, India</span>
                </div>
                <div>
                  <span className="text-slate-400 block">Email:</span>
                  <a href={`mailto:${profile.email}`} className="font-bold text-violet-300 hover:underline truncate block">
                    {profile.email}
                  </a>
                </div>
                <div>
                  <span className="text-slate-400 block">Degree:</span>
                  <span className="font-bold text-white">BCA (Integral Univ)</span>
                </div>
                <div>
                  <span className="text-slate-400 block">Status:</span>
                  <span className="font-bold text-emerald-400">Open for Work</span>
                </div>
              </div>
            </GlassCard>
          </div>

        </div>

      </div>
    </section>
  );
};

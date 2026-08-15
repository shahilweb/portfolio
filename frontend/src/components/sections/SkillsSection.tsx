import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Coffee, 
  Server, 
  Shield, 
  FileCode2, 
  Layers, 
  Code2, 
  Palette, 
  Boxes, 
  Layout, 
  Sparkles, 
  Database, 
  RefreshCw, 
  HardDrive, 
  Terminal, 
  GitBranch, 
  Container, 
  Send, 
  Cpu, 
  Box, 
  ServerCog,
  Check
} from 'lucide-react';
import { SkillItem } from '../../types';
import { SectionHeading } from '../ui/SectionHeading';
import { GlassCard } from '../ui/GlassCard';
import { TiltCard } from '../ui/TiltCard';

interface SkillsSectionProps {
  skills: SkillItem[];
}

export const SkillsSection: React.FC<SkillsSectionProps> = ({ skills }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const categories = [
    'All',
    'Backend & API',
    'Frontend',
    'Databases',
    'DevOps & Tools',
    'Core CS & Concepts',
  ];

  const iconMap: { [key: string]: React.ReactNode } = {
    Coffee: <Coffee className="w-5 h-5 text-amber-500" />,
    Server: <Server className="w-5 h-5 text-emerald-500" />,
    Shield: <Shield className="w-5 h-5 text-indigo-500" />,
    FileCode2: <FileCode2 className="w-5 h-5 text-cyan-500" />,
    Layers: <Layers className="w-5 h-5 text-cyan-400" />,
    Code2: <Code2 className="w-5 h-5 text-blue-500" />,
    Palette: <Palette className="w-5 h-5 text-violet-500" />,
    Boxes: <Boxes className="w-5 h-5 text-pink-500" />,
    Layout: <Layout className="w-5 h-5 text-orange-500" />,
    Sparkles: <Sparkles className="w-5 h-5 text-amber-400" />,
    Database: <Database className="w-5 h-5 text-sky-500" />,
    RefreshCw: <RefreshCw className="w-5 h-5 text-emerald-400" />,
    HardDrive: <HardDrive className="w-5 h-5 text-indigo-400" />,
    Terminal: <Terminal className="w-5 h-5 text-violet-400" />,
    GitBranch: <GitBranch className="w-5 h-5 text-orange-500" />,
    Container: <Container className="w-5 h-5 text-blue-400" />,
    Send: <Send className="w-5 h-5 text-orange-400" />,
    Cpu: <Cpu className="w-5 h-5 text-purple-400" />,
    Box: <Box className="w-5 h-5 text-emerald-500" />,
    ServerCog: <ServerCog className="w-5 h-5 text-cyan-500" />,
  };

  const filteredSkills = selectedCategory === 'All'
    ? skills
    : skills.filter(s => s.category === selectedCategory);

  return (
    <section id="skills" className="py-20 relative overflow-hidden bg-slate-500/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <SectionHeading
          badge="Technical Arsenal"
          title="Skills, Tools & Engineering Stack"
          subtitle="A comprehensive toolkit engineered for robust backend architectures, dynamic 3D web applications, and algorithmic problem solving."
        />

        {/* Category Tabs */}
        <div className="flex items-center justify-center flex-wrap gap-2 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`
                px-4 py-2 rounded-xl text-xs font-mono font-medium transition-all duration-200
                ${selectedCategory === cat
                  ? 'bg-gradient-to-r from-indigo-600 to-violet-600 text-white shadow-lg shadow-indigo-500/30 scale-105'
                  : 'bg-white/70 dark:bg-[#0F1322]/80 text-slate-700 dark:text-slate-300 border border-amber-900/10 dark:border-white/10 hover:border-indigo-500/40'
                }
              `}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Skills Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5"
        >
          <AnimatePresence>
            {filteredSkills.map((skill) => (
              <motion.div
                key={skill.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
              >
                <TiltCard maxTilt={8} scale={1.02}>
                  <GlassCard className="p-5 h-full flex flex-col justify-between" glow glowColor="indigo">
                    <div className="space-y-3">
                      <div className="flex items-start justify-between gap-3">
                        <div className="p-2.5 rounded-xl bg-slate-100 dark:bg-white/5 border border-amber-900/10 dark:border-white/10">
                          {iconMap[skill.iconName] || <Code2 className="w-5 h-5 text-indigo-500" />}
                        </div>
                        <span className="text-xs font-mono font-semibold text-indigo-600 dark:text-indigo-400 bg-indigo-500/10 px-2.5 py-0.5 rounded-full border border-indigo-500/20">
                          {skill.level}%
                        </span>
                      </div>

                      <div>
                        <h4 className="font-display font-bold text-base text-slate-900 dark:text-white">
                          {skill.name}
                        </h4>
                        <p className="text-[11px] font-mono text-slate-500 dark:text-slate-400 mt-0.5">
                          {skill.category}
                        </p>
                      </div>

                      {skill.description && (
                        <p className="text-xs text-slate-600 dark:text-slate-400 line-clamp-2 leading-relaxed">
                          {skill.description}
                        </p>
                      )}
                    </div>

                    {/* Proficiency Bar */}
                    <div className="mt-4 pt-3 border-t border-amber-900/10 dark:border-white/10">
                      <div className="w-full h-1.5 bg-slate-200 dark:bg-slate-800 rounded-full overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: `${skill.level}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 1, ease: 'easeOut' }}
                          className="h-full bg-gradient-to-r from-indigo-500 via-violet-500 to-cyan-400 rounded-full"
                        />
                      </div>
                    </div>
                  </GlassCard>
                </TiltCard>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Featured Tech Highlights Strip */}
        <div className="mt-14 p-6 rounded-2xl bg-white/60 dark:bg-[#0F1322]/70 backdrop-blur-xl border border-amber-900/10 dark:border-indigo-500/20 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-xs font-mono font-semibold text-slate-800 dark:text-slate-200">
            <span className="w-2 h-2 rounded-full bg-indigo-500" />
            <span>Primary Development Ecosystem:</span>
          </div>
          <div className="flex flex-wrap items-center gap-2 text-xs font-mono">
            {['Java 21', 'Spring Boot 3', 'Spring Security (JWT)', 'React 18', 'TypeScript', 'MySQL', 'Three.js / R3F', 'Linux CLI'].map((tech) => (
              <span key={tech} className="px-3 py-1 rounded-lg bg-indigo-500/10 text-indigo-700 dark:text-indigo-300 border border-indigo-500/20">
                {tech}
              </span>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};

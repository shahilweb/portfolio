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
  Cloud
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
    Coffee: <Coffee className="w-5 h-5 text-violet-400" />,
    Server: <Server className="w-5 h-5 text-indigo-400" />,
    Shield: <Shield className="w-5 h-5 text-violet-400" />,
    FileCode2: <FileCode2 className="w-5 h-5 text-violet-300" />,
    Layers: <Layers className="w-5 h-5 text-purple-400" />,
    Code2: <Code2 className="w-5 h-5 text-violet-400" />,
    Palette: <Palette className="w-5 h-5 text-indigo-400" />,
    Boxes: <Boxes className="w-5 h-5 text-purple-300" />,
    Layout: <Layout className="w-5 h-5 text-violet-300" />,
    Sparkles: <Sparkles className="w-5 h-5 text-violet-400" />,
    Database: <Database className="w-5 h-5 text-indigo-400" />,
    RefreshCw: <RefreshCw className="w-5 h-5 text-emerald-400" />,
    HardDrive: <HardDrive className="w-5 h-5 text-violet-400" />,
    Terminal: <Terminal className="w-5 h-5 text-purple-400" />,
    GitBranch: <GitBranch className="w-5 h-5 text-rose-400" />,
    Container: <Container className="w-5 h-5 text-cyan-400" />,
    Send: <Send className="w-5 h-5 text-violet-400" />,
    Cpu: <Cpu className="w-5 h-5 text-indigo-400" />,
    Box: <Box className="w-5 h-5 text-emerald-400" />,
    ServerCog: <ServerCog className="w-5 h-5 text-cyan-400" />,
    Cloud: <Cloud className="w-5 h-5 text-violet-400" />,
  };

  const filteredSkills = selectedCategory === 'All'
    ? skills
    : skills.filter(s => s.category === selectedCategory);

  return (
    <section id="skills" className="py-20 lg:py-24 relative overflow-hidden bg-transparent scroll-mt-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <SectionHeading
          badge="Technical Arsenal"
          title="Skills, Tools & Engineering Stack"
          subtitle="A comprehensive toolkit engineered for robust backend architectures, cloud deployments, and interactive 3D web applications."
        />

        {/* Category Tabs */}
        <div className="flex items-center justify-center flex-wrap gap-2 mb-10">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`
                px-3.5 py-1.5 rounded-lg text-xs font-mono transition-all duration-200 cursor-pointer
                ${selectedCategory === cat
                  ? 'bg-gradient-to-r from-violet-600 via-purple-600 to-violet-500 text-white shadow-md shadow-violet-500/25 scale-105 border border-violet-400/30 font-medium'
                  : 'bg-white/[0.045] text-slate-300 border border-violet-500/15 hover:border-violet-400/35 hover:bg-white/[0.07] hover:text-white font-normal'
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
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4"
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
                <TiltCard maxTilt={5} scale={1.02} glowColor="rgba(167, 139, 250, 0.15)">
                  <GlassCard className="p-4 sm:p-5 h-full flex flex-col justify-between" glow glowColor="violet">
                    <div className="space-y-3">
                      <div className="flex items-start justify-between gap-3">
                        <div className="p-2.5 rounded-xl bg-violet-500/10 border border-violet-400/20 text-violet-300">
                          {iconMap[skill.iconName] || <Code2 className="w-5 h-5 text-violet-400" />}
                        </div>
                        <span className="text-xs font-mono font-medium text-violet-200 bg-violet-500/15 px-2.5 py-0.5 rounded-full border border-violet-400/25">
                          {skill.level}%
                        </span>
                      </div>

                      <div>
                        <h4 className="font-display font-semibold text-base text-white tracking-tight">
                          {skill.name}
                        </h4>
                        <p className="text-[11px] font-mono text-violet-300/80 mt-0.5">
                          {skill.category}
                        </p>
                      </div>

                      {skill.description && (
                        <p className="text-xs text-slate-300 line-clamp-2 leading-relaxed font-normal">
                          {skill.description}
                        </p>
                      )}
                    </div>

                    {/* Proficiency Bar */}
                    <div className="mt-4 pt-3 border-t border-violet-500/15">
                      <div className="w-full h-1 bg-white/[0.06] rounded-full overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: `${skill.level}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 1, ease: 'easeOut' }}
                          className="h-full bg-gradient-to-r from-violet-500 via-purple-500 to-indigo-400 rounded-full"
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
        <div className="mt-12 p-5 rounded-2xl bg-white/[0.045] backdrop-blur-xl border border-violet-500/15 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-xs font-mono font-medium text-white">
            <span className="w-2 h-2 rounded-full bg-violet-400 animate-pulse" />
            <span>Core Engineering Stack:</span>
          </div>
          <div className="flex flex-wrap items-center gap-2 text-xs font-mono">
            {['Python 3', 'AWS Cloud', 'Java 21', 'Spring Boot 3', 'React 18', 'TypeScript', 'MySQL', 'Docker', 'Three.js', 'Linux CLI'].map((tech) => (
              <span key={tech} className="px-2.5 py-1 rounded-md bg-violet-500/10 text-violet-200 border border-violet-500/20">
                {tech}
              </span>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};

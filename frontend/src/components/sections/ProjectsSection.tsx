import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Github, ExternalLink, ArrowRight, Sparkles, Layers, Info } from 'lucide-react';
import { ProjectData } from '../../types';
import { SectionHeading } from '../ui/SectionHeading';
import { GlassCard } from '../ui/GlassCard';
import { TiltCard } from '../ui/TiltCard';
import { ProjectModal } from './ProjectModal';

interface ProjectsSectionProps {
  projects: ProjectData[];
}

export const ProjectsSection: React.FC<ProjectsSectionProps> = ({ projects }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [activeModalProject, setActiveModalProject] = useState<ProjectData | null>(null);

  const categories = [
    'All',
    'Full-Stack',
    'Systems & Linux',
    'Algorithms & Problem Solving'
  ];

  const filteredProjects = selectedCategory === 'All'
    ? projects
    : projects.filter(p => p.category === selectedCategory);

  return (
    <section id="projects" className="py-20 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <SectionHeading
          badge="Featured Engineering"
          title="Verified Projects & Open Source Repositories"
          subtitle="Real-world full-stack systems, Linux developer guides, and competitive algorithmic implementations. Backed by real GitHub repositories."
        />

        {/* Filter Categories */}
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

        {/* Projects Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 gap-8"
        >
          <AnimatePresence>
            {filteredProjects.map((project) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4 }}
              >
                <TiltCard maxTilt={6} scale={1.01}>
                  <GlassCard className="h-full flex flex-col justify-between group overflow-hidden" glow glowColor="indigo">
                    
                    {/* Project Header Image */}
                    <div className="relative aspect-video w-full overflow-hidden bg-slate-900">
                      <img
                        src={project.imageUrl}
                        alt={project.title}
                        className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#0F1322] via-transparent to-transparent opacity-80" />

                      {/* Top Category Badge */}
                      <div className="absolute top-4 left-4">
                        <span className="px-3 py-1 rounded-full text-xs font-mono font-semibold bg-slate-950/80 backdrop-blur-md text-indigo-300 border border-indigo-500/30">
                          {project.category}
                        </span>
                      </div>

                      {/* Top GitHub Link */}
                      <div className="absolute top-4 right-4 flex items-center gap-2">
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`GitHub for ${project.title}`}
                          className="p-2 rounded-full bg-slate-950/80 backdrop-blur-md text-white hover:text-indigo-400 hover:scale-110 transition-all border border-white/10"
                        >
                          <Github className="w-4 h-4" />
                        </a>
                      </div>
                    </div>

                    {/* Content Body */}
                    <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                      <div className="space-y-2">
                        <h3 className="text-xl sm:text-2xl font-display font-bold text-slate-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                          {project.title}
                        </h3>
                        <p className="text-xs font-mono text-indigo-600 dark:text-indigo-400 font-medium">
                          {project.tagline}
                        </p>
                        <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed line-clamp-3">
                          {project.description}
                        </p>
                      </div>

                      {/* Tags */}
                      <div className="flex flex-wrap gap-1.5 pt-2">
                        {project.tags.slice(0, 5).map((tag) => (
                          <span
                            key={tag}
                            className="px-2.5 py-0.5 rounded-md text-[11px] font-mono bg-slate-100 dark:bg-white/5 border border-amber-900/10 dark:border-white/10 text-slate-700 dark:text-slate-300"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>

                      {/* Footer Actions */}
                      <div className="pt-4 border-t border-amber-900/10 dark:border-white/10 flex items-center justify-between">
                        <button
                          onClick={() => setActiveModalProject(project)}
                          className="flex items-center gap-1.5 text-xs font-mono font-semibold text-indigo-600 dark:text-indigo-400 hover:underline"
                        >
                          <Info className="w-3.5 h-3.5" />
                          <span>View Details & Tech Stack</span>
                        </button>

                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-1.5 text-xs font-mono font-semibold text-slate-900 dark:text-white hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
                        >
                          <span>Repository</span>
                          <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                        </a>
                      </div>

                    </div>

                  </GlassCard>
                </TiltCard>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Modal for Detailed Project Breakdown */}
        <ProjectModal
          project={activeModalProject}
          isOpen={!!activeModalProject}
          onClose={() => setActiveModalProject(null)}
        />

      </div>
    </section>
  );
};

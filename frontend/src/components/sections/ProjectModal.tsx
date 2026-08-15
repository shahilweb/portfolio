import React from 'react';
import { Github, ExternalLink, Calendar, CheckCircle2, Layers, Tag, ArrowUpRight } from 'lucide-react';
import { ProjectData } from '../../types';
import { Modal } from '../ui/Modal';
import { MagneticButton } from '../ui/MagneticButton';

interface ProjectModalProps {
  project: ProjectData | null;
  isOpen: boolean;
  onClose: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({ project, isOpen, onClose }) => {
  if (!project) return null;

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={project.title} maxWidth="2xl">
      <div className="space-y-6">
        
        {/* Project Image & Tagline Banner */}
        <div className="relative rounded-xl overflow-hidden aspect-video bg-slate-900 border border-white/10">
          <img
            src={project.imageUrl}
            alt={project.title}
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/30 to-transparent" />
          
          <div className="absolute bottom-4 left-4 right-4">
            <span className="px-2.5 py-1 rounded-md text-[11px] font-mono font-semibold bg-indigo-600 text-white shadow-md">
              {project.category}
            </span>
            <p className="text-white font-display font-medium text-sm sm:text-base mt-2">
              {project.tagline}
            </p>
          </div>
        </div>

        {/* Long Description */}
        <div className="space-y-2">
          <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
            Project Overview
          </h4>
          <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
            {project.longDescription || project.description}
          </p>
        </div>

        {/* Key Highlights */}
        {project.highlights && project.highlights.length > 0 && (
          <div className="space-y-2">
            <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
              Key Features & Architectural Highlights
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {project.highlights.map((item, idx) => (
                <div key={idx} className="flex items-start gap-2 p-2 rounded-lg bg-slate-100 dark:bg-white/5 text-xs text-slate-700 dark:text-slate-300">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Metrics */}
        {project.metrics && project.metrics.length > 0 && (
          <div className="grid grid-cols-3 gap-3">
            {project.metrics.map((m, idx) => (
              <div key={idx} className="p-3 rounded-xl bg-indigo-500/10 dark:bg-white/5 border border-indigo-500/20 text-center">
                <span className="text-[11px] font-mono text-slate-500 dark:text-slate-400 block">{m.label}</span>
                <span className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white font-mono">{m.value}</span>
              </div>
            ))}
          </div>
        )}

        {/* Tech Stack Tags */}
        <div className="space-y-2">
          <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400 flex items-center gap-1.5">
            <Tag className="w-3.5 h-3.5" />
            <span>Technologies Used</span>
          </h4>
          <div className="flex flex-wrap gap-1.5">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="px-2.5 py-1 rounded-lg text-xs font-mono bg-white/70 dark:bg-white/5 border border-amber-900/10 dark:border-white/10 text-slate-800 dark:text-slate-200"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="pt-4 border-t border-amber-900/10 dark:border-white/10 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-medium text-xs font-mono bg-slate-900 dark:bg-white text-white dark:text-slate-950 hover:bg-slate-800 dark:hover:bg-slate-100 transition-all shadow-md"
            >
              <Github className="w-4 h-4" />
              <span>View on GitHub</span>
              <ArrowUpRight className="w-3.5 h-3.5 opacity-70" />
            </a>

            {project.liveUrl && project.liveUrl !== project.githubUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-medium text-xs font-mono bg-indigo-600 text-white hover:bg-indigo-500 transition-all shadow-md shadow-indigo-500/30"
              >
                <ExternalLink className="w-4 h-4" />
                <span>Live Demo</span>
              </a>
            )}
          </div>

          <button
            onClick={onClose}
            className="px-4 py-2 rounded-xl text-xs font-mono text-slate-500 hover:text-slate-800 dark:hover:text-white"
          >
            Close Details
          </button>
        </div>

      </div>
    </Modal>
  );
};

import React from 'react';
import { Github, ExternalLink, CheckCircle2, Tag, ArrowUpRight } from 'lucide-react';
import { ProjectData } from '../../types';
import { Modal } from '../ui/Modal';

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
        <div className="relative rounded-xl overflow-hidden aspect-video bg-[#07060F] border border-violet-500/20">
          <img
            src={project.imageUrl}
            alt={project.title}
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#090814]/95 via-[#090814]/30 to-transparent" />
          
          <div className="absolute bottom-4 left-4 right-4">
            <span className="px-2.5 py-1 rounded-md text-[11px] font-mono font-semibold bg-gradient-to-r from-violet-600 to-purple-600 text-white shadow-md">
              {project.category}
            </span>
            <p className="text-white font-display font-medium text-sm sm:text-base mt-2">
              {project.tagline}
            </p>
          </div>
        </div>

        {/* Long Description */}
        <div className="space-y-2">
          <h4 className="text-xs font-mono font-semibold uppercase tracking-wider text-violet-300">
            Project Overview
          </h4>
          <p className="text-sm text-slate-300 leading-relaxed font-normal">
            {project.longDescription || project.description}
          </p>
        </div>

        {/* Key Highlights */}
        {project.highlights && project.highlights.length > 0 && (
          <div className="space-y-2">
            <h4 className="text-xs font-mono font-semibold uppercase tracking-wider text-violet-300">
              Key Features & Architectural Highlights
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {project.highlights.map((item, idx) => (
                <div key={idx} className="flex items-start gap-2 p-2.5 rounded-lg bg-white/[0.045] text-xs text-slate-300 border border-violet-500/15 font-normal">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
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
              <div key={idx} className="p-3 rounded-xl bg-white/[0.045] border border-violet-500/20 text-center">
                <span className="text-[11px] font-mono text-slate-400 block">{m.label}</span>
                <span className="text-xs sm:text-sm font-bold text-white font-mono">{m.value}</span>
              </div>
            ))}
          </div>
        )}

        {/* Tech Stack Tags */}
        <div className="space-y-2">
          <h4 className="text-xs font-mono font-semibold uppercase tracking-wider text-violet-300 flex items-center gap-1.5">
            <Tag className="w-3.5 h-3.5" />
            <span>Technologies Used</span>
          </h4>
          <div className="flex flex-wrap gap-1.5">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="px-2.5 py-1 rounded-lg text-xs font-mono bg-violet-500/10 border border-violet-500/20 text-violet-200"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="pt-4 border-t border-violet-500/15 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-medium text-xs font-mono bg-gradient-to-r from-violet-600 via-purple-600 to-violet-500 text-white hover:from-violet-500 hover:to-purple-500 transition-all shadow-md shadow-violet-500/25 border border-violet-400/30"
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
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-medium text-xs font-mono bg-white/[0.045] text-white hover:bg-violet-500/15 transition-all border border-violet-400/30 shadow-md"
              >
                <ExternalLink className="w-4 h-4 text-violet-300" />
                <span>Live Demo</span>
              </a>
            )}
          </div>

          <button
            onClick={onClose}
            className="px-4 py-2 rounded-xl text-xs font-mono text-slate-400 hover:text-white transition-colors cursor-pointer"
          >
            Close Details
          </button>
        </div>

      </div>
    </Modal>
  );
};

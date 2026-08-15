import React, { useState } from 'react';
import { Plus, Edit2, Trash2, Github, ExternalLink, Search, Tag, CheckCircle2 } from 'lucide-react';
import { ProjectData } from '../../types';
import { GlassCard } from '../../components/ui/GlassCard';
import { Modal } from '../../components/ui/Modal';
import { projectService } from '../../services/api';

interface ManageProjectsProps {
  projects: ProjectData[];
  onRefresh: () => void;
  onToast: (type: 'success' | 'error' | 'info', title: string, message: string) => void;
}

export const ManageProjects: React.FC<ManageProjectsProps> = ({ projects, onRefresh, onToast }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProject, setEditingProject] = useState<ProjectData | null>(null);

  const [formData, setFormData] = useState<Omit<ProjectData, 'id'>>({
    title: '',
    slug: '',
    tagline: '',
    description: '',
    longDescription: '',
    category: 'Full-Stack',
    featured: true,
    tags: ['Java', 'Spring Boot', 'React', 'MySQL'],
    githubUrl: 'https://github.com/shahilweb/',
    liveUrl: '',
    imageUrl: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=1200&auto=format&fit=crop',
    highlights: ['RESTful Architecture', 'JWT Authentication', 'High Performance'],
    metrics: [{ label: 'Status', value: 'Active' }],
    techStack: [{ name: 'Java', category: 'Backend' }, { name: 'React', category: 'Frontend' }],
    date: '2024 - Present'
  });

  const [tagInput, setTagInput] = useState('');
  const [highlightInput, setHighlightInput] = useState('');

  const handleOpenAdd = () => {
    setEditingProject(null);
    setFormData({
      title: '',
      slug: '',
      tagline: '',
      description: '',
      longDescription: '',
      category: 'Full-Stack',
      featured: true,
      tags: ['Java', 'Spring Boot', 'React', 'MySQL'],
      githubUrl: 'https://github.com/shahilweb/',
      liveUrl: '',
      imageUrl: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=1200&auto=format&fit=crop',
      highlights: ['RESTful Architecture', 'JWT Authentication'],
      metrics: [{ label: 'Status', value: 'Active' }],
      techStack: [{ name: 'Java', category: 'Backend' }],
      date: '2024 - Present'
    });
    setIsModalOpen(true);
  };

  const handleOpenEdit = (proj: ProjectData) => {
    setEditingProject(proj);
    setFormData({
      title: proj.title,
      slug: proj.slug,
      tagline: proj.tagline,
      description: proj.description,
      longDescription: proj.longDescription || '',
      category: proj.category,
      featured: proj.featured,
      tags: proj.tags || [],
      githubUrl: proj.githubUrl,
      liveUrl: proj.liveUrl || '',
      imageUrl: proj.imageUrl,
      highlights: proj.highlights || [],
      metrics: proj.metrics || [],
      techStack: proj.techStack || [],
      date: proj.date
    });
    setIsModalOpen(true);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.title || !formData.githubUrl) {
      onToast('error', 'Validation Error', 'Title and GitHub URL are required.');
      return;
    }

    try {
      if (editingProject) {
        await projectService.updateProject(editingProject.id, formData);
        onToast('success', 'Project Updated', `"${formData.title}" was updated successfully.`);
      } else {
        await projectService.createProject(formData);
        onToast('success', 'Project Created', `"${formData.title}" was added to your portfolio.`);
      }
      setIsModalOpen(false);
      onRefresh();
    } catch (err: any) {
      onToast('error', 'Action Failed', err?.message || 'Could not save project.');
    }
  };

  const handleDelete = async (id: number, title: string) => {
    if (window.confirm(`Are you sure you want to delete "${title}"?`)) {
      try {
        await projectService.deleteProject(id);
        onToast('success', 'Deleted', `Project "${title}" has been deleted.`);
        onRefresh();
      } catch (err: any) {
        onToast('error', 'Delete Failed', err?.message || 'Could not delete project.');
      }
    }
  };

  const addTag = () => {
    if (tagInput.trim() && !formData.tags.includes(tagInput.trim())) {
      setFormData(prev => ({ ...prev, tags: [...prev.tags, tagInput.trim()] }));
      setTagInput('');
    }
  };

  const removeTag = (t: string) => {
    setFormData(prev => ({ ...prev, tags: prev.tags.filter(tag => tag !== t) }));
  };

  const addHighlight = () => {
    if (highlightInput.trim()) {
      setFormData(prev => ({ ...prev, highlights: [...prev.highlights, highlightInput.trim()] }));
      setHighlightInput('');
    }
  };

  const removeHighlight = (idx: number) => {
    setFormData(prev => ({ ...prev, highlights: prev.highlights.filter((_, i) => i !== idx) }));
  };

  const filtered = projects.filter(p =>
    p.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    p.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
    p.tags.some(t => t.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  return (
    <div className="space-y-6">
      
      {/* Top Header with Add CTA */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-display font-bold text-slate-900 dark:text-white">
            Manage Projects ({projects.length})
          </h2>
          <p className="text-xs font-mono text-slate-500 dark:text-slate-400">
            Create, update, or remove projects displayed on your 3D portfolio.
          </p>
        </div>

        <button
          onClick={handleOpenAdd}
          className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-mono font-semibold shadow-lg shadow-indigo-500/30 transition-all"
        >
          <Plus className="w-4 h-4" />
          <span>Add New Project</span>
        </button>
      </div>

      {/* Search Input */}
      <div className="relative max-w-md">
        <input
          type="text"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          placeholder="Search by title, tag, or category..."
          className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white/80 dark:bg-[#0F1322]/80 border border-amber-900/10 dark:border-white/10 text-xs font-mono text-slate-900 dark:text-white focus:outline-none focus:border-indigo-500"
        />
        <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
      </div>

      {/* Projects Table / Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filtered.map((project) => (
          <GlassCard key={project.id} className="p-5 flex flex-col justify-between" hoverEffect={false}>
            <div className="space-y-3">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <span className="px-2.5 py-0.5 rounded-md text-[10px] font-mono font-semibold bg-indigo-500/10 text-indigo-700 dark:text-indigo-300 border border-indigo-500/20">
                    {project.category}
                  </span>
                  <h3 className="text-lg font-bold font-display text-slate-900 dark:text-white mt-1">
                    {project.title}
                  </h3>
                  <p className="text-xs font-mono text-slate-500">{project.tagline}</p>
                </div>

                <div className="flex items-center gap-1.5">
                  <button
                    onClick={() => handleOpenEdit(project)}
                    className="p-2 rounded-lg bg-slate-100 dark:bg-white/5 hover:text-indigo-600 transition-colors"
                    title="Edit Project"
                  >
                    <Edit2 className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={() => handleDelete(project.id, project.title)}
                    className="p-2 rounded-lg bg-rose-500/10 text-rose-600 hover:bg-rose-500/20 transition-colors"
                    title="Delete Project"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              <p className="text-xs text-slate-600 dark:text-slate-300 line-clamp-2 leading-relaxed">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-1">
                {project.tags.slice(0, 4).map(t => (
                  <span key={t} className="px-2 py-0.5 text-[10px] font-mono rounded bg-slate-200/50 dark:bg-white/5 text-slate-700 dark:text-slate-300">
                    {t}
                  </span>
                ))}
              </div>
            </div>

            <div className="pt-4 mt-4 border-t border-amber-900/10 dark:border-white/10 flex items-center justify-between text-xs font-mono">
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1 text-slate-600 dark:text-slate-400 hover:text-indigo-600 dark:hover:text-white"
              >
                <Github className="w-3.5 h-3.5" />
                <span className="truncate max-w-[180px]">{project.githubUrl}</span>
              </a>
              <span className="text-[10px] text-slate-400">{project.date}</span>
            </div>
          </GlassCard>
        ))}
      </div>

      {/* Add / Edit Project Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={editingProject ? `Edit Project: ${editingProject.title}` : 'Add New Project'}
        maxWidth="2xl"
      >
        <form onSubmit={handleSave} className="space-y-4 text-xs font-mono">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="font-bold text-slate-700 dark:text-slate-300">Project Title *</label>
              <input
                type="text"
                required
                value={formData.title}
                onChange={e => setFormData({ ...formData, title: e.target.value })}
                placeholder="e.g. Event-Club"
                className="w-full px-3 py-2 rounded-lg bg-white/80 dark:bg-[#080A10] border border-amber-900/20 dark:border-white/10 text-slate-900 dark:text-white text-xs focus:outline-none focus:border-indigo-500"
              />
            </div>

            <div className="space-y-1">
              <label className="font-bold text-slate-700 dark:text-slate-300">Category *</label>
              <select
                value={formData.category}
                onChange={e => setFormData({ ...formData, category: e.target.value as any })}
                className="w-full px-3 py-2 rounded-lg bg-white/80 dark:bg-[#080A10] border border-amber-900/20 dark:border-white/10 text-slate-900 dark:text-white text-xs focus:outline-none focus:border-indigo-500"
              >
                <option value="Full-Stack">Full-Stack</option>
                <option value="Systems & Linux">Systems & Linux</option>
                <option value="Algorithms & Problem Solving">Algorithms & Problem Solving</option>
                <option value="Frontend">Frontend</option>
              </select>
            </div>
          </div>

          <div className="space-y-1">
            <label className="font-bold text-slate-700 dark:text-slate-300">Tagline</label>
            <input
              type="text"
              value={formData.tagline}
              onChange={e => setFormData({ ...formData, tagline: e.target.value })}
              placeholder="e.g. Full-Stack Event Coordination Platform"
              className="w-full px-3 py-2 rounded-lg bg-white/80 dark:bg-[#080A10] border border-amber-900/20 dark:border-white/10 text-slate-900 dark:text-white text-xs focus:outline-none focus:border-indigo-500"
            />
          </div>

          <div className="space-y-1">
            <label className="font-bold text-slate-700 dark:text-slate-300">Short Description *</label>
            <textarea
              required
              rows={2}
              value={formData.description}
              onChange={e => setFormData({ ...formData, description: e.target.value })}
              className="w-full px-3 py-2 rounded-lg bg-white/80 dark:bg-[#080A10] border border-amber-900/20 dark:border-white/10 text-slate-900 dark:text-white text-xs focus:outline-none focus:border-indigo-500"
            />
          </div>

          <div className="space-y-1">
            <label className="font-bold text-slate-700 dark:text-slate-300">Long Overview</label>
            <textarea
              rows={3}
              value={formData.longDescription}
              onChange={e => setFormData({ ...formData, longDescription: e.target.value })}
              className="w-full px-3 py-2 rounded-lg bg-white/80 dark:bg-[#080A10] border border-amber-900/20 dark:border-white/10 text-slate-900 dark:text-white text-xs focus:outline-none focus:border-indigo-500"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="font-bold text-slate-700 dark:text-slate-300">GitHub Repository URL *</label>
              <input
                type="url"
                required
                value={formData.githubUrl}
                onChange={e => setFormData({ ...formData, githubUrl: e.target.value })}
                className="w-full px-3 py-2 rounded-lg bg-white/80 dark:bg-[#080A10] border border-amber-900/20 dark:border-white/10 text-slate-900 dark:text-white text-xs focus:outline-none focus:border-indigo-500"
              />
            </div>

            <div className="space-y-1">
              <label className="font-bold text-slate-700 dark:text-slate-300">Live Demo URL</label>
              <input
                type="url"
                value={formData.liveUrl}
                onChange={e => setFormData({ ...formData, liveUrl: e.target.value })}
                className="w-full px-3 py-2 rounded-lg bg-white/80 dark:bg-[#080A10] border border-amber-900/20 dark:border-white/10 text-slate-900 dark:text-white text-xs focus:outline-none focus:border-indigo-500"
              />
            </div>
          </div>

          {/* Tags Manager */}
          <div className="space-y-2">
            <label className="font-bold text-slate-700 dark:text-slate-300">Tags</label>
            <div className="flex items-center gap-2">
              <input
                type="text"
                value={tagInput}
                onChange={e => setTagInput(e.target.value)}
                onKeyDown={e => { if (e.key === 'Enter') { e.preventDefault(); addTag(); } }}
                placeholder="Type tag and press Add"
                className="flex-1 px-3 py-2 rounded-lg bg-white/80 dark:bg-[#080A10] border border-amber-900/20 dark:border-white/10 text-slate-900 dark:text-white text-xs"
              />
              <button
                type="button"
                onClick={addTag}
                className="px-3 py-2 rounded-lg bg-slate-200 dark:bg-white/10 text-slate-800 dark:text-white"
              >
                Add Tag
              </button>
            </div>
            <div className="flex flex-wrap gap-1.5 pt-1">
              {formData.tags.map(t => (
                <span key={t} className="px-2 py-1 rounded bg-indigo-500/10 text-indigo-700 dark:text-indigo-300 border border-indigo-500/20 flex items-center gap-1">
                  <span>{t}</span>
                  <button type="button" onClick={() => removeTag(t)} className="text-rose-500">×</button>
                </span>
              ))}
            </div>
          </div>

          {/* Submit */}
          <div className="pt-4 border-t border-amber-900/10 dark:border-white/10 flex items-center justify-end gap-3">
            <button
              type="button"
              onClick={() => setIsModalOpen(false)}
              className="px-4 py-2 rounded-lg text-slate-500"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white font-semibold shadow-md shadow-indigo-500/30"
            >
              {editingProject ? 'Save Changes' : 'Create Project'}
            </button>
          </div>
        </form>
      </Modal>

    </div>
  );
};

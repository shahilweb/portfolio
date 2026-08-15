import React, { useState } from 'react';
import { Plus, Edit2, Trash2, Search, Layers, Code2, Server, Shield } from 'lucide-react';
import { SkillItem } from '../../types';
import { GlassCard } from '../../components/ui/GlassCard';
import { Modal } from '../../components/ui/Modal';
import { skillService } from '../../services/api';

interface ManageSkillsProps {
  skills: SkillItem[];
  onRefresh: () => void;
  onToast: (type: 'success' | 'error' | 'info', title: string, message: string) => void;
}

export const ManageSkills: React.FC<ManageSkillsProps> = ({ skills, onRefresh, onToast }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingSkill, setEditingSkill] = useState<SkillItem | null>(null);

  const [formData, setFormData] = useState<Omit<SkillItem, 'id'>>({
    name: '',
    category: 'Backend & API',
    level: 85,
    iconName: 'Coffee',
    description: '',
    featured: true,
  });

  const handleOpenAdd = () => {
    setEditingSkill(null);
    setFormData({
      name: '',
      category: 'Backend & API',
      level: 85,
      iconName: 'Coffee',
      description: '',
      featured: true,
    });
    setIsModalOpen(true);
  };

  const handleOpenEdit = (skill: SkillItem) => {
    setEditingSkill(skill);
    setFormData({
      name: skill.name,
      category: skill.category,
      level: skill.level,
      iconName: skill.iconName,
      description: skill.description || '',
      featured: skill.featured || false,
    });
    setIsModalOpen(true);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name) {
      onToast('error', 'Validation Error', 'Skill name is required.');
      return;
    }

    try {
      if (editingSkill) {
        await skillService.updateSkill(editingSkill.id, formData);
        onToast('success', 'Skill Updated', `"${formData.name}" has been updated.`);
      } else {
        await skillService.createSkill(formData);
        onToast('success', 'Skill Added', `"${formData.name}" has been added.`);
      }
      setIsModalOpen(false);
      onRefresh();
    } catch (err: any) {
      onToast('error', 'Action Failed', err?.message || 'Could not save skill.');
    }
  };

  const handleDelete = async (id: number, name: string) => {
    if (window.confirm(`Are you sure you want to delete "${name}"?`)) {
      try {
        await skillService.deleteSkill(id);
        onToast('success', 'Skill Deleted', `"${name}" removed.`);
        onRefresh();
      } catch (err: any) {
        onToast('error', 'Delete Failed', err?.message || 'Could not delete skill.');
      }
    }
  };

  const filtered = skills.filter(s =>
    s.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    s.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-display font-bold text-slate-900 dark:text-white">
            Manage Skills ({skills.length})
          </h2>
          <p className="text-xs font-mono text-slate-500 dark:text-slate-400">
            Categorize and update your technical proficiency metrics.
          </p>
        </div>

        <button
          onClick={handleOpenAdd}
          className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-mono font-semibold shadow-lg shadow-indigo-500/30 transition-all"
        >
          <Plus className="w-4 h-4" />
          <span>Add New Skill</span>
        </button>
      </div>

      <div className="relative max-w-md">
        <input
          type="text"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          placeholder="Search skills by name or category..."
          className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white/80 dark:bg-[#0F1322]/80 border border-amber-900/10 dark:border-white/10 text-xs font-mono text-slate-900 dark:text-white focus:outline-none focus:border-indigo-500"
        />
        <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map((skill) => (
          <GlassCard key={skill.id} className="p-4 flex items-center justify-between gap-3" hoverEffect={false}>
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-2">
                <h4 className="font-bold font-display text-sm text-slate-900 dark:text-white truncate">
                  {skill.name}
                </h4>
                <span className="text-[10px] font-mono font-bold text-indigo-600 dark:text-indigo-400">
                  {skill.level}%
                </span>
              </div>
              <p className="text-[10px] font-mono text-slate-400 truncate">
                {skill.category}
              </p>
              <div className="w-full h-1 bg-slate-200 dark:bg-slate-800 rounded-full mt-2 overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-indigo-500 to-cyan-400 rounded-full"
                  style={{ width: `${skill.level}%` }}
                />
              </div>
            </div>

            <div className="flex items-center gap-1">
              <button
                onClick={() => handleOpenEdit(skill)}
                className="p-1.5 rounded-lg bg-slate-100 dark:bg-white/5 hover:text-indigo-600 text-slate-600 dark:text-slate-300"
                title="Edit"
              >
                <Edit2 className="w-3.5 h-3.5" />
              </button>
              <button
                onClick={() => handleDelete(skill.id, skill.name)}
                className="p-1.5 rounded-lg bg-rose-500/10 text-rose-500 hover:bg-rose-500/20"
                title="Delete"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </div>
          </GlassCard>
        ))}
      </div>

      {/* Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={editingSkill ? `Edit Skill: ${editingSkill.name}` : 'Add New Skill'}
        maxWidth="md"
      >
        <form onSubmit={handleSave} className="space-y-4 text-xs font-mono">
          <div className="space-y-1">
            <label className="font-bold text-slate-700 dark:text-slate-300">Skill Name *</label>
            <input
              type="text"
              required
              value={formData.name}
              onChange={e => setFormData({ ...formData, name: e.target.value })}
              placeholder="e.g. Java, Spring Boot, React"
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
              <option value="Backend & API">Backend & API</option>
              <option value="Frontend">Frontend</option>
              <option value="Databases">Databases</option>
              <option value="DevOps & Tools">DevOps & Tools</option>
              <option value="Core CS & Concepts">Core CS & Concepts</option>
            </select>
          </div>

          <div className="space-y-1">
            <div className="flex items-center justify-between">
              <label className="font-bold text-slate-700 dark:text-slate-300">Proficiency Level</label>
              <span className="font-bold text-indigo-600 dark:text-indigo-400">{formData.level}%</span>
            </div>
            <input
              type="range"
              min="20"
              max="100"
              value={formData.level}
              onChange={e => setFormData({ ...formData, level: Number(e.target.value) })}
              className="w-full accent-indigo-600"
            />
          </div>

          <div className="space-y-1">
            <label className="font-bold text-slate-700 dark:text-slate-300">Description / Keywords</label>
            <input
              type="text"
              value={formData.description}
              onChange={e => setFormData({ ...formData, description: e.target.value })}
              placeholder="e.g. Streams API, REST, JPA, Collections"
              className="w-full px-3 py-2 rounded-lg bg-white/80 dark:bg-[#080A10] border border-amber-900/20 dark:border-white/10 text-slate-900 dark:text-white text-xs focus:outline-none focus:border-indigo-500"
            />
          </div>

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
              {editingSkill ? 'Save Changes' : 'Add Skill'}
            </button>
          </div>
        </form>
      </Modal>

    </div>
  );
};

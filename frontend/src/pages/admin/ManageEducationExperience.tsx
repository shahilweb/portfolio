import React, { useState } from 'react';
import { Plus, Edit2, Trash2, GraduationCap, Briefcase } from 'lucide-react';
import { EducationItem, ExperienceItem } from '../../types';
import { GlassCard } from '../../components/ui/GlassCard';
import { Modal } from '../../components/ui/Modal';
import { educationService, experienceService } from '../../services/api';

interface ManageEducationExperienceProps {
  education: EducationItem[];
  experience: ExperienceItem[];
  onRefresh: () => void;
  onToast: (type: 'success' | 'error' | 'info', title: string, message: string) => void;
}

export const ManageEducationExperience: React.FC<ManageEducationExperienceProps> = ({
  education,
  experience,
  onRefresh,
  onToast
}) => {
  const [eduModalOpen, setEduModalOpen] = useState(false);
  const [editingEdu, setEditingEdu] = useState<EducationItem | null>(null);
  const [eduForm, setEduForm] = useState<Omit<EducationItem, 'id'>>({
    institution: '',
    degree: '',
    field: '',
    duration: '2024 – 2027',
    status: 'Pursuing',
    location: 'Lucknow, India',
    description: '',
    highlights: [],
    courses: ['Java', 'Data Structures', 'DBMS']
  });

  const [expModalOpen, setExpModalOpen] = useState(false);
  const [editingExp, setEditingExp] = useState<ExperienceItem | null>(null);
  const [expForm, setExpForm] = useState<Omit<ExperienceItem, 'id'>>({
    title: '',
    organization: '',
    period: '2024 – Present',
    type: 'Personal Development',
    location: 'Lucknow, India',
    description: '',
    achievements: ['Developed full-stack web architectures'],
    technologies: ['Java', 'Spring Boot', 'React', 'MySQL']
  });

  // Education handlers
  const handleOpenAddEdu = () => {
    setEditingEdu(null);
    setEduForm({
      institution: 'Integral University',
      degree: 'Bachelor of Computer Applications (BCA)',
      field: 'Computer Science',
      duration: '2024 – 2027',
      status: 'In Progress',
      location: 'Lucknow, India',
      description: 'Undergraduate study in computer applications and software engineering.',
      highlights: ['Data Structures & OOP in Java', 'Relational Database Management'],
      courses: ['Java', 'DSA', 'DBMS', 'Web Technologies']
    });
    setEduModalOpen(true);
  };

  const handleOpenEditEdu = (item: EducationItem) => {
    setEditingEdu(item);
    setEduForm({
      institution: item.institution,
      degree: item.degree,
      field: item.field,
      duration: item.duration,
      status: item.status,
      location: item.location,
      description: item.description,
      highlights: item.highlights || [],
      courses: item.courses || []
    });
    setEduModalOpen(true);
  };

  const handleSaveEdu = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (editingEdu) {
        await educationService.updateEducation(editingEdu.id, eduForm);
        onToast('success', 'Education Updated', `"${eduForm.institution}" updated.`);
      } else {
        await educationService.createEducation(eduForm);
        onToast('success', 'Education Added', `"${eduForm.institution}" added.`);
      }
      setEduModalOpen(false);
      onRefresh();
    } catch (err: any) {
      onToast('error', 'Error', err?.message || 'Could not save education item.');
    }
  };

  const handleDeleteEdu = async (id: number, institution: string) => {
    if (window.confirm(`Delete education entry for ${institution}?`)) {
      try {
        await educationService.deleteEducation(id);
        onToast('success', 'Deleted', 'Education entry removed.');
        onRefresh();
      } catch (err: any) {
        onToast('error', 'Error', err?.message || 'Could not delete.');
      }
    }
  };

  // Experience handlers
  const handleOpenAddExp = () => {
    setEditingExp(null);
    setExpForm({
      title: '',
      organization: '',
      period: '2024 – Present',
      type: 'Personal Development',
      location: 'Lucknow, India',
      description: '',
      achievements: ['Developed full-stack web architectures'],
      technologies: ['Java', 'Spring Boot', 'React', 'MySQL']
    });
    setExpModalOpen(true);
  };

  const handleOpenEditExp = (item: ExperienceItem) => {
    setEditingExp(item);
    setExpForm({
      title: item.title,
      organization: item.organization,
      period: item.period,
      type: item.type,
      location: item.location,
      description: item.description,
      achievements: item.achievements || [],
      technologies: item.technologies || []
    });
    setExpModalOpen(true);
  };

  const handleSaveExp = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (editingExp) {
        await experienceService.updateExperience(editingExp.id, expForm);
        onToast('success', 'Milestone Updated', `"${expForm.title}" updated.`);
      } else {
        await experienceService.createExperience(expForm);
        onToast('success', 'Milestone Added', `"${expForm.title}" added.`);
      }
      setExpModalOpen(false);
      onRefresh();
    } catch (err: any) {
      onToast('error', 'Error', err?.message || 'Could not save experience item.');
    }
  };

  const handleDeleteExp = async (id: number, title: string) => {
    if (window.confirm(`Delete milestone "${title}"?`)) {
      try {
        await experienceService.deleteExperience(id);
        onToast('success', 'Deleted', 'Milestone removed.');
        onRefresh();
      } catch (err: any) {
        onToast('error', 'Error', err?.message || 'Could not delete.');
      }
    }
  };

  return (
    <div className="space-y-10">
      
      {/* Education Management Section */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl font-display font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <GraduationCap className="w-5 h-5 text-indigo-500" />
              <span>Academic Education ({education.length})</span>
            </h2>
            <p className="text-xs font-mono text-slate-500">Degree & University details</p>
          </div>
          <button
            onClick={handleOpenAddEdu}
            className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-mono font-semibold"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Add Education</span>
          </button>
        </div>

        <div className="space-y-3">
          {education.map(item => (
            <GlassCard key={item.id} className="p-4 flex items-center justify-between" hoverEffect={false}>
              <div>
                <h4 className="font-bold text-sm text-slate-900 dark:text-white">{item.institution}</h4>
                <p className="text-xs font-mono text-indigo-600 dark:text-indigo-400">{item.degree} • {item.duration}</p>
                <p className="text-xs text-slate-500">{item.location}</p>
              </div>
              <div className="flex items-center gap-1.5">
                <button onClick={() => handleOpenEditEdu(item)} className="p-2 rounded-lg bg-slate-100 dark:bg-white/5 text-slate-600 dark:text-slate-300">
                  <Edit2 className="w-3.5 h-3.5" />
                </button>
                <button onClick={() => handleDeleteEdu(item.id, item.institution)} className="p-2 rounded-lg bg-rose-500/10 text-rose-500">
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </GlassCard>
          ))}
        </div>
      </div>

      {/* Experience / Learning Journey Section */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl font-display font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <Briefcase className="w-5 h-5 text-violet-500" />
              <span>Learning Journey & Milestones ({experience.length})</span>
            </h2>
            <p className="text-xs font-mono text-slate-500">Projects, open source contributions, and problem solving</p>
          </div>
          <button
            onClick={handleOpenAddExp}
            className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-violet-600 hover:bg-violet-500 text-white text-xs font-mono font-semibold"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Add Milestone</span>
          </button>
        </div>

        <div className="space-y-3">
          {experience.map(item => (
            <GlassCard key={item.id} className="p-4 flex items-center justify-between" hoverEffect={false}>
              <div>
                <h4 className="font-bold text-sm text-slate-900 dark:text-white">{item.title}</h4>
                <p className="text-xs font-mono text-violet-600 dark:text-violet-400">{item.organization} • {item.period}</p>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-200 dark:bg-white/5 text-slate-600 dark:text-slate-300">{item.type}</span>
              </div>
              <div className="flex items-center gap-1.5">
                <button onClick={() => handleOpenEditExp(item)} className="p-2 rounded-lg bg-slate-100 dark:bg-white/5 text-slate-600 dark:text-slate-300">
                  <Edit2 className="w-3.5 h-3.5" />
                </button>
                <button onClick={() => handleDeleteExp(item.id, item.title)} className="p-2 rounded-lg bg-rose-500/10 text-rose-500">
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </GlassCard>
          ))}
        </div>
      </div>

      {/* Education Modal */}
      <Modal isOpen={eduModalOpen} onClose={() => setEduModalOpen(false)} title={editingEdu ? "Edit Education" : "Add Education"}>
        <form onSubmit={handleSaveEdu} className="space-y-4 text-xs font-mono">
          <div className="space-y-1">
            <label className="font-bold">Institution *</label>
            <input
              type="text"
              required
              value={eduForm.institution}
              onChange={e => setEduForm({ ...eduForm, institution: e.target.value })}
              className="w-full px-3 py-2 rounded-lg bg-white/80 dark:bg-[#080A10] border border-amber-900/20 dark:border-white/10 text-slate-900 dark:text-white focus:outline-none focus:border-indigo-500"
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="font-bold">Degree *</label>
              <input
                type="text"
                required
                value={eduForm.degree}
                onChange={e => setEduForm({ ...eduForm, degree: e.target.value })}
                className="w-full px-3 py-2 rounded-lg bg-white/80 dark:bg-[#080A10] border border-amber-900/20 dark:border-white/10 text-slate-900 dark:text-white focus:outline-none focus:border-indigo-500"
              />
            </div>
            <div className="space-y-1">
              <label className="font-bold">Duration *</label>
              <input
                type="text"
                required
                value={eduForm.duration}
                onChange={e => setEduForm({ ...eduForm, duration: e.target.value })}
                className="w-full px-3 py-2 rounded-lg bg-white/80 dark:bg-[#080A10] border border-amber-900/20 dark:border-white/10 text-slate-900 dark:text-white focus:outline-none focus:border-indigo-500"
              />
            </div>
          </div>
          <div className="space-y-1">
            <label className="font-bold">Description</label>
            <textarea
              rows={3}
              value={eduForm.description}
              onChange={e => setEduForm({ ...eduForm, description: e.target.value })}
              className="w-full px-3 py-2 rounded-lg bg-white/80 dark:bg-[#080A10] border border-amber-900/20 dark:border-white/10 text-slate-900 dark:text-white focus:outline-none focus:border-indigo-500"
            />
          </div>
          <div className="pt-4 border-t border-amber-900/10 dark:border-white/10 flex justify-end gap-2">
            <button type="button" onClick={() => setEduModalOpen(false)} className="px-3 py-1.5 rounded-lg text-slate-500">Cancel</button>
            <button type="submit" className="px-4 py-1.5 rounded-lg bg-indigo-600 text-white font-bold">Save Education</button>
          </div>
        </form>
      </Modal>

      {/* Experience Modal */}
      <Modal isOpen={expModalOpen} onClose={() => setExpModalOpen(false)} title={editingExp ? "Edit Milestone" : "Add Milestone"}>
        <form onSubmit={handleSaveExp} className="space-y-4 text-xs font-mono">
          <div className="space-y-1">
            <label className="font-bold">Title / Role *</label>
            <input
              type="text"
              required
              value={expForm.title}
              onChange={e => setExpForm({ ...expForm, title: e.target.value })}
              className="w-full px-3 py-2 rounded-lg bg-white/80 dark:bg-[#080A10] border border-amber-900/20 dark:border-white/10 text-slate-900 dark:text-white focus:outline-none focus:border-indigo-500"
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="font-bold">Organization *</label>
              <input
                type="text"
                required
                value={expForm.organization}
                onChange={e => setExpForm({ ...expForm, organization: e.target.value })}
                className="w-full px-3 py-2 rounded-lg bg-white/80 dark:bg-[#080A10] border border-amber-900/20 dark:border-white/10 text-slate-900 dark:text-white focus:outline-none focus:border-indigo-500"
              />
            </div>
            <div className="space-y-1">
              <label className="font-bold">Period</label>
              <input
                type="text"
                value={expForm.period}
                onChange={e => setExpForm({ ...expForm, period: e.target.value })}
                className="w-full px-3 py-2 rounded-lg bg-white/80 dark:bg-[#080A10] border border-amber-900/20 dark:border-white/10 text-slate-900 dark:text-white focus:outline-none focus:border-indigo-500"
              />
            </div>
          </div>
          <div className="space-y-1">
            <label className="font-bold">Description</label>
            <textarea
              rows={3}
              value={expForm.description}
              onChange={e => setExpForm({ ...expForm, description: e.target.value })}
              className="w-full px-3 py-2 rounded-lg bg-white/80 dark:bg-[#080A10] border border-amber-900/20 dark:border-white/10 text-slate-900 dark:text-white focus:outline-none focus:border-indigo-500"
            />
          </div>
          <div className="pt-4 border-t border-amber-900/10 dark:border-white/10 flex justify-end gap-2">
            <button type="button" onClick={() => setExpModalOpen(false)} className="px-3 py-1.5 rounded-lg text-slate-500">Cancel</button>
            <button type="submit" className="px-4 py-1.5 rounded-lg bg-violet-600 text-white font-bold">Save Milestone</button>
          </div>
        </form>
      </Modal>

    </div>
  );
};

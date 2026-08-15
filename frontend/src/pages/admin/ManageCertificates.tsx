import React, { useState } from 'react';
import { Plus, Edit2, Trash2, Award, ExternalLink } from 'lucide-react';
import { CertificateItem } from '../../types';
import { GlassCard } from '../../components/ui/GlassCard';
import { Modal } from '../../components/ui/Modal';
import { certificateService } from '../../services/api';

interface ManageCertificatesProps {
  certificates: CertificateItem[];
  onRefresh: () => void;
  onToast: (type: 'success' | 'error' | 'info', title: string, message: string) => void;
}

export const ManageCertificates: React.FC<ManageCertificatesProps> = ({
  certificates,
  onRefresh,
  onToast
}) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingCert, setEditingCert] = useState<CertificateItem | null>(null);

  const [formData, setFormData] = useState<Omit<CertificateItem, 'id'>>({
    title: '',
    issuer: 'HackerRank',
    issueDate: '2024',
    credentialUrl: '',
    credentialId: '',
    category: 'Software Development',
    skills: ['Java', 'Problem Solving']
  });

  const [skillInput, setSkillInput] = useState('');

  const handleOpenAdd = () => {
    setEditingCert(null);
    setFormData({
      title: '',
      issuer: 'HackerRank',
      issueDate: '2024',
      credentialUrl: '',
      credentialId: '',
      category: 'Software Development',
      skills: ['Java', 'Problem Solving']
    });
    setIsModalOpen(true);
  };

  const handleOpenEdit = (cert: CertificateItem) => {
    setEditingCert(cert);
    setFormData({
      title: cert.title,
      issuer: cert.issuer,
      issueDate: cert.issueDate,
      credentialUrl: cert.credentialUrl || '',
      credentialId: cert.credentialId || '',
      category: cert.category,
      skills: cert.skills || []
    });
    setIsModalOpen(true);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.title || !formData.issuer) {
      onToast('error', 'Validation Error', 'Title and Issuer are required.');
      return;
    }

    try {
      if (editingCert) {
        await certificateService.updateCertificate(editingCert.id, formData);
        onToast('success', 'Certificate Updated', `"${formData.title}" updated.`);
      } else {
        await certificateService.createCertificate(formData);
        onToast('success', 'Certificate Added', `"${formData.title}" added.`);
      }
      setIsModalOpen(false);
      onRefresh();
    } catch (err: any) {
      onToast('error', 'Action Failed', err?.message || 'Could not save certificate.');
    }
  };

  const handleDelete = async (id: number, title: string) => {
    if (window.confirm(`Delete certificate "${title}"?`)) {
      try {
        await certificateService.deleteCertificate(id);
        onToast('success', 'Deleted', 'Certificate removed.');
        onRefresh();
      } catch (err: any) {
        onToast('error', 'Delete Failed', err?.message || 'Could not delete.');
      }
    }
  };

  const addSkill = () => {
    if (skillInput.trim() && !formData.skills.includes(skillInput.trim())) {
      setFormData(prev => ({ ...prev, skills: [...prev.skills, skillInput.trim()] }));
      setSkillInput('');
    }
  };

  const removeSkill = (s: string) => {
    setFormData(prev => ({ ...prev, skills: prev.skills.filter(sk => sk !== s) }));
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-display font-bold text-slate-900 dark:text-white">
            Manage Certificates ({certificates.length})
          </h2>
          <p className="text-xs font-mono text-slate-500 dark:text-slate-400">
            Showcase verified credentials and technical assessment badges.
          </p>
        </div>

        <button
          onClick={handleOpenAdd}
          className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-mono font-semibold shadow-lg shadow-indigo-500/30 transition-all"
        >
          <Plus className="w-4 h-4" />
          <span>Add Certificate</span>
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {certificates.map((cert) => (
          <GlassCard key={cert.id} className="p-5 flex flex-col justify-between" hoverEffect={false}>
            <div className="space-y-3">
              <div className="flex items-start justify-between">
                <div className="p-2 rounded-xl bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/20">
                  <Award className="w-5 h-5" />
                </div>
                <div className="flex items-center gap-1">
                  <button onClick={() => handleOpenEdit(cert)} className="p-1.5 rounded-lg bg-slate-100 dark:bg-white/5 text-slate-600 dark:text-slate-300">
                    <Edit2 className="w-3.5 h-3.5" />
                  </button>
                  <button onClick={() => handleDelete(cert.id, cert.title)} className="p-1.5 rounded-lg bg-rose-500/10 text-rose-500">
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              <div>
                <h4 className="font-bold font-display text-base text-slate-900 dark:text-white">
                  {cert.title}
                </h4>
                <p className="text-xs font-mono text-indigo-600 dark:text-indigo-400">{cert.issuer} • {cert.issueDate}</p>
              </div>

              <div className="flex flex-wrap gap-1 pt-1">
                {cert.skills.map(s => (
                  <span key={s} className="px-2 py-0.5 rounded text-[10px] font-mono bg-slate-200 dark:bg-white/5 text-slate-700 dark:text-slate-300">
                    {s}
                  </span>
                ))}
              </div>
            </div>

            {cert.credentialUrl && (
              <div className="pt-3 mt-3 border-t border-amber-900/10 dark:border-white/10">
                <a href={cert.credentialUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 text-[11px] font-mono text-indigo-600 dark:text-indigo-400 hover:underline">
                  <span>View Link</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            )}
          </GlassCard>
        ))}
      </div>

      {/* Modal */}
      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title={editingCert ? "Edit Certificate" : "Add Certificate"}>
        <form onSubmit={handleSave} className="space-y-4 text-xs font-mono">
          <div className="space-y-1">
            <label className="font-bold">Certificate Title *</label>
            <input
              type="text"
              required
              value={formData.title}
              onChange={e => setFormData({ ...formData, title: e.target.value })}
              placeholder="e.g. Java (Basic) Skill Certificate"
              className="w-full px-3 py-2 rounded-lg bg-white/80 dark:bg-[#080A10] border border-amber-900/20 dark:border-white/10 text-slate-900 dark:text-white focus:outline-none focus:border-indigo-500"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="font-bold">Issuing Organization *</label>
              <input
                type="text"
                required
                value={formData.issuer}
                onChange={e => setFormData({ ...formData, issuer: e.target.value })}
                placeholder="e.g. HackerRank / Coursera"
                className="w-full px-3 py-2 rounded-lg bg-white/80 dark:bg-[#080A10] border border-amber-900/20 dark:border-white/10 text-slate-900 dark:text-white focus:outline-none focus:border-indigo-500"
              />
            </div>
            <div className="space-y-1">
              <label className="font-bold">Issue Date / Year</label>
              <input
                type="text"
                value={formData.issueDate}
                onChange={e => setFormData({ ...formData, issueDate: e.target.value })}
                placeholder="e.g. 2024"
                className="w-full px-3 py-2 rounded-lg bg-white/80 dark:bg-[#080A10] border border-amber-900/20 dark:border-white/10 text-slate-900 dark:text-white focus:outline-none focus:border-indigo-500"
              />
            </div>
          </div>

          <div className="space-y-1">
            <label className="font-bold">Credential Verification URL</label>
            <input
              type="url"
              value={formData.credentialUrl}
              onChange={e => setFormData({ ...formData, credentialUrl: e.target.value })}
              placeholder="https://hackerrank.com/certificates/..."
              className="w-full px-3 py-2 rounded-lg bg-white/80 dark:bg-[#080A10] border border-amber-900/20 dark:border-white/10 text-slate-900 dark:text-white focus:outline-none focus:border-indigo-500"
            />
          </div>

          <div className="space-y-2">
            <label className="font-bold">Covered Skills</label>
            <div className="flex gap-2">
              <input
                type="text"
                value={skillInput}
                onChange={e => setSkillInput(e.target.value)}
                onKeyDown={e => { if (e.key === 'Enter') { e.preventDefault(); addSkill(); } }}
                placeholder="Skill tag..."
                className="flex-1 px-3 py-2 rounded-lg bg-white/80 dark:bg-[#080A10] border border-amber-900/20 dark:border-white/10 text-slate-900 dark:text-white"
              />
              <button type="button" onClick={addSkill} className="px-3 py-2 rounded-lg bg-slate-200 dark:bg-white/10">Add</button>
            </div>
            <div className="flex flex-wrap gap-1">
              {formData.skills.map(s => (
                <span key={s} className="px-2 py-0.5 rounded bg-indigo-500/10 text-indigo-700 dark:text-indigo-300 flex items-center gap-1">
                  <span>{s}</span>
                  <button type="button" onClick={() => removeSkill(s)} className="text-rose-500">×</button>
                </span>
              ))}
            </div>
          </div>

          <div className="pt-4 border-t border-amber-900/10 dark:border-white/10 flex justify-end gap-2">
            <button type="button" onClick={() => setIsModalOpen(false)} className="px-3 py-1.5 rounded-lg text-slate-500">Cancel</button>
            <button type="submit" className="px-4 py-1.5 rounded-lg bg-indigo-600 text-white font-bold">Save Certificate</button>
          </div>
        </form>
      </Modal>

    </div>
  );
};

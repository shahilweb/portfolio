import React, { useState } from 'react';
import { Save, User, Mail, Phone, MapPin, GraduationCap, Github, Linkedin, Instagram, FileText, Image } from 'lucide-react';
import { ProfileData } from '../../types';
import { GlassCard } from '../../components/ui/GlassCard';
import { profileService } from '../../services/api';

interface ManageProfileProps {
  profile: ProfileData;
  onRefresh: () => void;
  onToast: (type: 'success' | 'error' | 'info', title: string, message: string) => void;
}

export const ManageProfile: React.FC<ManageProfileProps> = ({ profile, onRefresh, onToast }) => {
  const [formData, setFormData] = useState<ProfileData>({ ...profile });
  const [saving, setSaving] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target;
    if (type === 'checkbox') {
      const checked = (e.target as HTMLInputElement).checked;
      setFormData(prev => ({ ...prev, [name]: checked }));
    } else {
      setFormData(prev => ({ ...prev, [name]: value }));
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);

    try {
      await profileService.updateProfile(formData);
      onToast('success', 'Profile Updated', 'Your profile details have been saved.');
      onRefresh();
    } catch (err: any) {
      onToast('error', 'Update Failed', err?.message || 'Could not update profile.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-display font-bold text-slate-900 dark:text-white">
          Manage Profile & Bio
        </h2>
        <p className="text-xs font-mono text-slate-500 dark:text-slate-400">
          Update your headline, university information, contact details, and social links.
        </p>
      </div>

      <form onSubmit={handleSave} className="space-y-6">
        {/* Core Identity */}
        <GlassCard className="p-6 space-y-4">
          <h3 className="text-base font-bold font-display text-slate-900 dark:text-white flex items-center gap-2">
            <User className="w-4 h-4 text-indigo-500" />
            <span>Primary Identity & Headlines</span>
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-mono">
            <div className="space-y-1">
              <label className="font-bold text-slate-700 dark:text-slate-300">Full Name *</label>
              <input
                type="text"
                required
                name="name"
                value={formData.name}
                onChange={handleChange}
                className="w-full px-3 py-2 rounded-lg bg-white/80 dark:bg-[#080A10] border border-amber-900/20 dark:border-white/10 text-slate-900 dark:text-white focus:outline-none focus:border-indigo-500"
              />
            </div>

            <div className="space-y-1">
              <label className="font-bold text-slate-700 dark:text-slate-300">Role Tagline *</label>
              <input
                type="text"
                required
                name="tagline"
                value={formData.tagline}
                onChange={handleChange}
                className="w-full px-3 py-2 rounded-lg bg-white/80 dark:bg-[#080A10] border border-amber-900/20 dark:border-white/10 text-slate-900 dark:text-white focus:outline-none focus:border-indigo-500"
              />
            </div>
          </div>

          <div className="space-y-1 text-xs font-mono">
            <label className="font-bold text-slate-700 dark:text-slate-300">Short Bio *</label>
            <textarea
              required
              rows={2}
              name="bio"
              value={formData.bio}
              onChange={handleChange}
              className="w-full px-3 py-2 rounded-lg bg-white/80 dark:bg-[#080A10] border border-amber-900/20 dark:border-white/10 text-slate-900 dark:text-white focus:outline-none focus:border-indigo-500"
            />
          </div>

          <div className="space-y-1 text-xs font-mono">
            <label className="font-bold text-slate-700 dark:text-slate-300">Full About Story</label>
            <textarea
              rows={4}
              name="aboutStory"
              value={formData.aboutStory}
              onChange={handleChange}
              className="w-full px-3 py-2 rounded-lg bg-white/80 dark:bg-[#080A10] border border-amber-900/20 dark:border-white/10 text-slate-900 dark:text-white focus:outline-none focus:border-indigo-500"
            />
          </div>
        </GlassCard>

        {/* Academic & University Details */}
        <GlassCard className="p-6 space-y-4">
          <h3 className="text-base font-bold font-display text-slate-900 dark:text-white flex items-center gap-2">
            <GraduationCap className="w-4 h-4 text-violet-500" />
            <span>Academic & Location Details</span>
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs font-mono">
            <div className="space-y-1">
              <label className="font-bold text-slate-700 dark:text-slate-300">University</label>
              <input
                type="text"
                name="university"
                value={formData.university}
                onChange={handleChange}
                className="w-full px-3 py-2 rounded-lg bg-white/80 dark:bg-[#080A10] border border-amber-900/20 dark:border-white/10 text-slate-900 dark:text-white focus:outline-none focus:border-indigo-500"
              />
            </div>

            <div className="space-y-1">
              <label className="font-bold text-slate-700 dark:text-slate-300">Degree & Field</label>
              <input
                type="text"
                name="degree"
                value={formData.degree}
                onChange={handleChange}
                className="w-full px-3 py-2 rounded-lg bg-white/80 dark:bg-[#080A10] border border-amber-900/20 dark:border-white/10 text-slate-900 dark:text-white focus:outline-none focus:border-indigo-500"
              />
            </div>

            <div className="space-y-1">
              <label className="font-bold text-slate-700 dark:text-slate-300">Duration</label>
              <input
                type="text"
                name="duration"
                value={formData.duration}
                onChange={handleChange}
                className="w-full px-3 py-2 rounded-lg bg-white/80 dark:bg-[#080A10] border border-amber-900/20 dark:border-white/10 text-slate-900 dark:text-white focus:outline-none focus:border-indigo-500"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs font-mono">
            <div className="space-y-1">
              <label className="font-bold text-slate-700 dark:text-slate-300">Location</label>
              <input
                type="text"
                name="location"
                value={formData.location}
                onChange={handleChange}
                className="w-full px-3 py-2 rounded-lg bg-white/80 dark:bg-[#080A10] border border-amber-900/20 dark:border-white/10 text-slate-900 dark:text-white focus:outline-none focus:border-indigo-500"
              />
            </div>

            <div className="space-y-1">
              <label className="font-bold text-slate-700 dark:text-slate-300">Email Address *</label>
              <input
                type="email"
                required
                name="email"
                value={formData.email}
                onChange={handleChange}
                className="w-full px-3 py-2 rounded-lg bg-white/80 dark:bg-[#080A10] border border-amber-900/20 dark:border-white/10 text-slate-900 dark:text-white focus:outline-none focus:border-indigo-500"
              />
            </div>

            <div className="space-y-1">
              <label className="font-bold text-slate-700 dark:text-slate-300">Phone Number *</label>
              <input
                type="text"
                required
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                className="w-full px-3 py-2 rounded-lg bg-white/80 dark:bg-[#080A10] border border-amber-900/20 dark:border-white/10 text-slate-900 dark:text-white focus:outline-none focus:border-indigo-500"
              />
            </div>
          </div>
        </GlassCard>

        {/* Social URLs & Assets */}
        <GlassCard className="p-6 space-y-4">
          <h3 className="text-base font-bold font-display text-slate-900 dark:text-white flex items-center gap-2">
            <Github className="w-4 h-4 text-cyan-500" />
            <span>Social Links & File URLs</span>
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs font-mono">
            <div className="space-y-1">
              <label className="font-bold text-slate-700 dark:text-slate-300">GitHub Profile URL</label>
              <input
                type="url"
                name="githubUrl"
                value={formData.githubUrl}
                onChange={handleChange}
                className="w-full px-3 py-2 rounded-lg bg-white/80 dark:bg-[#080A10] border border-amber-900/20 dark:border-white/10 text-slate-900 dark:text-white focus:outline-none focus:border-indigo-500"
              />
            </div>

            <div className="space-y-1">
              <label className="font-bold text-slate-700 dark:text-slate-300">LinkedIn Profile URL</label>
              <input
                type="url"
                name="linkedinUrl"
                value={formData.linkedinUrl}
                onChange={handleChange}
                className="w-full px-3 py-2 rounded-lg bg-white/80 dark:bg-[#080A10] border border-amber-900/20 dark:border-white/10 text-slate-900 dark:text-white focus:outline-none focus:border-indigo-500"
              />
            </div>

            <div className="space-y-1">
              <label className="font-bold text-slate-700 dark:text-slate-300">Instagram Profile URL</label>
              <input
                type="url"
                name="instagramUrl"
                value={formData.instagramUrl}
                onChange={handleChange}
                className="w-full px-3 py-2 rounded-lg bg-white/80 dark:bg-[#080A10] border border-amber-900/20 dark:border-white/10 text-slate-900 dark:text-white focus:outline-none focus:border-indigo-500"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-mono">
            <div className="space-y-1">
              <label className="font-bold text-slate-700 dark:text-slate-300">Avatar Image Path / URL</label>
              <input
                type="text"
                name="avatarUrl"
                value={formData.avatarUrl}
                onChange={handleChange}
                className="w-full px-3 py-2 rounded-lg bg-white/80 dark:bg-[#080A10] border border-amber-900/20 dark:border-white/10 text-slate-900 dark:text-white focus:outline-none focus:border-indigo-500"
              />
            </div>

            <div className="space-y-1">
              <label className="font-bold text-slate-700 dark:text-slate-300">Resume PDF Path / URL</label>
              <input
                type="text"
                name="resumeUrl"
                value={formData.resumeUrl}
                onChange={handleChange}
                className="w-full px-3 py-2 rounded-lg bg-white/80 dark:bg-[#080A10] border border-amber-900/20 dark:border-white/10 text-slate-900 dark:text-white focus:outline-none focus:border-indigo-500"
              />
            </div>
          </div>
        </GlassCard>

        {/* Save CTA */}
        <div className="flex items-center justify-end">
          <button
            type="submit"
            disabled={saving}
            className="flex items-center gap-2 px-6 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-mono font-semibold text-xs shadow-lg shadow-indigo-500/30 transition-all disabled:opacity-50"
          >
            <Save className="w-4 h-4" />
            <span>{saving ? 'Saving Changes...' : 'Save Profile Changes'}</span>
          </button>
        </div>
      </form>
    </div>
  );
};

import React from 'react';
import { 
  FolderGit2, 
  Layers, 
  GraduationCap, 
  Briefcase, 
  Award, 
  MessageSquare, 
  Users, 
  ArrowUpRight,
  Plus
} from 'lucide-react';
import { GlassCard } from '../../components/ui/GlassCard';
import { 
  ProfileData, 
  ProjectData, 
  SkillItem, 
  EducationItem, 
  ExperienceItem, 
  CertificateItem, 
  ContactMessage 
} from '../../types';

interface AdminDashboardProps {
  profile: ProfileData;
  projects: ProjectData[];
  skills: SkillItem[];
  education: EducationItem[];
  experience: ExperienceItem[];
  certificates: CertificateItem[];
  messages: ContactMessage[];
  onNavigateTab: (tab: string) => void;
}

export const AdminDashboard: React.FC<AdminDashboardProps> = ({
  profile,
  projects,
  skills,
  education,
  experience,
  certificates,
  messages,
  onNavigateTab,
}) => {
  const stats = [
    { label: 'Total Projects', value: projects.length, icon: <FolderGit2 className="w-5 h-5 text-indigo-500" />, tab: 'projects' },
    { label: 'Technical Skills', value: skills.length, icon: <Layers className="w-5 h-5 text-cyan-500" />, tab: 'skills' },
    { label: 'Education Entries', value: education.length, icon: <GraduationCap className="w-5 h-5 text-violet-500" />, tab: 'edu-exp' },
    { label: 'Journey Milestones', value: experience.length, icon: <Briefcase className="w-5 h-5 text-amber-500" />, tab: 'edu-exp' },
    { label: 'Certificates', value: certificates.length, icon: <Award className="w-5 h-5 text-emerald-500" />, tab: 'certificates' },
    { 
      label: 'Inbound Inquiries', 
      value: messages.length, 
      badge: `${messages.filter(m => !m.isRead).length} new`,
      icon: <MessageSquare className="w-5 h-5 text-rose-500" />, 
      tab: 'messages' 
    },
  ];

  return (
    <div className="space-y-8">
      
      {/* Welcome Banner */}
      <GlassCard className="p-6 sm:p-8 bg-gradient-to-r from-indigo-900/40 via-violet-900/30 to-slate-900/40 border-indigo-500/30">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="space-y-1">
            <span className="text-xs font-mono text-indigo-300 font-semibold uppercase tracking-wider">
              Control Panel & Content Management System
            </span>
            <h2 className="text-2xl sm:text-3xl font-display font-extrabold text-white">
              Welcome back, {profile.name}
            </h2>
            <p className="text-xs sm:text-sm text-slate-300">
              Manage your live portfolio projects, technical skills, academic timeline, and contact inquiries.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => onNavigateTab('projects')}
              className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-mono font-semibold shadow-lg shadow-indigo-500/30 transition-all"
            >
              <Plus className="w-4 h-4" />
              <span>Add New Project</span>
            </button>
          </div>
        </div>
      </GlassCard>

      {/* Metrics Stats Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        {stats.map((stat, idx) => (
          <GlassCard
            key={idx}
            onClick={() => onNavigateTab(stat.tab)}
            className="p-4 cursor-pointer hover:border-indigo-500/40 hover:scale-105 transition-all group"
          >
            <div className="flex items-center justify-between mb-2">
              <div className="p-2 rounded-lg bg-slate-100 dark:bg-white/5 group-hover:scale-110 transition-transform">
                {stat.icon}
              </div>
              {stat.badge && (
                <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-full bg-rose-500/20 text-rose-400 border border-rose-500/30">
                  {stat.badge}
                </span>
              )}
            </div>
            <div className="text-2xl font-bold font-mono text-slate-900 dark:text-white">
              {stat.value}
            </div>
            <div className="text-xs font-medium text-slate-500 dark:text-slate-400 mt-1 flex items-center justify-between">
              <span>{stat.label}</span>
              <ArrowUpRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition-opacity" />
            </div>
          </GlassCard>
        ))}
      </div>

      {/* Two Column Layout: Recent Messages & Quick Overview */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        
        {/* Recent Messages */}
        <GlassCard className="p-6">
          <div className="flex items-center justify-between mb-4 pb-3 border-b border-amber-900/10 dark:border-white/10">
            <h3 className="text-base font-bold font-display text-slate-900 dark:text-white flex items-center gap-2">
              <MessageSquare className="w-4 h-4 text-indigo-500" />
              <span>Recent Contact Inquiries</span>
            </h3>
            <button
              onClick={() => onNavigateTab('messages')}
              className="text-xs font-mono text-indigo-600 dark:text-indigo-400 hover:underline"
            >
              View All ({messages.length})
            </button>
          </div>

          {messages.length === 0 ? (
            <div className="py-8 text-center text-xs font-mono text-slate-400">
              No inquiries yet. When visitors fill the contact form, messages appear here.
            </div>
          ) : (
            <div className="space-y-3">
              {messages.slice(0, 4).map((msg) => (
                <div
                  key={msg.id}
                  onClick={() => onNavigateTab('messages')}
                  className={`p-3 rounded-xl border text-xs cursor-pointer transition-all ${
                    msg.isRead
                      ? 'bg-white/40 dark:bg-white/5 border-amber-900/10 dark:border-white/10'
                      : 'bg-indigo-500/10 border-indigo-500/30 font-medium'
                  }`}
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-bold text-slate-900 dark:text-white">{msg.name}</span>
                    <span className="text-[10px] font-mono text-slate-400">{msg.email}</span>
                  </div>
                  <p className="text-slate-600 dark:text-slate-300 line-clamp-1">
                    {msg.subject || msg.message}
                  </p>
                </div>
              ))}
            </div>
          )}
        </GlassCard>

        {/* Live Projects Quick View */}
        <GlassCard className="p-6">
          <div className="flex items-center justify-between mb-4 pb-3 border-b border-amber-900/10 dark:border-white/10">
            <h3 className="text-base font-bold font-display text-slate-900 dark:text-white flex items-center gap-2">
              <FolderGit2 className="w-4 h-4 text-cyan-500" />
              <span>Active GitHub Projects</span>
            </h3>
            <button
              onClick={() => onNavigateTab('projects')}
              className="text-xs font-mono text-indigo-600 dark:text-indigo-400 hover:underline"
            >
              Manage ({projects.length})
            </button>
          </div>

          <div className="space-y-3">
            {projects.slice(0, 4).map((proj) => (
              <div
                key={proj.id}
                className="flex items-center justify-between p-3 rounded-xl bg-white/40 dark:bg-white/5 border border-amber-900/10 dark:border-white/10 text-xs"
              >
                <div>
                  <h4 className="font-bold text-slate-900 dark:text-white">{proj.title}</h4>
                  <span className="text-[10px] font-mono text-indigo-600 dark:text-indigo-400">{proj.category}</span>
                </div>
                <div className="flex items-center gap-2">
                  <a
                    href={proj.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-1.5 rounded bg-slate-200 dark:bg-white/10 hover:text-indigo-500"
                    title="Open GitHub"
                  >
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </GlassCard>

      </div>

    </div>
  );
};

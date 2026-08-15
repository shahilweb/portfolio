import React, { useState, useEffect } from 'react';
import { 
  LayoutDashboard, 
  FolderGit2, 
  Layers, 
  User, 
  GraduationCap, 
  Award, 
  MessageSquare, 
  LogOut, 
  ExternalLink, 
  Sun, 
  Moon, 
  Menu, 
  X,
  ShieldCheck,
  Code2
} from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';
import { authService } from '../../services/api';
import { AdminDashboard } from './AdminDashboard';
import { ManageProjects } from './ManageProjects';
import { ManageSkills } from './ManageSkills';
import { ManageProfile } from './ManageProfile';
import { ManageEducationExperience } from './ManageEducationExperience';
import { ManageCertificates } from './ManageCertificates';
import { ManageMessages } from './ManageMessages';
import { 
  ProfileData, 
  ProjectData, 
  SkillItem, 
  EducationItem, 
  ExperienceItem, 
  CertificateItem, 
  ContactMessage 
} from '../../types';

interface AdminLayoutProps {
  profile: ProfileData;
  projects: ProjectData[];
  skills: SkillItem[];
  education: EducationItem[];
  experience: ExperienceItem[];
  certificates: CertificateItem[];
  messages: ContactMessage[];
  onRefresh: () => void;
  onExit: () => void;
  onToast: (type: 'success' | 'error' | 'info', title: string, message: string) => void;
}

export const AdminLayout: React.FC<AdminLayoutProps> = ({
  profile,
  projects,
  skills,
  education,
  experience,
  certificates,
  messages,
  onRefresh,
  onExit,
  onToast
}) => {
  const { theme, toggleTheme } = useTheme();
  const [activeTab, setActiveTab] = useState<string>('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState<boolean>(false);

  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: <LayoutDashboard className="w-4 h-4" /> },
    { id: 'projects', label: 'Projects', icon: <FolderGit2 className="w-4 h-4" />, count: projects.length },
    { id: 'skills', label: 'Skills', icon: <Layers className="w-4 h-4" />, count: skills.length },
    { id: 'profile', label: 'Profile & Bio', icon: <User className="w-4 h-4" /> },
    { id: 'edu-exp', label: 'Education & Journey', icon: <GraduationCap className="w-4 h-4" /> },
    { id: 'certificates', label: 'Certificates', icon: <Award className="w-4 h-4" />, count: certificates.length },
    { 
      id: 'messages', 
      label: 'Messages', 
      icon: <MessageSquare className="w-4 h-4" />, 
      count: messages.filter(m => !m.isRead).length || undefined 
    },
  ];

  const handleLogout = () => {
    authService.logout();
    onToast('info', 'Logged Out', 'Your admin session has ended.');
    onExit();
  };

  return (
    <div className="min-h-screen bg-slate-100/70 dark:bg-[#080A10] text-slate-900 dark:text-white flex flex-col md:flex-row">
      
      {/* Sidebar Desktop */}
      <aside className="hidden md:flex flex-col w-64 bg-white/80 dark:bg-[#0C0F1D] border-r border-amber-900/10 dark:border-indigo-500/20 backdrop-blur-xl p-5 justify-between shrink-0 h-screen sticky top-0">
        <div className="space-y-6">
          
          {/* Logo & Status */}
          <div className="flex items-center gap-3 pb-4 border-b border-amber-900/10 dark:border-white/10">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-indigo-600 to-violet-600 flex items-center justify-center text-white font-bold text-sm shadow-md">
              SA
            </div>
            <div>
              <h2 className="font-display font-bold text-sm text-slate-900 dark:text-white">
                Shahil Ahamad
              </h2>
              <span className="text-[10px] font-mono text-emerald-600 dark:text-emerald-400 flex items-center gap-1">
                <ShieldCheck className="w-3 h-3" />
                Admin CMS
              </span>
            </div>
          </div>

          {/* Navigation Links */}
          <nav className="space-y-1.5">
            {navItems.map((item) => {
              const active = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-mono font-medium transition-all ${
                    active
                      ? 'bg-indigo-600 text-white shadow-md shadow-indigo-500/30'
                      : 'text-slate-600 dark:text-slate-400 hover:bg-slate-200/60 dark:hover:bg-white/5 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    {item.icon}
                    <span>{item.label}</span>
                  </div>
                  {item.count !== undefined && (
                    <span
                      className={`text-[10px] px-2 py-0.5 rounded-full font-bold ${
                        active
                          ? 'bg-white/20 text-white'
                          : 'bg-slate-200 dark:bg-white/10 text-slate-600 dark:text-slate-300'
                      }`}
                    >
                      {item.count}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Sidebar Bottom Actions */}
        <div className="space-y-2 pt-4 border-t border-amber-900/10 dark:border-white/10">
          <button
            onClick={onExit}
            className="w-full flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-mono text-slate-600 dark:text-slate-400 hover:text-indigo-600 dark:hover:text-white hover:bg-slate-200/50 dark:hover:bg-white/5"
          >
            <ExternalLink className="w-3.5 h-3.5" />
            <span>View Live Portfolio</span>
          </button>

          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-mono text-rose-500 hover:bg-rose-500/10 transition-colors"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0">
        
        {/* Top Header */}
        <header className="h-16 bg-white/70 dark:bg-[#0C0F1D]/80 border-b border-amber-900/10 dark:border-indigo-500/20 backdrop-blur-xl px-6 flex items-center justify-between sticky top-0 z-30">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="p-2 rounded-lg md:hidden text-slate-700 dark:text-white hover:bg-slate-200 dark:hover:bg-white/10"
            >
              <Menu className="w-5 h-5" />
            </button>
            <span className="text-xs font-mono font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
              CMS • {navItems.find(i => i.id === activeTab)?.label}
            </span>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={toggleTheme}
              className="p-2 rounded-xl bg-slate-200/60 dark:bg-white/5 text-slate-700 dark:text-amber-300 border border-amber-900/10 dark:border-white/10 text-xs"
              title="Toggle Theme"
            >
              {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>

            <button
              onClick={onExit}
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-mono font-medium bg-indigo-500/10 text-indigo-600 dark:text-indigo-300 border border-indigo-500/20 hover:bg-indigo-500/20"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              <span>Live Site</span>
            </button>
          </div>
        </header>

        {/* Dynamic CMS Page View */}
        <main className="flex-1 p-6 md:p-8 max-w-6xl mx-auto w-full">
          {activeTab === 'dashboard' && (
            <AdminDashboard
              profile={profile}
              projects={projects}
              skills={skills}
              education={education}
              experience={experience}
              certificates={certificates}
              messages={messages}
              onNavigateTab={(tab) => setActiveTab(tab)}
            />
          )}

          {activeTab === 'projects' && (
            <ManageProjects
              projects={projects}
              onRefresh={onRefresh}
              onToast={onToast}
            />
          )}

          {activeTab === 'skills' && (
            <ManageSkills
              skills={skills}
              onRefresh={onRefresh}
              onToast={onToast}
            />
          )}

          {activeTab === 'profile' && (
            <ManageProfile
              profile={profile}
              onRefresh={onRefresh}
              onToast={onToast}
            />
          )}

          {activeTab === 'edu-exp' && (
            <ManageEducationExperience
              education={education}
              experience={experience}
              onRefresh={onRefresh}
              onToast={onToast}
            />
          )}

          {activeTab === 'certificates' && (
            <ManageCertificates
              certificates={certificates}
              onRefresh={onRefresh}
              onToast={onToast}
            />
          )}

          {activeTab === 'messages' && (
            <ManageMessages
              messages={messages}
              onRefresh={onRefresh}
              onToast={onToast}
            />
          )}
        </main>
      </div>

    </div>
  );
};

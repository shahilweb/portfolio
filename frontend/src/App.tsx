import React, { useState, useEffect, useCallback } from 'react';
import { ThemeProvider } from './context/ThemeContext';
import { Toast, ToastMessage } from './components/ui/Toast';
import { HomePage } from './pages/HomePage';
import { LoginPage } from './pages/LoginPage';
import { AdminLayout } from './pages/admin/AdminLayout';
import { 
  ProfileData, 
  ProjectData, 
  SkillItem, 
  EducationItem, 
  ExperienceItem, 
  CertificateItem, 
  ContactMessage 
} from './types';
import { 
  profileService, 
  projectService, 
  skillService, 
  educationService, 
  experienceService, 
  certificateService, 
  contactService,
  authService 
} from './services/api';
import { 
  initialProfile, 
  initialProjects, 
  initialSkills, 
  initialEducation, 
  initialExperience, 
  initialCertificates 
} from './services/data';

export const App: React.FC = () => {
  const [view, setView] = useState<'home' | 'login' | 'admin'>('home');

  // Data states
  const [profile, setProfile] = useState<ProfileData>(initialProfile);
  const [projects, setProjects] = useState<ProjectData[]>(initialProjects);
  const [skills, setSkills] = useState<SkillItem[]>(initialSkills);
  const [education, setEducation] = useState<EducationItem[]>(initialEducation);
  const [experience, setExperience] = useState<ExperienceItem[]>(initialExperience);
  const [certificates, setCertificates] = useState<CertificateItem[]>(initialCertificates);
  const [messages, setMessages] = useState<ContactMessage[]>([]);

  // Toast notifications state
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  const addToast = (type: 'success' | 'error' | 'info', title: string, message: string) => {
    const id = Date.now().toString();
    setToasts(prev => [...prev, { id, type, title, message }]);
    setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== id));
    }, 4500);
  };

  const removeToast = (id: string) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  };

  // Fetch all live data
  const loadAllData = useCallback(async () => {
    try {
      const [p, pr, sk, ed, ex, ce, msg] = await Promise.all([
        profileService.getProfile(),
        projectService.getProjects(),
        skillService.getSkills(),
        educationService.getEducation(),
        experienceService.getExperience(),
        certificateService.getCertificates(),
        contactService.getMessages(),
      ]);

      if (p) setProfile(p);
      if (pr && pr.length > 0) setProjects(pr);
      if (sk && sk.length > 0) setSkills(sk);
      if (ed && ed.length > 0) setEducation(ed);
      if (ex && ex.length > 0) setExperience(ex);
      if (ce && ce.length > 0) setCertificates(ce);
      if (msg) setMessages(msg);
    } catch (e) {
      console.warn('Using cached offline data fallback', e);
    }
  }, []);

  useEffect(() => {
    loadAllData();

    // Check URL path or hash for #admin or /admin
    if (window.location.pathname.includes('/admin') || window.location.hash === '#admin') {
      if (authService.isAuthenticated()) {
        setView('admin');
      } else {
        setView('login');
      }
    }
  }, [loadAllData]);

  const handleAdminClick = () => {
    if (authService.isAuthenticated()) {
      setView('admin');
    } else {
      setView('login');
    }
  };

  return (
    <ThemeProvider>
      {view === 'home' && (
        <HomePage
          profile={profile}
          projects={projects}
          skills={skills}
          education={education}
          experience={experience}
          certificates={certificates}
          onAdminClick={handleAdminClick}
          onToast={addToast}
        />
      )}

      {view === 'login' && (
        <LoginPage
          onSuccess={() => setView('admin')}
          onBack={() => setView('home')}
          onToast={addToast}
        />
      )}

      {view === 'admin' && (
        <AdminLayout
          profile={profile}
          projects={projects}
          skills={skills}
          education={education}
          experience={experience}
          certificates={certificates}
          messages={messages}
          onRefresh={loadAllData}
          onExit={() => setView('home')}
          onToast={addToast}
        />
      )}

      {/* Global Toast Manager */}
      <Toast toasts={toasts} onDismiss={removeToast} />
    </ThemeProvider>
  );
};

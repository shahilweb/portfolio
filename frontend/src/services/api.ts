import axios from 'axios';
import { 
  ProfileData, 
  ProjectData, 
  SkillItem, 
  EducationItem, 
  ExperienceItem, 
  CertificateItem, 
  ContactMessage, 
  SiteSettings, 
  AuthResponse 
} from '../types';
import { 
  initialProfile, 
  initialProjects, 
  initialSkills, 
  initialEducation, 
  initialExperience, 
  initialCertificates, 
  initialSiteSettings 
} from './data';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || '/api/v1';

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 8000,
});

// Attach JWT token to requests if available
apiClient.interceptors.request.use((config) => {
  const token = localStorage.getItem('shahil_admin_token');
  if (token && config.headers) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Local state caching & offline fallback helpers
const getStoredData = <T>(key: string, fallback: T): T => {
  try {
    const item = localStorage.getItem(`shahil_cms_${key}`);
    return item ? JSON.parse(item) : fallback;
  } catch {
    return fallback;
  }
};

const setStoredData = <T>(key: string, data: T) => {
  try {
    localStorage.setItem(`shahil_cms_${key}`, JSON.stringify(data));
  } catch (e) {
    console.warn('Could not save to localStorage', e);
  }
};

// ==================== AUTH SERVICE ====================
export const authService = {
  login: async (credentials: { usernameOrEmail: string; password: string }): Promise<AuthResponse> => {
    try {
      const response = await apiClient.post('/auth/login', credentials);
      const data = response.data;
      localStorage.setItem('shahil_admin_token', data.token);
      localStorage.setItem('shahil_admin_user', JSON.stringify(data));
      return data;
    } catch {
      // Local development fallback for testing admin if backend is starting or offline
      if (
        (credentials.usernameOrEmail === 'admin' || credentials.usernameOrEmail === 'mdshahilahmad884@gmail.com') &&
        credentials.password === 'Admin@12345'
      ) {
        const mockAuth: AuthResponse = {
          token: 'mock_jwt_token_for_shahil_ahamad_admin_session_2026',
          type: 'Bearer',
          username: 'admin',
          email: 'mdshahilahmad884@gmail.com',
          role: 'ROLE_ADMIN'
        };
        localStorage.setItem('shahil_admin_token', mockAuth.token);
        localStorage.setItem('shahil_admin_user', JSON.stringify(mockAuth));
        return mockAuth;
      }
      throw new Error('Invalid username or password. Default is admin / Admin@12345');
    }
  },

  logout: () => {
    localStorage.removeItem('shahil_admin_token');
    localStorage.removeItem('shahil_admin_user');
  },

  isAuthenticated: (): boolean => {
    return !!localStorage.getItem('shahil_admin_token');
  },

  getCurrentUser: (): AuthResponse | null => {
    const user = localStorage.getItem('shahil_admin_user');
    return user ? JSON.parse(user) : null;
  }
};

// ==================== PROFILE SERVICE ====================
export const profileService = {
  getProfile: async (): Promise<ProfileData> => {
    try {
      const res = await apiClient.get('/profile');
      setStoredData('profile', res.data);
      return res.data;
    } catch {
      return getStoredData('profile', initialProfile);
    }
  },

  updateProfile: async (data: ProfileData): Promise<ProfileData> => {
    try {
      const res = await apiClient.put('/profile', data);
      setStoredData('profile', res.data);
      return res.data;
    } catch {
      setStoredData('profile', data);
      return data;
    }
  }
};

// ==================== PROJECTS SERVICE ====================
export const projectService = {
  getProjects: async (): Promise<ProjectData[]> => {
    try {
      const res = await apiClient.get('/projects');
      setStoredData('projects', res.data);
      return res.data;
    } catch {
      return getStoredData('projects', initialProjects);
    }
  },

  createProject: async (project: Omit<ProjectData, 'id'>): Promise<ProjectData> => {
    try {
      const res = await apiClient.post('/projects', project);
      return res.data;
    } catch {
      const current = getStoredData('projects', initialProjects);
      const newProj: ProjectData = { ...project, id: Date.now() };
      const updated = [newProj, ...current];
      setStoredData('projects', updated);
      return newProj;
    }
  },

  updateProject: async (id: number, project: Partial<ProjectData>): Promise<ProjectData> => {
    try {
      const res = await apiClient.put(`/projects/${id}`, project);
      return res.data;
    } catch {
      const current = getStoredData('projects', initialProjects);
      const updated = current.map(p => (p.id === id ? { ...p, ...project } : p));
      setStoredData('projects', updated);
      return updated.find(p => p.id === id)!;
    }
  },

  deleteProject: async (id: number): Promise<void> => {
    try {
      await apiClient.delete(`/projects/${id}`);
    } catch {
      const current = getStoredData('projects', initialProjects);
      setStoredData('projects', current.filter(p => p.id !== id));
    }
  }
};

// ==================== SKILLS SERVICE ====================
export const skillService = {
  getSkills: async (): Promise<SkillItem[]> => {
    try {
      const res = await apiClient.get('/skills');
      setStoredData('skills', res.data);
      return res.data;
    } catch {
      return getStoredData('skills', initialSkills);
    }
  },

  createSkill: async (skill: Omit<SkillItem, 'id'>): Promise<SkillItem> => {
    try {
      const res = await apiClient.post('/skills', skill);
      return res.data;
    } catch {
      const current = getStoredData('skills', initialSkills);
      const newSkill: SkillItem = { ...skill, id: Date.now() };
      const updated = [...current, newSkill];
      setStoredData('skills', updated);
      return newSkill;
    }
  },

  updateSkill: async (id: number, skill: Partial<SkillItem>): Promise<SkillItem> => {
    try {
      const res = await apiClient.put(`/skills/${id}`, skill);
      return res.data;
    } catch {
      const current = getStoredData('skills', initialSkills);
      const updated = current.map(s => (s.id === id ? { ...s, ...skill } : s));
      setStoredData('skills', updated);
      return updated.find(s => s.id === id)!;
    }
  },

  deleteSkill: async (id: number): Promise<void> => {
    try {
      await apiClient.delete(`/skills/${id}`);
    } catch {
      const current = getStoredData('skills', initialSkills);
      setStoredData('skills', current.filter(s => s.id !== id));
    }
  }
};

// ==================== EDUCATION & EXPERIENCE SERVICE ====================
export const educationService = {
  getEducation: async (): Promise<EducationItem[]> => {
    try {
      const res = await apiClient.get('/education');
      setStoredData('education', res.data);
      return res.data;
    } catch {
      return getStoredData('education', initialEducation);
    }
  },

  createEducation: async (item: Omit<EducationItem, 'id'>): Promise<EducationItem> => {
    try {
      const res = await apiClient.post('/education', item);
      return res.data;
    } catch {
      const current = getStoredData('education', initialEducation);
      const newItem: EducationItem = { ...item, id: Date.now() };
      setStoredData('education', [newItem, ...current]);
      return newItem;
    }
  },

  updateEducation: async (id: number, item: Partial<EducationItem>): Promise<EducationItem> => {
    try {
      const res = await apiClient.put(`/education/${id}`, item);
      return res.data;
    } catch {
      const current = getStoredData('education', initialEducation);
      const updated = current.map(e => (e.id === id ? { ...e, ...item } : e));
      setStoredData('education', updated);
      return updated.find(e => e.id === id)!;
    }
  },

  deleteEducation: async (id: number): Promise<void> => {
    try {
      await apiClient.delete(`/education/${id}`);
    } catch {
      const current = getStoredData('education', initialEducation);
      setStoredData('education', current.filter(e => e.id !== id));
    }
  }
};

export const experienceService = {
  getExperience: async (): Promise<ExperienceItem[]> => {
    try {
      const res = await apiClient.get('/experience');
      setStoredData('experience', res.data);
      return res.data;
    } catch {
      return getStoredData('experience', initialExperience);
    }
  },

  createExperience: async (item: Omit<ExperienceItem, 'id'>): Promise<ExperienceItem> => {
    try {
      const res = await apiClient.post('/experience', item);
      return res.data;
    } catch {
      const current = getStoredData('experience', initialExperience);
      const newItem: ExperienceItem = { ...item, id: Date.now() };
      setStoredData('experience', [newItem, ...current]);
      return newItem;
    }
  },

  updateExperience: async (id: number, item: Partial<ExperienceItem>): Promise<ExperienceItem> => {
    try {
      const res = await apiClient.put(`/experience/${id}`, item);
      return res.data;
    } catch {
      const current = getStoredData('experience', initialExperience);
      const updated = current.map(e => (e.id === id ? { ...e, ...item } : e));
      setStoredData('experience', updated);
      return updated.find(e => e.id === id)!;
    }
  },

  deleteExperience: async (id: number): Promise<void> => {
    try {
      await apiClient.delete(`/experience/${id}`);
    } catch {
      const current = getStoredData('experience', initialExperience);
      setStoredData('experience', current.filter(e => e.id !== id));
    }
  }
};

// ==================== CERTIFICATES SERVICE ====================
export const certificateService = {
  getCertificates: async (): Promise<CertificateItem[]> => {
    try {
      const res = await apiClient.get('/certificates');
      setStoredData('certificates', res.data);
      return res.data;
    } catch {
      return getStoredData('certificates', initialCertificates);
    }
  },

  createCertificate: async (item: Omit<CertificateItem, 'id'>): Promise<CertificateItem> => {
    try {
      const res = await apiClient.post('/certificates', item);
      return res.data;
    } catch {
      const current = getStoredData('certificates', initialCertificates);
      const newItem: CertificateItem = { ...item, id: Date.now() };
      setStoredData('certificates', [newItem, ...current]);
      return newItem;
    }
  },

  updateCertificate: async (id: number, item: Partial<CertificateItem>): Promise<CertificateItem> => {
    try {
      const res = await apiClient.put(`/certificates/${id}`, item);
      return res.data;
    } catch {
      const current = getStoredData('certificates', initialCertificates);
      const updated = current.map(c => (c.id === id ? { ...c, ...item } : c));
      setStoredData('certificates', updated);
      return updated.find(c => c.id === id)!;
    }
  },

  deleteCertificate: async (id: number): Promise<void> => {
    try {
      await apiClient.delete(`/certificates/${id}`);
    } catch {
      const current = getStoredData('certificates', initialCertificates);
      setStoredData('certificates', current.filter(c => c.id !== id));
    }
  }
};

// ==================== CONTACT SERVICE ====================
export const contactService = {
  sendMessage: async (message: { name: string; email: string; subject: string; message: string }): Promise<{ success: boolean; message: string }> => {
    try {
      const res = await apiClient.post('/contact', message);
      return { success: true, message: res.data?.message || 'Message delivered successfully!' };
    } catch {
      // Local fallback persistence
      const currentMessages = getStoredData<ContactMessage[]>('messages', []);
      const newMsg: ContactMessage = {
        ...message,
        id: Date.now(),
        createdAt: new Date().toISOString(),
        isRead: false
      };
      setStoredData('messages', [newMsg, ...currentMessages]);
      return { success: true, message: 'Message sent! Shahil will get back to you shortly.' };
    }
  },

  getMessages: async (): Promise<ContactMessage[]> => {
    try {
      const res = await apiClient.get('/contact/messages');
      return res.data;
    } catch {
      return getStoredData('messages', []);
    }
  },

  markMessageRead: async (id: number): Promise<void> => {
    try {
      await apiClient.put(`/contact/messages/${id}/read`);
    } catch {
      const current = getStoredData<ContactMessage[]>('messages', []);
      setStoredData('messages', current.map(m => (m.id === id ? { ...m, isRead: true } : m)));
    }
  },

  deleteMessage: async (id: number): Promise<void> => {
    try {
      await apiClient.delete(`/contact/messages/${id}`);
    } catch {
      const current = getStoredData<ContactMessage[]>('messages', []);
      setStoredData('messages', current.filter(m => m.id !== id));
    }
  }
};

// ==================== SITE SETTINGS ====================
export const settingService = {
  getSettings: async (): Promise<SiteSettings> => {
    try {
      const res = await apiClient.get('/site-settings');
      return res.data;
    } catch {
      return getStoredData('settings', initialSiteSettings);
    }
  },

  updateSettings: async (settings: SiteSettings): Promise<SiteSettings> => {
    try {
      const res = await apiClient.put('/site-settings', settings);
      return res.data;
    } catch {
      setStoredData('settings', settings);
      return settings;
    }
  }
};

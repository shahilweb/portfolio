export interface ProfileData {
  id?: number;
  name: string;
  tagline: string;
  headline: string;
  bio: string;
  aboutStory: string;
  email: string;
  phone: string;
  location: string;
  university: string;
  degree: string;
  duration: string;
  githubUrl: string;
  linkedinUrl: string;
  instagramUrl: string;
  avatarUrl: string;
  resumeUrl: string;
  isOpenToWork: boolean;
  yearsOfExperience: string;
  projectsCompleted: string;
  problemSolvingCount: string;
  cgpa: string;
}

export interface ProjectData {
  id: number;
  title: string;
  slug: string;
  tagline: string;
  description: string;
  longDescription: string;
  category: 'Full-Stack' | 'Systems & Linux' | 'Algorithms & Problem Solving' | 'Frontend';
  featured: boolean;
  tags: string[];
  githubUrl: string;
  liveUrl?: string;
  imageUrl: string;
  highlights: string[];
  metrics?: { label: string; value: string }[];
  techStack: { name: string; category: string }[];
  date: string;
}

export interface SkillItem {
  id: number;
  name: string;
  category: 'Frontend' | 'Backend & API' | 'Databases' | 'DevOps & Tools' | 'Core CS & Concepts';
  level: number; // 0-100
  iconName: string;
  description?: string;
  featured?: boolean;
}

export interface EducationItem {
  id: number;
  institution: string;
  degree: string;
  field: string;
  duration: string;
  status: string;
  location: string;
  grade?: string;
  description: string;
  highlights: string[];
  courses: string[];
}

export interface ExperienceItem {
  id: number;
  title: string;
  organization: string;
  period: string;
  type: 'Education & Milestone' | 'Open Source' | 'Hackathon & Challenge' | 'Personal Development';
  location: string;
  description: string;
  achievements: string[];
  technologies: string[];
}

export interface CertificateItem {
  id: number;
  title: string;
  issuer: string;
  issueDate: string;
  credentialUrl?: string;
  credentialId?: string;
  category: string;
  skills: string[];
}

export interface ContactMessage {
  id?: number;
  name: string;
  email: string;
  subject: string;
  message: string;
  createdAt?: string;
  isRead?: boolean;
}

export interface SiteSettings {
  id?: number;
  siteTitle: string;
  siteDescription: string;
  enable3D: boolean;
  themeDefault: 'dark' | 'cream';
  maintenanceMode: boolean;
  contactEmailNotification: boolean;
}

export interface AuthResponse {
  token: string;
  type: string;
  username: string;
  email: string;
  role: string;
}

import React from 'react';
import { 
  ProfileData, 
  ProjectData, 
  SkillItem, 
  EducationItem, 
  ExperienceItem, 
  CertificateItem 
} from '../types';
import { BackgroundParticles } from '../components/3d/BackgroundParticles';
import { Navbar } from '../components/layout/Navbar';
import { Footer } from '../components/layout/Footer';
import { HeroSection } from '../components/sections/HeroSection';
import { AboutSection } from '../components/sections/AboutSection';
import { SkillsSection } from '../components/sections/SkillsSection';
import { ProjectsSection } from '../components/sections/ProjectsSection';
import { EducationSection } from '../components/sections/EducationSection';
import { ExperienceSection } from '../components/sections/ExperienceSection';
import { CertificatesSection } from '../components/sections/CertificatesSection';
import { ResumeSection } from '../components/sections/ResumeSection';
import { ContactSection } from '../components/sections/ContactSection';

interface HomePageProps {
  profile: ProfileData;
  projects: ProjectData[];
  skills: SkillItem[];
  education: EducationItem[];
  experience: ExperienceItem[];
  certificates: CertificateItem[];
  onAdminClick: () => void;
  onToast: (type: 'success' | 'error' | 'info', title: string, message: string) => void;
}

export const HomePage: React.FC<HomePageProps> = ({
  profile,
  projects,
  skills,
  education,
  experience,
  certificates,
  onAdminClick,
  onToast
}) => {
  return (
    <div className="relative min-h-screen">
      {/* 3D Background Particles Mesh */}
      <BackgroundParticles />

      {/* Navigation Header */}
      <Navbar onAdminClick={onAdminClick} />

      {/* Main Content Sections */}
      <main className="relative z-10">
        <HeroSection profile={profile} />
        <AboutSection profile={profile} />
        <SkillsSection skills={skills} />
        <ProjectsSection projects={projects} />
        <EducationSection education={education} />
        <ExperienceSection experience={experience} />
        <CertificatesSection certificates={certificates} />
        <ResumeSection profile={profile} />
        <ContactSection profile={profile} onToast={onToast} />
      </main>

      {/* Footer */}
      <Footer profile={profile} onAdminClick={onAdminClick} />
    </div>
  );
};

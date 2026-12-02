export interface ProfileData {
  name: string;
  initials: string;
  roleTitle: string;
  role: string;
  tagline: string;
  location: string;
  email: string;
  telephone: string;
  linkedinUrl: string;
  linkedinLabel: string;
  githubUrl?: string;
  githubLabel?: string;
  cvDownloadUrl: string;
  cvFileName: string;
  aboutParagraphs: string[];
  homeParagraphs: string[];
  allRightsReserved: string;
  highlights: {
    title: string;
    description: string;
    icon: 'backend' | 'frontend' | 'database' | 'agile';
  }[];
  languages: {
    name: string;
    level: string;
  }[];
}

export interface SkillItem {
  name: string;
  tag?: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  subtitle: string;
  icon: 'frontend' | 'backend' | 'database' | 'cloud' | 'tools';
  skills: SkillItem[];
}

export interface ExperienceItem {
  company: string;
  role: string;
  period: string;
  summary: string;
  clients: string[];
  responsibilities: string[];
  technologies: string[];
}

export type ProjectCategory = 'enterprise' | 'independent';

export interface ProjectItem {
  id: string;
  title: string;
  category: ProjectCategory; 
  shortDescription: string;
  shortDescriptionAdditional?: string;
  technologies: string[];
  features: string[];
  githubUrl?: string;
  liveDemoUrl?: string;
}

export interface EducationItem {
  institution: string;
  title: string;
  type: 'certification' | 'academy' | 'diploma';
  typeLabel: string;
}

// Portfolio TypeScript Definitions

export interface SocialLink {
  platform: 'github' | 'linkedin' | 'email' | 'phone';
  url: string;
  label: string;
}

export interface Experience {
  id: string;
  company: string;
  location: string;
  role: string;
  level?: string;
  period: string;
  teamSize?: string;
  context?: string;
  highlights: ExperienceHighlight[];
}

export interface ExperienceHighlight {
  category: string;
  items: string[];
}

export interface Skill {
  category: string;
  items: string[];
}

export interface Project {
  id: string;
  title: string;
  year: string;
  description: string;
  highlights: string[];
  tech?: string[];
}

export interface Award {
  title: string;
  year: string;
}

export interface Education {
  degree: string;
  institution: string;
  location: string;
  period: string;
  score: string;
}

export interface PersonalInfo {
  name: string;
  title: string;
  subtitle: string;
  email: string;
  phone: string;
  location: string;
  availability: string;
  summary: string;
  socials: SocialLink[];
}

export interface PortfolioData {
  personal: PersonalInfo;
  skills: Skill[];
  experience: Experience[];
  projects: Project[];
  awards: Award[];
  education: Education[];
}

export interface Skill {
  name: string;
  icon: string;
  level: number; // 1-5 scale
}

export interface Technology {
  name: string;
  category: 'frontend' | 'backend' | 'database' | 'tool' | 'cloud';
}

export interface Experience {
  id: string;
  title: string;
  company: string;
  period: string;
  location: string;
  technologies: Technology[];
  description: string;
  achievements: string[];
  skillsSummary: string;
}

export interface PersonalInfo {
  name: string;
  title: string;
  email: string;
  phone: string;
  location: string;
  linkedin: string;
  github: string;
  summary: string;
}
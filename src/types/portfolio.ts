export type ProficiencyLevel = 'Advanced' | 'Intermediate' | 'Basic' | 'Learning' | 'Used';

export interface SkillItem {
  name: string;
  level: ProficiencyLevel;
}

export interface SkillCategory {
  id: string;
  title: string;
  items: SkillItem[];
}

export interface ProjectItem {
  slug: string;
  indexLabel: string;
  title: string;
  subtitle: string;
  category: 'Personal' | 'Academic';
  stack: string[];
  summary: string;
  objective: string;
  description: string;
  features: string[];
  implementationDetails: string[];
  imageUrl?: string;
  liveUrl?: string;
  repoUrl?: string;
  assetsPending: boolean;
}

export interface ExperienceItem {
  id: string;
  organization: string;
  role: string;
  period: string;
  location: string;
  description: string;
  detailsPending?: boolean;
}

export interface EducationItem {
  id: string;
  institution: string;
  credential: string;
  period: string;
  score: string;
}

export interface LeadershipItem {
  id: string;
  organization: string;
  role: string;
  period?: string;
  description?: string;
  confirmed: boolean;
}

export interface ContactLinks {
  email: string;
  github: string;
  linkedin: string;
  instagram?: string;
  whatsappNumber?: string;
  whatsappPublic?: boolean;
  resumePath?: string;
}

export type PerformanceTier = 'high' | 'medium' | 'low';

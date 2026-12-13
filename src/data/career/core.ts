import data from './core.json';

export type CareerProjectPlacement = 'summary_visible' | 'additional_detail';
export type CareerSourceType = 'resume' | 'public_detail';
export type CareerVisibility = 'featured' | 'supporting' | 'archive';

export interface CareerCompanyCore {
  id: string;
  company: string;
  position: string;
  startedAt: string;
  endedAt?: string | null;
  keywords: string[];
}

export interface CareerProjectCore {
  id: string;
  companyId: string;
  title: string;
  visibility: CareerVisibility;
  sourceType: CareerSourceType;
  resumePlacement: CareerProjectPlacement;
  category: string;
  kind: string;
  summary: string;
  resumeDescription: string;
  details: string[];
  achievements: string[];
  skills: string[];
  resumeTech: string[];
  keywords: string[];
  period: string;
  startDate: string;
  endDate: string | null;
  resumeRole: string;
  role: string;
  countsAsCareerPeriod: true;
}

export interface CareerEducationCore {
  id: string;
  institution: string;
  activity: string;
  title: string;
  period: string;
  startDate: string;
  endDate: string;
  role: string;
  category: string;
  kind: string;
  summary: string;
  details: string[];
  skills: string[];
  keywords: string[];
}

export interface CareerAchievementCore {
  id: string;
  resumeTitle: string;
  title: string;
  detail: string;
  date: string;
  isoDate: string;
  category: string;
  kind: string;
  sourceType: CareerSourceType;
  sourceUrl?: string;
  sourceDescription?: string;
  image?: string;
  summary: string;
  details: string[];
  keywords: string[];
  role: string;
}

export const careerProfile = data.profile;
export const careerCompanies: CareerCompanyCore[] = data.companies;
export const careerProjects = data.projects as CareerProjectCore[];
export const careerEducation: CareerEducationCore[] = data.education;
export const careerAchievements = data.achievements as CareerAchievementCore[];
export const careerSkillGroups = data.skillGroups;

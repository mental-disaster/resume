import 'server-only';

import {
  careerAchievements,
  careerCompanies,
  careerEducation,
  careerProfile,
  careerProjects,
  careerSkillGroups,
  type CareerAchievementCore,
  type CareerEducationCore,
  type CareerProjectCore,
} from '@/data/career/core';

import aiCareer from './aiCareer.json';
import type { PublicCareerItem } from './publicCareerTypes';

export type {
  PublicCareerItem,
  PublicCareerResumePlacement,
  PublicCareerSourceType,
  PublicCareerVisibility,
} from './publicCareerTypes';

const aiWorkCareerItems = aiCareer.work as PublicCareerItem[];
const aiSupportingCareerItems = aiCareer.supporting as PublicCareerItem[];
const additionalDetailsByProjectId: Record<string, string[]> = aiCareer.projectDetails;
const agentContextByCoreId: Record<string, string> = aiCareer.agentContext;
const employmentByCompanyId = new Map(
  careerCompanies.map(({ id, company, position, startedAt, endedAt }) => [
    id,
    { company, position, startedAt, endedAt: endedAt ?? null },
  ])
);

const profileOverview: PublicCareerItem = {
  id: 'profile.overview',
  title: '자기소개 및 핵심 역량',
  visibility: 'featured',
  sourceType: 'resume',
  category: 'profile',
  summary: careerProfile.summary,
  details: [
    ...careerProfile.description,
    ...careerProfile.strengths.map(({ label, detail }) => `${label} · ${detail}`),
  ],
  skills: careerSkillGroups.flatMap(group => group.tech),
  keywords: [
    '자기소개',
    '핵심 역량',
    '기술 스택',
    ...careerProfile.strengths.map(item => item.label),
  ],
  role: careerProfile.experience.position,
  countsAsCareerPeriod: false,
};

const toPublicCareerProject = (project: CareerProjectCore): PublicCareerItem => ({
  id: project.id,
  title: project.title,
  visibility: project.visibility,
  sourceType: project.sourceType,
  resumePlacement: project.resumePlacement,
  employment: employmentByCompanyId.get(project.companyId),
  category: project.category,
  kind: project.kind,
  summary: project.summary,
  details: [
    ...project.details,
    ...project.achievements,
    ...(additionalDetailsByProjectId[project.id] ?? []),
  ],
  agentContext: agentContextByCoreId[project.id],
  skills: project.skills,
  keywords: project.keywords,
  period: project.period,
  startDate: project.startDate,
  endDate: project.endDate,
  role: project.role,
  countsAsCareerPeriod: project.countsAsCareerPeriod,
});

const toPublicCareerEducation = (education: CareerEducationCore): PublicCareerItem => ({
  id: education.id,
  title: education.title,
  visibility: 'supporting',
  sourceType: 'resume',
  category: education.category,
  kind: education.kind,
  summary: education.summary,
  details: education.details,
  agentContext: agentContextByCoreId[education.id],
  skills: education.skills,
  keywords: education.keywords,
  period: education.period,
  startDate: education.startDate,
  endDate: education.endDate,
  role: education.role,
  countsAsCareerPeriod: false,
});

const toPublicCareerAchievement = (achievement: CareerAchievementCore): PublicCareerItem => ({
  id: achievement.id,
  title: achievement.title,
  visibility: 'supporting',
  sourceType: achievement.sourceType,
  category: achievement.category,
  kind: achievement.kind,
  sourceUrl: achievement.sourceUrl,
  sourceDescription: achievement.sourceDescription,
  summary: achievement.summary,
  details: achievement.details,
  agentContext: agentContextByCoreId[achievement.id],
  keywords: achievement.keywords,
  date: achievement.isoDate,
  role: achievement.role,
  countsAsCareerPeriod: false,
});

const byRecency = (a: PublicCareerItem, b: PublicCareerItem) =>
  (b.endDate ?? '9999').localeCompare(a.endDate ?? '9999') ||
  (b.startDate ?? '').localeCompare(a.startDate ?? '');

export const publicCareer: PublicCareerItem[] = [
  profileOverview,
  ...[...careerProjects.map(toPublicCareerProject), ...aiWorkCareerItems].sort(byRecency),
  ...careerEducation.map(toPublicCareerEducation),
  ...careerAchievements.map(toPublicCareerAchievement),
  ...aiSupportingCareerItems,
];

export const publicCareerById = new Map(publicCareer.map(item => [item.id, item]));

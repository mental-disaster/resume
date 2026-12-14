import { careerCompanies, careerProjects } from '@/data/career/core';
import { Project } from '@/data/projects';
import { IconBrowser } from '@tabler/icons-react';

export interface Experience {
  company: string;
  position: string;
  startedAt: string;
  endedAt?: string;
  description?: string;
  icon: React.ElementType;
  projects: Project[];
  keywords: string[];
}

export const experience: Experience[] = careerCompanies.map(company => ({
  company: company.company,
  position: company.position,
  startedAt: company.startedAt,
  ...(company.endedAt ? { endedAt: company.endedAt } : {}),
  icon: IconBrowser,
  projects: careerProjects
    .filter(
      project => project.companyId === company.id && project.resumePlacement === 'summary_visible'
    )
    .map(project => ({
      title: project.title,
      description: project.resumeDescription,
      tech: project.resumeTech,
      startedAt: project.startDate.replace('-', '.'),
      ...(project.endDate ? { endedAt: project.endDate.replace('-', '.') } : {}),
      position: project.resumeRole,
      details: project.details,
      achievements: project.achievements,
    })),
  keywords: company.keywords,
}));

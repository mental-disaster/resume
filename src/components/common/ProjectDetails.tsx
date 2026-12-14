import type { Project } from '@/data/projects';

type ProjectDetailsProps = {
  project: Project;
  heading: 'h4' | 'h5';
};

export function ProjectDetails({ project, heading: Heading }: ProjectDetailsProps) {
  return (
    <>
      <div className="grid gap-1 sm:grid-cols-[1fr_auto] sm:items-start sm:gap-4 print:break-inside-avoid print:break-after-avoid">
        <div>
          <Heading className="text-lg print:text-sm font-bold text-slate-950">
            {project.title}
          </Heading>
          {project.position && (
            <p className="mt-1 text-sm print:text-xs font-semibold text-slate-600">
              {project.position}
            </p>
          )}
        </div>
        <span className="text-sm print:text-xs text-slate-500 sm:text-right">
          {project.startedAt} - {project.endedAt || '현재'}
        </span>
      </div>

      {project.description && (
        <p className="mt-2 text-base print:text-sm print:leading-normal text-slate-700">
          {project.description}
        </p>
      )}

      {project.details && project.details.length > 0 && (
        <ul className="mt-2 list-disc space-y-1.5 pl-4 text-base print:space-y-0.5 print:text-sm print:leading-normal text-slate-700 marker:text-slate-400">
          {project.details.map((detail, index) => (
            <li key={index}>{detail}</li>
          ))}
        </ul>
      )}

      {project.achievements && project.achievements.length > 0 && (
        <div className="mt-3 print:mt-2 print:break-inside-avoid">
          <p className="text-sm print:text-xs font-bold text-slate-500">주요 성과</p>
          <ul className="mt-1 list-disc space-y-1 pl-4 text-base print:text-sm print:leading-normal text-slate-900 marker:text-slate-400">
            {project.achievements.map((achievement, index) => (
              <li key={index}>{achievement}</li>
            ))}
          </ul>
        </div>
      )}
    </>
  );
}

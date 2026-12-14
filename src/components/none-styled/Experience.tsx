import { ProjectDetails } from '@/components/common/ProjectDetails';
import { experience } from '@/data/experience';
import { SECTION_TITLE_LOOSE_CLASS } from '@/components/none-styled/styles';

export default function Experience() {
  return (
    <section>
      <h3 className={SECTION_TITLE_LOOSE_CLASS}>경력 사항</h3>
      {experience.map((exp, index) => (
        <article key={index} className="mt-10 first-of-type:mt-0 print:mt-0">
          <div className="mb-5 grid gap-1 print:break-inside-avoid print:break-after-avoid sm:grid-cols-[1fr_auto] sm:items-start sm:gap-4">
            <div>
              <h4 className="text-[1.375rem] leading-8 print:text-base font-bold text-slate-950">
                {exp.company}
              </h4>
              <p className="mt-1 text-base print:text-sm font-semibold text-slate-700">
                {exp.position}
              </p>
              {exp.description && (
                <p className="mt-1 text-base print:text-sm/6 text-slate-600">{exp.description}</p>
              )}
            </div>
            <span className="text-base print:text-sm text-slate-600 sm:text-right">
              {exp.startedAt} - {exp.endedAt || '현재'}
            </span>
          </div>

          {exp.projects.length > 0 && (
            <div className="space-y-5">
              {exp.projects.map((project, idx) => (
                <article
                  key={idx}
                  className="border-l border-slate-200 pl-4 print:break-inside-avoid"
                >
                  <ProjectDetails project={project} heading="h5" />
                  <p className="mt-2 text-sm print:text-xs/5 print:break-before-avoid text-slate-500">
                    사용 기술: {project.tech.join(', ')}
                  </p>
                </article>
              ))}
            </div>
          )}
        </article>
      ))}
    </section>
  );
}

import { aboutData } from '@/data/about';

export function CoreStrengths() {
  return (
    <ul className="list-disc space-y-2 pl-5 text-base text-slate-700 marker:text-slate-400 sm:space-y-1 print:space-y-0 print:text-sm">
      {aboutData.strengths.map(({ label, detail }) => (
        <li key={label} className="break-keep print:break-inside-avoid">
          <div className="sm:grid sm:grid-cols-[6rem_1fr] sm:gap-3">
            <strong className="mr-2 font-semibold text-slate-900 sm:mr-0">{label}</strong>
            <span>{detail}</span>
          </div>
        </li>
      ))}
    </ul>
  );
}

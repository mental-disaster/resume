import { aboutData } from '@/data/about';
import { CoreStrengths } from '@/components/common/CoreStrengths';
import { SECTION_TITLE_CLASS } from '@/components/none-styled/styles';

export default function About() {
  return (
    <section>
      <h3 className={SECTION_TITLE_CLASS}>핵심 요약</h3>
      <p className="break-keep text-base text-slate-900 print:text-sm/6">{aboutData.summary}</p>
      <h4 className="mt-3 mb-2 font-bold text-slate-950 print:my-1 print:text-sm">핵심 역량</h4>
      <CoreStrengths />
    </section>
  );
}

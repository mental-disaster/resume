import Hero from '@/components/styled/Hero';
import About from '@/components/styled/About';
import Experience from '@/components/styled/Experience';
import Skills from '@/components/styled/Skills';
import Achievements from '@/components/styled/Achievements';
import Contact from '@/components/styled/Contact';
import Education from '@/components/styled/Education';
import Resume from '@/components/none-styled/Resume';

export default function Page() {
  return (
    <main>
      <div className="min-h-screen print:hidden">
        <Hero />
        <About />
        <Experience />
        <Skills />
        <Education />
        <Achievements />
        <Contact />
      </div>
      {/* 스크롤 위치나 상세창의 열림 여부와 관계없이 전체 경력을 인쇄한다. */}
      <div className="hidden print:block">
        <Resume />
      </div>
    </main>
  );
}

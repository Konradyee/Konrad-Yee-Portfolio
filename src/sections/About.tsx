
import { useEffect, useRef } from 'react';
import {
  GraduationCap,
  Award,
  Building2,
  Users,
  DraftingCompass,
  Leaf,
  Lightbulb,
} from 'lucide-react';

const About = () => {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('active');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
    );

    const elements = section.querySelectorAll('.reveal');
    elements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  const stats = [
    { icon: Building2, value: '60+', label: 'Solar Projects' },
    { icon: DraftingCompass, value: '65.5 m', label: 'Bridge Design' },
    { icon: Users, value: '3rd', label: 'Transportation Debate' },
    { icon: GraduationCap, value: '2029', label: 'Expected Graduation' },
  ];

  const coursework = [
    'Construction Management (Revit)',
    'Engineering Strategies & Practices',
    'Excel & Gantt Project Planning',
    'Statics',
    'Structural Analysis',
    'GIS & Spatial Analysis',
  ];

  const focusAreas = [
    'Structural Design & Analysis',
    'Bridge & Infrastructure Engineering',
    'Construction Management',
    'GIS & Spatial Analysis',
    'Sustainable Engineering Solutions',
  ];

  return (
    <section
      id="about"
      ref={sectionRef}
      className="py-20 lg:py-28 bg-white"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* SECTION HEADER */}
        <div className="text-center mb-16 reveal opacity-0-init">
          <span className="text-[hsl(var(--gold))] font-semibold text-sm uppercase tracking-wider">
            About Me
          </span>

          <h2 className="text-4xl lg:text-5xl font-bold text-[hsl(var(--navy))] mt-3">
            My Journey in Civil Engineering
          </h2>

          <p className="text-gray-500 max-w-2xl mx-auto mt-5 leading-relaxed">
            Developing engineering knowledge through technical learning,
            practical projects, and a commitment to building better
            infrastructure.
          </p>
        </div>

        {/* PROFESSIONAL INTRODUCTION */}
        <div className="reveal opacity-0-init mb-20">
          <div className="bg-slate-50 border border-slate-100 rounded-3xl p-8 lg:p-12">

            <div className="flex items-center gap-3 mb-6">
              <div className="p-3 bg-[hsl(var(--navy))]/10 rounded-xl">
                <Lightbulb className="w-6 h-6 text-[hsl(var(--navy))]" />
              </div>

              <h3 className="text-2xl lg:text-3xl font-bold text-[hsl(var(--navy))]">
                Engineering Philosophy & Portfolio Overview
              </h3>
            </div>

            <div className="space-y-5 text-gray-600 leading-relaxed text-base lg:text-lg">
              <p>
                I am a Civil Engineering student at the University of
                Toronto, pursuing a Bachelor of Applied Science with a
                minor in Business. My academic interests span structural
                design, infrastructure development, construction
                management, and sustainable engineering. I am interested
                in understanding how engineering principles translate
                into practical solutions that address real-world
                infrastructure challenges.
              </p>

              <p>
                Through academic and project-based experiences, I have
                explored a range of engineering applications, including
                solar-related projects, bridge design, and
                transportation-focused engineering discussions. These
                experiences have strengthened my analytical thinking,
                technical problem-solving, and ability to communicate
                engineering ideas. I have also developed familiarity
                with tools and methods such as Revit, Excel-based
                project planning, GIS, and structural analysis.
              </p>

              <p>
                This portfolio brings together selected academic and
                professional work that demonstrates my development as
                an emerging civil engineer. Each project represents a
                different aspect of my engineering capabilities,
                illustrating how I approach technical challenges,
                evaluate design considerations, and communicate
                engineering decisions. Together, these experiences
                reflect my commitment to developing solutions that
                are technically sound, practical, and responsive to
                the needs of society.
              </p>
            </div>
          </div>
        </div>

        {/* EDUCATION AND BACKGROUND */}
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-start">

          <div>
            <div className="reveal opacity-0-init">
              <span className="text-[hsl(var(--gold))] font-semibold text-sm uppercase tracking-wider">
                Academic Foundation
              </span>

              <h3 className="text-3xl lg:text-4xl font-bold text-[hsl(var(--navy))] mt-3 mb-8">
                Education & Background
              </h3>
            </div>

            {/* EDUCATION CARD */}
            <div
              className="reveal opacity-0-init bg-slate-50 rounded-2xl p-6 border border-slate-100"
              style={{ animationDelay: '100ms' }}
            >
              <div className="flex items-start gap-4">

                <div className="p-3 bg-[hsl(var(--navy))]/10 rounded-xl">
                  <GraduationCap className="w-6 h-6 text-[hsl(var(--navy))]" />
                </div>

                <div>
                  <h4 className="text-xl font-semibold text-gray-900">
                    Bachelor of Applied Science
                  </h4>

                  <p className="text-[hsl(var(--navy))] font-medium">
                    Civil Engineering + PEY Co-op
                  </p>

                  <p className="text-gray-500 mt-1">
                    University of Toronto
                  </p>

                  <p className="text-gray-400 text-sm">
                    September 2024 – August 2029
                  </p>

                  <div className="mt-3 inline-flex items-center gap-2 px-3 py-1 bg-[hsl(var(--gold))]/10 text-[hsl(var(--gold))] rounded-full text-sm font-medium">
                    <Award className="w-4 h-4" />
                    Minor in Business
                  </div>
                </div>
              </div>
            </div>

            {/* COURSEWORK */}
            <div className="reveal opacity-0-init mt-10">
              <h4 className="text-lg font-semibold text-gray-900 mb-4">
                Relevant Coursework & Technical Skills
              </h4>

              <div className="flex flex-wrap gap-2">
                {coursework.map((course) => (
                  <span
                    key={course}
                    className="px-3 py-2 bg-slate-100 text-gray-700 rounded-lg text-sm"
                  >
                    {course}
                  </span>
                ))}
              </div>

              <p className="text-gray-500 text-sm mt-4 leading-relaxed">
                These academic areas provide a foundation for
                understanding structural behaviour, project
                coordination, spatial analysis, and the technical
                considerations involved in infrastructure development.
              </p>
            </div>
          </div>

          {/* PROJECT EXPERIENCE AND STATISTICS */}
          <div
            className="reveal opacity-0-init"
            style={{ animationDelay: '200ms' }}
          >
            <span className="text-[hsl(var(--gold))] font-semibold text-sm uppercase tracking-wider">
              Selected Experience
            </span>

            <h3 className="text-3xl font-bold text-[hsl(var(--navy))] mt-3 mb-8">
              My Engineering Journey
            </h3>

            <div className="grid grid-cols-2 gap-4">
              {stats.map((stat, index) => (
                <div
                  key={stat.label}
                  className="bg-gradient-to-br from-slate-50 to-white p-6 rounded-2xl border border-slate-100 text-center hover:shadow-lg transition-shadow"
                  style={{
                    animationDelay: `${300 + index * 100}ms`,
                  }}
                >
                  <div className="inline-flex items-center justify-center w-12 h-12 bg-[hsl(var(--navy))]/10 rounded-xl mb-4">
                    <stat.icon className="w-6 h-6 text-[hsl(var(--navy))]" />
                  </div>

                  <div className="text-3xl lg:text-4xl font-bold text-[hsl(var(--navy))] mb-2">
                    {stat.value}
                  </div>

                  <div className="text-sm text-gray-500">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>

            {/* ENGINEERING FOCUS */}
            <div className="mt-8 p-7 bg-[hsl(var(--navy))] rounded-2xl text-white">

              <div className="flex items-center gap-3 mb-5">
                <DraftingCompass className="w-6 h-6 text-[hsl(var(--gold))]" />

                <h4 className="text-xl font-semibold">
                  Engineering Focus Areas
                </h4>
              </div>

              <ul className="space-y-4 text-gray-200">
                {focusAreas.map((area) => (
                  <li key={area} className="flex items-center gap-3">
                    <span className="w-2 h-2 flex-shrink-0 bg-[hsl(var(--gold))] rounded-full" />
                    {area}
                  </li>
                ))}
              </ul>

              <div className="border-t border-white/20 mt-6 pt-5">
                <div className="flex items-center gap-3">
                  <Leaf className="w-5 h-5 text-[hsl(var(--gold))]" />

                  <p className="text-sm text-gray-300 leading-relaxed">
                    Committed to exploring sustainable,
                    innovative, and practical approaches
                    to infrastructure development.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default About;

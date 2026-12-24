import { PROFILE } from '../data/resume';
import { useReveal } from '../hooks/useReveal';

const QUICK_FACTS = [
  { label: 'Location', value: PROFILE.location },
  { label: 'University', value: PROFILE.institution },
  { label: 'Degree', value: 'B.Tech, Computer Science & Engineering' },
  { label: 'Target Roles', value: 'Software Developer · Python Developer · Full-Stack' },
];

export function About() {
  const { ref, isVisible } = useReveal();

  return (
    <section
      id="about"
      className="border-t border-black/8 py-20 sm:py-28 dark:border-white/8"
    >
      <div
        ref={ref}
        className={`reveal mx-auto max-w-6xl px-6 lg:px-8 ${isVisible ? 'is-visible' : ''}`}
      >
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-4">
            <p className="font-mono text-xs font-medium text-[#9A6200] dark:text-[#E5A93C]">
              01. About Me
            </p>
            <h2 className="font-display mt-3 text-3xl font-semibold tracking-tight text-balance text-[#111114] sm:text-4xl dark:text-[#F4F4F5]">
              Building thoughtful software across web and AI
            </h2>
          </div>

          <div className="lg:col-span-8">
            <div className="space-y-5 text-[15.5px] leading-[1.72] text-[#3F3F46] sm:text-base dark:text-[#D4D4D8]">
              {PROFILE.summaryParagraphs.map((paragraph, index) => (
                <p key={index} className="max-w-[68ch]">
                  {paragraph}
                </p>
              ))}
            </div>

            <dl className="mt-10 grid gap-6 border-t border-black/10 pt-8 sm:grid-cols-2 dark:border-white/10">
              {QUICK_FACTS.map((fact) => (
                <div key={fact.label}>
                  <dt className="font-mono text-xs text-[#71717A] dark:text-[#A1A1AA]">
                    {fact.label}
                  </dt>
                  <dd className="mt-1.5 text-sm font-medium text-[#111114] dark:text-[#F4F4F5]">
                    {fact.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}

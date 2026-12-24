import { EXPERIENCES, type ExperienceItem } from '../data/resume';
import { useReveal } from '../hooks/useReveal';

function TimelineEntry({ item, index }: { item: ExperienceItem; index: number }) {
  const { ref, isVisible } = useReveal({ threshold: 0.15 });

  return (
    <article
      ref={ref}
      style={{ transitionDelay: `${Math.min(index * 70, 210)}ms` }}
      className={`reveal relative pl-8 sm:pl-10 ${isVisible ? 'is-visible' : ''}`}
    >
      {/* Minimal hollow timeline node on 1px rail */}
      <span
        aria-hidden="true"
        className="absolute top-1.5 -left-[5px] h-2.5 w-2.5 rounded-full border-2 border-[#9A6200] bg-[#F8F8FA] dark:border-[#E5A93C] dark:bg-[#09090B]"
      />

      <div className="rounded-2xl border border-black/8 bg-white p-6 transition-colors duration-200 hover:border-black/20 sm:p-7 dark:border-white/8 dark:bg-[#111115] dark:hover:border-white/20">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
          <div>
            <h3 className="font-display text-lg font-semibold tracking-tight text-[#111114] sm:text-xl dark:text-[#F4F4F5]">
              {item.role}
            </h3>
            <p className="mt-0.5 text-sm font-medium text-[#52525B] dark:text-[#D4D4D8]">
              {item.organization}
            </p>
          </div>
          <p className="font-mono shrink-0 text-xs tabular-nums text-[#71717A] dark:text-[#A1A1AA]">
            {item.dates}
          </p>
        </div>

        <ul className="mt-5 space-y-2.5 text-[14.5px] leading-relaxed text-[#3F3F46] dark:text-[#D4D4D8]">
          {item.highlights.map((bullet) => (
            <li key={bullet} className="flex items-start gap-3">
              <span
                aria-hidden="true"
                className="mt-2.5 h-px w-2.5 shrink-0 bg-[#9A6200] dark:bg-[#E5A93C]"
              />
              <span>{bullet}</span>
            </li>
          ))}
        </ul>

        <p className="mt-5 border-t border-black/8 pt-4 text-xs text-[#71717A] dark:border-white/8 dark:text-[#A1A1AA]">
          {item.technologies.join(' · ')}
        </p>
      </div>
    </article>
  );
}

export function Experience() {
  return (
    <section
      id="experience"
      className="border-t border-black/8 py-20 sm:py-28 dark:border-white/8"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-medium text-[#9A6200] dark:text-[#E5A93C]">
            03. Experience
          </p>
          <h2 className="font-display mt-3 text-3xl font-semibold tracking-tight text-balance text-[#111114] sm:text-4xl dark:text-[#F4F4F5]">
            Internships &amp; industrial training
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#52525B] sm:text-[15px] dark:text-[#A1A1AA]">
            Hands-on roles spanning generative AI, cloud fundamentals, responsive web engineering, full-stack MERN development, and data science.
          </p>
        </div>

        <div className="relative mt-12 ml-2 space-y-8 border-l border-black/12 sm:ml-3 sm:space-y-10 dark:border-white/12">
          {EXPERIENCES.map((experience, idx) => (
            <TimelineEntry key={experience.id} item={experience} index={idx} />
          ))}
        </div>
      </div>
    </section>
  );
}

import { ArrowUpRight } from 'lucide-react';
import { ACHIEVEMENTS, CERTIFICATIONS, EDUCATION, PROFILE } from '../data/resume';
import { useReveal } from '../hooks/useReveal';

export function Education() {
  const { ref, isVisible } = useReveal();

  return (
    <section
      id="education"
      className="border-t border-black/8 py-20 sm:py-28 dark:border-white/8"
    >
      <div
        ref={ref}
        className={`reveal mx-auto max-w-6xl px-6 lg:px-8 ${isVisible ? 'is-visible' : ''}`}
      >
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-medium text-[#9A6200] dark:text-[#E5A93C]">
            05. Education &amp; Certifications
          </p>
          <h2 className="font-display mt-3 text-3xl font-semibold tracking-tight text-balance text-[#111114] sm:text-4xl dark:text-[#F4F4F5]">
            Academic background &amp; credentials
          </h2>
        </div>

        <div className="mt-12 grid gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Education column */}
          <div className="lg:col-span-6">
            <h3 className="font-display text-lg font-semibold text-[#111114] dark:text-[#F4F4F5]">
              Education
            </h3>
            <div className="mt-5 divide-y divide-black/10 border-y border-black/10 dark:divide-white/10 dark:border-white/10">
              {EDUCATION.map((item) => (
                <div key={item.degree} className="py-5">
                  <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
                    <h4 className="font-display text-base font-semibold text-[#111114] dark:text-[#F4F4F5]">
                      {item.degree}
                    </h4>
                    <span className="font-mono shrink-0 text-xs tabular-nums text-[#71717A] dark:text-[#A1A1AA]">
                      {item.dates}
                    </span>
                  </div>
                  <p className="mt-1 text-sm text-[#52525B] dark:text-[#D4D4D8]">
                    {item.institution}
                  </p>
                  <p className="font-mono mt-2 text-xs tabular-nums text-[#9A6200] dark:text-[#E5A93C]">
                    {item.score}
                    {item.details ? (
                      <span className="font-sans text-[#71717A] dark:text-[#A1A1AA]">
                        {' '}
                        · {item.details}
                      </span>
                    ) : null}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Certifications & Activities column */}
          <div className="space-y-10 lg:col-span-6">
            <div>
              <div className="flex flex-wrap items-baseline justify-between gap-3">
                <h3 className="font-display text-lg font-semibold text-[#111114] dark:text-[#F4F4F5]">
                  Certifications
                </h3>
                <a
                  href={PROFILE.credlyUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-medium text-[#9A6200] transition-colors hover:underline dark:text-[#E5A93C]"
                >
                  Credly Badges
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
              <ul className="mt-5 divide-y divide-black/10 border-y border-black/10 dark:divide-white/10 dark:border-white/10">
                {CERTIFICATIONS.map((cert) => (
                  <li key={cert.title} className="py-4">
                    <p className="text-[15px] font-medium text-[#111114] dark:text-[#F4F4F5]">
                      {cert.title}
                    </p>
                    {cert.issuer && (
                      <p className="mt-0.5 text-xs text-[#71717A] dark:text-[#A1A1AA]">
                        {cert.issuer}
                      </p>
                    )}
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-display text-lg font-semibold text-[#111114] dark:text-[#F4F4F5]">
                Achievements &amp; Activities
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-[#3F3F46] dark:text-[#D4D4D8]">
                {ACHIEVEMENTS.map((entry) => (
                  <li key={entry} className="flex items-start gap-3">
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#9A6200] dark:bg-[#E5A93C]"
                    />
                    <span>{entry}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

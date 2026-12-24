import { ArrowDownRight, ArrowRight, Award, Github, Linkedin, Mail } from 'lucide-react';
import { HERO_METRICS, PROFILE } from '../data/resume';
import { AmbientCanvas } from './AmbientCanvas';

interface HeroProps {
  isDark: boolean;
}

const FOCUS_PILLARS = [
  {
    index: '01',
    title: 'Full-Stack Web Engineering',
    detail: 'React · Node.js · Express · Flask · FastAPI',
  },
  {
    index: '02',
    title: 'Applied AI & RAG Systems',
    detail: 'Gemini API · Groq · ChromaDB · Prompt Engineering',
  },
  {
    index: '03',
    title: 'Python, Data & Vision',
    detail: 'TensorFlow · Keras · OpenCV · Exploratory Analysis',
  },
];

export function Hero({ isDark }: HeroProps) {
  return (
    <section
      id="top"
      className="bg-editorial-grid relative overflow-hidden pt-28 pb-16 sm:pt-36 sm:pb-24"
    >
      {/* Subtle drifting gradient glow (purely ambient background layer) */}
      <div
        aria-hidden="true"
        className="ambient-blob pointer-events-none absolute -top-24 right-[-10%] h-[420px] w-[420px] rounded-full bg-[#E5A93C]/12 blur-[110px] dark:bg-[#E5A93C]/10"
      />
      <div
        aria-hidden="true"
        className="ambient-blob-delayed pointer-events-none absolute bottom-0 left-[-8%] h-[360px] w-[360px] rounded-full bg-[#52525B]/10 blur-[100px] dark:bg-[#3F3F46]/18"
      />

      {/* Interactive constellation canvas */}
      <AmbientCanvas isDark={isDark} />

      <div className="relative z-10 mx-auto max-w-6xl px-6 lg:px-8">
        <div className="grid items-stretch gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left column: primary headline & CTA */}
          <div className="flex flex-col justify-center lg:col-span-7">
            <p className="font-mono text-xs font-medium tracking-wide text-[#9A6200] dark:text-[#E5A93C]">
              {PROFILE.tagline}
            </p>

            <h1 className="font-display mt-4 text-[clamp(2.65rem,5.8vw,4.5rem)] leading-[1.03] font-semibold tracking-tight text-balance text-[#111114] dark:text-[#F4F4F5]">
              {PROFILE.name}
            </h1>

            <p className="font-display mt-3 max-w-2xl text-[clamp(1.25rem,2.3vw,1.65rem)] leading-snug font-medium text-[#3F3F46] dark:text-[#D4D4D8]">
              {PROFILE.role}
            </p>

            <p className="mt-5 max-w-[60ch] text-base leading-relaxed text-[#52525B] sm:text-[17px] dark:text-[#A1A1AA]">
              {PROFILE.oneLiner}
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <a
                href="#projects"
                className="group inline-flex min-h-[46px] items-center gap-2 rounded-lg bg-[#111114] px-6 py-3 text-sm font-semibold whitespace-nowrap text-[#F8F8FA] transition-all duration-150 hover:bg-[#27272A] active:scale-[0.98] dark:bg-[#E5A93C] dark:text-[#09090B] dark:hover:bg-[#F0B851]"
              >
                View My Work
                <ArrowRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5" />
              </a>

              <a
                href="#contact"
                className="inline-flex min-h-[46px] items-center gap-2 rounded-lg border border-black/15 bg-white/70 px-6 py-3 text-sm font-medium whitespace-nowrap text-[#111114] backdrop-blur-sm transition-colors hover:border-black/35 hover:bg-white dark:border-white/15 dark:bg-[#131317]/80 dark:text-[#F4F4F5] dark:hover:border-white/35 dark:hover:bg-[#18181D]"
              >
                Contact Me
                <ArrowDownRight className="h-4 w-4 opacity-70" />
              </a>
            </div>

            {/* Quiet direct links row */}
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-[#52525B] dark:text-[#A1A1AA]">
              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex items-center gap-2 transition-colors hover:text-[#111114] dark:hover:text-[#F4F4F5]"
              >
                <Mail className="h-4 w-4" />
                <span>{PROFILE.email}</span>
              </a>
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 transition-colors hover:text-[#111114] dark:hover:text-[#F4F4F5]"
              >
                <Github className="h-4 w-4" />
                <span>{PROFILE.githubLabel}</span>
              </a>
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 transition-colors hover:text-[#111114] dark:hover:text-[#F4F4F5]"
              >
                <Linkedin className="h-4 w-4" />
                <span>LinkedIn</span>
              </a>
              <a
                href={PROFILE.credlyUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 transition-colors hover:text-[#111114] dark:hover:text-[#F4F4F5]"
              >
                <Award className="h-4 w-4" />
                <span>Credly</span>
              </a>
            </div>
          </div>

          {/* Right column: editorial focus summary panel */}
          <div className="flex lg:col-span-5">
            <div className="flex w-full flex-col justify-between rounded-2xl border border-black/10 bg-white/85 p-7 backdrop-blur-md sm:p-8 dark:border-white/10 dark:bg-[#111115]/88">
              <div>
                <p className="font-mono text-xs text-[#52525B] dark:text-[#A1A1AA]">
                  Core Engineering Focus
                </p>
                <p className="font-display mt-2 text-xl font-semibold tracking-tight text-[#111114] dark:text-[#F4F4F5]">
                  From web interfaces to applied AI systems
                </p>
              </div>

              <div className="mt-8 divide-y divide-black/8 dark:divide-white/8">
                {FOCUS_PILLARS.map((pillar) => (
                  <div key={pillar.index} className="py-4 first:pt-0 last:pb-0">
                    <div className="flex items-baseline gap-3">
                      <span className="font-mono text-xs tabular-nums text-[#9A6200] dark:text-[#E5A93C]">
                        {pillar.index}
                      </span>
                      <h2 className="font-display text-base font-semibold text-[#111114] dark:text-[#F4F4F5]">
                        {pillar.title}
                      </h2>
                    </div>
                    <p className="mt-1 pl-7 text-xs leading-relaxed text-[#52525B] dark:text-[#A1A1AA]">
                      {pillar.detail}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-8 border-t border-black/8 pt-4 text-xs text-[#52525B] dark:border-white/8 dark:text-[#A1A1AA]">
                B.Tech Computer Science &amp; Engineering · ASIET (KTU)
              </div>
            </div>
          </div>
        </div>

        {/* Full-width 4-column resume snapshot strip */}
        <div className="mt-14 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-black/10 bg-black/10 sm:mt-16 md:grid-cols-4 dark:border-white/10 dark:bg-white/10">
          {HERO_METRICS.map((metric) => (
            <div
              key={metric.label}
              className="bg-white/95 px-5 py-5 sm:px-6 sm:py-6 dark:bg-[#0D0D10]"
            >
              <p className="font-display text-2xl font-semibold tracking-tight tabular-nums text-[#111114] sm:text-3xl dark:text-[#F4F4F5]">
                {metric.value}
              </p>
              <p className="mt-1 text-xs font-medium text-[#52525B] sm:text-[13px] dark:text-[#A1A1AA]">
                {metric.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

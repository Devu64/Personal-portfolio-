import { useMemo, useState } from 'react';
import { SKILLS, type SkillCategory, type SkillItem } from '../data/resume';
import { useReveal } from '../hooks/useReveal';

const CATEGORIES: SkillCategory[] = [
  'All',
  'Languages',
  'Frameworks & Web',
  'Databases',
  'AI & Data',
  'Tools & Platforms',
];

const MAX_MENTIONS = 4;

export function Skills() {
  const [selectedCategory, setSelectedCategory] = useState<SkillCategory>('All');
  const [selectedSkill, setSelectedSkill] = useState<SkillItem | null>(SKILLS[0]);
  const { ref, isVisible } = useReveal();

  const filteredSkills = useMemo(() => {
    if (selectedCategory === 'All') return SKILLS;
    return SKILLS.filter((skill) => skill.category === selectedCategory);
  }, [selectedCategory]);

  const handleCategoryChange = (cat: SkillCategory) => {
    setSelectedCategory(cat);
    const nextList = cat === 'All' ? SKILLS : SKILLS.filter((s) => s.category === cat);
    if (nextList.length > 0 && (!selectedSkill || !nextList.some((s) => s.name === selectedSkill.name))) {
      setSelectedSkill(nextList[0]);
    }
  };

  return (
    <section
      id="skills"
      className="border-t border-black/8 py-20 sm:py-28 dark:border-white/8"
    >
      <div
        ref={ref}
        className={`reveal mx-auto max-w-6xl px-6 lg:px-8 ${isVisible ? 'is-visible' : ''}`}
      >
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="font-mono text-xs font-medium text-[#9A6200] dark:text-[#E5A93C]">
              02. Technical Skills
            </p>
            <h2 className="font-display mt-3 text-3xl font-semibold tracking-tight text-balance text-[#111114] sm:text-4xl dark:text-[#F4F4F5]">
              Tools &amp; technologies from my resume
            </h2>
            <p className="mt-3 max-w-[60ch] text-sm leading-relaxed text-[#52525B] sm:text-[15px] dark:text-[#A1A1AA]">
              Filter by category or select any skill to see the exact internships, training programs, or projects where I applied it. Bars show relative frequency across resume entries.
            </p>
          </div>
        </div>

        {/* Interactive category filter controls */}
        <div
          role="tablist"
          aria-label="Filter skills by category"
          className="mt-8 flex flex-wrap items-center gap-1.5 rounded-xl border border-black/8 bg-black/[0.03] p-1.5 sm:inline-flex dark:border-white/8 dark:bg-white/[0.03]"
        >
          {CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => handleCategoryChange(category)}
                className={`min-h-[38px] shrink-0 cursor-pointer rounded-lg px-3.5 py-2 text-xs font-medium whitespace-nowrap transition-all duration-150 ${
                  active
                    ? 'bg-[#111114] text-[#F8F8FA] shadow-sm dark:bg-[#E5A93C] dark:text-[#09090B]'
                    : 'text-[#52525B] hover:bg-black/5 hover:text-[#111114] dark:text-[#A1A1AA] dark:hover:bg-white/6 dark:hover:text-[#F4F4F5]'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Split matrix + selected skill evidence panel */}
        <div className="mt-10 grid gap-8 lg:grid-cols-12 lg:items-start">
          <div className="grid gap-3 sm:grid-cols-2 lg:col-span-8">
            {filteredSkills.map((skill) => {
              const isSelected = selectedSkill?.name === skill.name;
              const ratio = Math.min(1, Math.max(0.2, skill.mentionCount / MAX_MENTIONS));

              return (
                <button
                  key={skill.name}
                  type="button"
                  onClick={() => setSelectedSkill(skill)}
                  onMouseEnter={() => setSelectedSkill(skill)}
                  className={`group flex w-full cursor-pointer flex-col rounded-xl border p-4 text-left transition-all duration-150 ${
                    isSelected
                      ? 'border-[#9A6200]/50 bg-white shadow-sm dark:border-[#E5A93C]/50 dark:bg-[#151519]'
                      : 'border-black/8 bg-white/60 hover:border-black/20 hover:bg-white dark:border-white/8 dark:bg-[#0F0F13] dark:hover:border-white/20 dark:hover:bg-[#141418]'
                  }`}
                >
                  <div className="flex items-baseline justify-between gap-3">
                    <span className="font-display text-[15px] font-semibold text-[#111114] dark:text-[#F4F4F5]">
                      {skill.name}
                    </span>
                    <span className="font-mono shrink-0 text-[11px] tabular-nums text-[#71717A] dark:text-[#A1A1AA]">
                      {skill.mentionCount} {skill.mentionCount === 1 ? 'ref' : 'refs'}
                    </span>
                  </div>

                  <p className="mt-0.5 text-xs text-[#71717A] dark:text-[#A1A1AA]">
                    {skill.category}
                  </p>

                  {/* Animated compositor-only usage bar */}
                  <div className="mt-3.5 h-1.5 w-full overflow-hidden rounded-full bg-black/8 dark:bg-white/8">
                    <div
                      className={`bar-animate h-full rounded-full ${
                        isSelected
                          ? 'bg-[#9A6200] dark:bg-[#E5A93C]'
                          : 'bg-[#52525B]/55 group-hover:bg-[#9A6200]/80 dark:bg-[#A1A1AA]/45 dark:group-hover:bg-[#E5A93C]/80'
                      }`}
                      style={{
                        transform: `scaleX(${isVisible ? ratio : 0})`,
                      }}
                    />
                  </div>
                </button>
              );
            })}
          </div>

          {/* Evidence inspector panel */}
          <aside className="rounded-2xl border border-black/10 bg-white p-6 lg:sticky lg:top-24 lg:col-span-4 dark:border-white/10 dark:bg-[#111115]">
            <p className="font-mono text-xs text-[#9A6200] dark:text-[#E5A93C]">
              Where It Appears
            </p>
            {selectedSkill ? (
              <>
                <h3 className="font-display mt-2 text-2xl font-semibold tracking-tight text-[#111114] dark:text-[#F4F4F5]">
                  {selectedSkill.name}
                </h3>
                <p className="mt-1 text-xs text-[#71717A] dark:text-[#A1A1AA]">
                  {selectedSkill.category} · {selectedSkill.mentionCount}{' '}
                  {selectedSkill.mentionCount === 1 ? 'resume reference' : 'resume references'}
                </p>

                <ul className="mt-6 space-y-3 border-t border-black/8 pt-5 text-sm text-[#3F3F46] dark:border-white/8 dark:text-[#D4D4D8]">
                  {selectedSkill.evidence.map((entry) => (
                    <li key={entry} className="flex items-start gap-2.5 leading-snug">
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#9A6200] dark:bg-[#E5A93C]"
                      />
                      <span>{entry}</span>
                    </li>
                  ))}
                </ul>
              </>
            ) : (
              <p className="mt-3 text-sm text-[#71717A] dark:text-[#A1A1AA]">
                Select any skill to inspect where it appears across internships and projects.
              </p>
            )}
          </aside>
        </div>
      </div>
    </section>
  );
}

import { ArrowUpRight, ExternalLink, Github, X } from 'lucide-react';
import { useEffect, useMemo, useState, type MouseEvent } from 'react';
import { PROJECTS, type ProjectCategory, type ProjectItem } from '../data/resume';
import { useReveal } from '../hooks/useReveal';

const CATEGORIES: ProjectCategory[] = [
  'All',
  'AI & ML',
  'Full-Stack',
  'Automation & Accessibility',
];

function ProjectCard({
  project,
  index,
  onSelect,
}: {
  project: ProjectItem;
  index: number;
  onSelect: (project: ProjectItem) => void;
}) {
  const { ref, isVisible } = useReveal({ threshold: 0.1 });

  const handleMouseMove = (event: MouseEvent<HTMLElement>) => {
    const card = event.currentTarget;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const rect = card.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    const rotateX = ((y / rect.height) - 0.5) * -4;
    const rotateY = ((x / rect.width) - 0.5) * 4;

    card.style.setProperty('--mouse-x', `${x}px`);
    card.style.setProperty('--mouse-y', `${y}px`);
    card.style.transform = `perspective(900px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translateY(-3px)`;
  };

  const handleMouseLeave = (event: MouseEvent<HTMLElement>) => {
    const card = event.currentTarget;
    card.style.transform = 'perspective(900px) rotateX(0deg) rotateY(0deg) translateY(0)';
  };

  return (
    <article
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ transitionDelay: `${Math.min(index * 60, 240)}ms` }}
      className={`reveal tilt-card group flex h-full flex-col justify-between rounded-2xl border border-black/10 bg-white p-6 shadow-xs hover:border-[#9A6200]/45 hover:shadow-md sm:p-7 dark:border-white/10 dark:bg-[#111115] dark:hover:border-[#E5A93C]/45 dark:hover:shadow-black/40 ${
        isVisible ? 'is-visible' : ''
      }`}
    >
      <div>
        <div className="flex items-baseline justify-between gap-4 text-xs text-[#71717A] dark:text-[#A1A1AA]">
          <span>{project.category}</span>
          <span className="font-mono shrink-0 tabular-nums">{project.dates}</span>
        </div>

        <h3 className="font-display mt-3 text-xl leading-snug font-semibold tracking-tight text-balance text-[#111114] dark:text-[#F4F4F5]">
          <button
            type="button"
            onClick={() => onSelect(project)}
            className="cursor-pointer text-left transition-colors hover:text-[#9A6200] dark:hover:text-[#E5A93C]"
          >
            {project.title}
          </button>
        </h3>

        <p className="mt-1 text-xs text-[#71717A] dark:text-[#A1A1AA]">{project.guide}</p>

        <p className="mt-4 text-sm leading-relaxed text-[#3F3F46] dark:text-[#D4D4D8]">
          {project.shortDescription}
        </p>
      </div>

      <div className="mt-6 pt-5 border-t border-black/8 dark:border-white/8">
        <p className="text-xs leading-relaxed text-[#52525B] dark:text-[#A1A1AA]">
          {project.techStack.join(' · ')}
        </p>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => onSelect(project)}
            className="inline-flex min-h-[38px] cursor-pointer items-center gap-1.5 text-sm font-semibold text-[#111114] transition-colors hover:text-[#9A6200] dark:text-[#F4F4F5] dark:hover:text-[#E5A93C]"
          >
            Project Details
            <ArrowUpRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </button>

          <div className="flex items-center gap-4 text-xs font-medium text-[#52525B] dark:text-[#A1A1AA]">
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-[36px] items-center gap-1.5 transition-colors hover:text-[#111114] dark:hover:text-[#F4F4F5]"
            >
              <Github className="h-3.5 w-3.5" />
              GitHub
            </a>
            <button
              type="button"
              onClick={() => onSelect(project)}
              className="inline-flex min-h-[36px] cursor-pointer items-center gap-1.5 transition-colors hover:text-[#111114] dark:hover:text-[#F4F4F5]"
            >
              <ExternalLink className="h-3.5 w-3.5" />
              Demo Info
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}

function ProjectModal({
  project,
  onClose,
}: {
  project: ProjectItem | null;
  onClose: () => void;
}) {
  useEffect(() => {
    if (!project) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      className="fixed inset-0 z-[80] flex items-center justify-center bg-black/65 p-4 backdrop-blur-sm sm:p-6"
      onClick={onClose}
    >
      <div
        className="relative max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-black/12 bg-[#F8F8FA] p-6 shadow-2xl sm:p-8 dark:border-white/12 dark:bg-[#111115]"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close project details"
          className="absolute top-5 right-5 flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg border border-black/10 text-[#52525B] transition-colors hover:bg-black/5 hover:text-[#111114] dark:border-white/12 dark:text-[#A1A1AA] dark:hover:bg-white/6 dark:hover:text-[#F4F4F5]"
        >
          <X className="h-4 w-4" />
        </button>

        <p className="font-mono text-xs text-[#9A6200] dark:text-[#E5A93C]">
          {project.category} · {project.dates}
        </p>

        <h3
          id="project-modal-title"
          className="font-display mt-3 pr-10 text-2xl leading-tight font-semibold tracking-tight text-balance text-[#111114] sm:text-3xl dark:text-[#F4F4F5]"
        >
          {project.title}
        </h3>

        <p className="mt-1.5 text-sm text-[#52525B] dark:text-[#A1A1AA]">{project.guide}</p>

        <div className="mt-6 space-y-3 border-t border-black/8 pt-6 text-[15px] leading-relaxed text-[#3F3F46] dark:border-white/8 dark:text-[#D4D4D8]">
          {project.fullDescription.map((line) => (
            <p key={line}>{line}</p>
          ))}
        </div>

        <div className="mt-6 border-t border-black/8 pt-5 dark:border-white/8">
          <p className="font-mono text-xs text-[#71717A] dark:text-[#A1A1AA]">
            Technologies &amp; Capabilities
          </p>
          <p className="mt-2 text-sm font-medium text-[#111114] dark:text-[#F4F4F5]">
            {project.techStack.join(' · ')}
          </p>
        </div>

        <div className="mt-6 rounded-xl border border-black/8 bg-black/[0.03] px-4 py-3 text-xs leading-relaxed text-[#52525B] dark:border-white/8 dark:bg-white/[0.03] dark:text-[#A1A1AA]">
          {project.demoUrl ? (
            <span>Live demo link is available below.</span>
          ) : (
            <span>
              Live demo URL is a placeholder until deployment. You can browse Devika’s repositories on GitHub to view available source code.
            </span>
          )}
          {project.dateNote && <span className="mt-1 block">{project.dateNote}</span>}
        </div>

        <div className="mt-7 flex flex-wrap items-center gap-3">
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#111114] px-5 py-2.5 text-sm font-semibold text-[#F8F8FA] transition-colors hover:bg-[#27272A] dark:bg-[#E5A93C] dark:text-[#09090B] dark:hover:bg-[#F0B851]"
          >
            <Github className="h-4 w-4" />
            View GitHub Profile
          </a>

          {project.demoUrl && (
            <a
              href={project.demoUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-black/15 px-5 py-2.5 text-sm font-medium text-[#111114] transition-colors hover:border-black/35 dark:border-white/15 dark:text-[#F4F4F5] dark:hover:border-white/35"
            >
              <ExternalLink className="h-4 w-4" />
              Open Live Demo
            </a>
          )}

          <button
            type="button"
            onClick={onClose}
            className="inline-flex min-h-[44px] cursor-pointer items-center rounded-lg border border-black/12 px-5 py-2.5 text-sm font-medium text-[#52525B] transition-colors hover:text-[#111114] dark:border-white/12 dark:text-[#A1A1AA] dark:hover:text-[#F4F4F5]"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}

export function Projects() {
  const [selectedCategory, setSelectedCategory] = useState<ProjectCategory>('All');
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);

  const filteredProjects = useMemo(() => {
    if (selectedCategory === 'All') return PROJECTS;
    return PROJECTS.filter((project) => project.category === selectedCategory);
  }, [selectedCategory]);

  return (
    <section
      id="projects"
      className="border-t border-black/8 py-20 sm:py-28 dark:border-white/8"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="font-mono text-xs font-medium text-[#9A6200] dark:text-[#E5A93C]">
              04. Projects
            </p>
            <h2 className="font-display mt-3 text-3xl font-semibold tracking-tight text-balance text-[#111114] sm:text-4xl dark:text-[#F4F4F5]">
              Selected academic &amp; self-guided builds
            </h2>
            <p className="mt-3 max-w-[60ch] text-sm leading-relaxed text-[#52525B] sm:text-[15px] dark:text-[#A1A1AA]">
              Six projects spanning multilingual communication, RAG legal assistance, AI mock interviews, computer vision, workflow automation, and web management systems.
            </p>
          </div>
        </div>

        <div
          role="tablist"
          aria-label="Filter projects by domain"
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
                onClick={() => setSelectedCategory(category)}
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

        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredProjects.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={index}
              onSelect={setActiveProject}
            />
          ))}
        </div>
      </div>

      <ProjectModal project={activeProject} onClose={() => setActiveProject(null)} />
    </section>
  );
}

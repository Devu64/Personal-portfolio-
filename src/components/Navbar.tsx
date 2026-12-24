import { Menu, Moon, Sun, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { PROFILE } from '../data/resume';

interface NavbarProps {
  isDark: boolean;
  onToggleTheme: () => void;
}

const NAV_LINKS = [
  { href: '#about', label: 'About' },
  { href: '#skills', label: 'Skills' },
  { href: '#experience', label: 'Experience' },
  { href: '#projects', label: 'Projects' },
  { href: '#education', label: 'Education' },
];

export function Navbar({ isDark, onToggleTheme }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState('');

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 18);

      const sections = NAV_LINKS.map((link) =>
        document.getElementById(link.href.slice(1)),
      ).filter((el): el is HTMLElement => Boolean(el));

      const scrollPos = window.scrollY + 140;
      let current = '';
      for (const section of sections) {
        if (section.offsetTop <= scrollPos) {
          current = `#${section.id}`;
        }
      }
      setActiveId(current);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <header
      className={`fixed top-0 right-0 left-0 z-50 transition-colors duration-200 ${
        scrolled
          ? 'border-b border-black/10 bg-[#F8F8FA]/88 backdrop-blur-md dark:border-white/10 dark:bg-[#09090B]/88'
          : 'border-b border-transparent bg-transparent'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-6 lg:px-8">
        {/* Zone 1: Single-line brand wordmark */}
        <a
          href="#top"
          onClick={() => setMenuOpen(false)}
          className="font-display shrink-0 text-lg font-semibold tracking-tight whitespace-nowrap text-[#111114] transition-colors hover:text-[#9A6200] dark:text-[#F4F4F5] dark:hover:text-[#E5A93C]"
        >
          {PROFILE.name}
        </a>

        {/* Zone 2: Clean single-line text nav links */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-7 md:flex"
        >
          {NAV_LINKS.map((link) => {
            const isActive = activeId === link.href;
            return (
              <a
                key={link.href}
                href={link.href}
                className={`group relative shrink-0 py-1 text-sm font-medium whitespace-nowrap transition-colors ${
                  isActive
                    ? 'text-[#111114] dark:text-[#F4F4F5]'
                    : 'text-[#52525B] hover:text-[#111114] dark:text-[#A1A1AA] dark:hover:text-[#F4F4F5]'
                }`}
              >
                {link.label}
                <span
                  aria-hidden="true"
                  className={`absolute right-0 -bottom-0.5 left-0 h-px origin-left bg-[#9A6200] transition-transform duration-200 dark:bg-[#E5A93C] ${
                    isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Theme switch + primary contact action (and mobile menu toggle) */}
        <div className="flex shrink-0 items-center gap-2.5">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
            title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-black/10 text-[#3F3F46] transition-colors hover:border-black/25 hover:text-[#111114] dark:border-white/12 dark:text-[#D4D4D8] dark:hover:border-white/30 dark:hover:text-[#F4F4F5]"
          >
            {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>

          <a
            href="#contact"
            className="hidden shrink-0 items-center rounded-lg bg-[#111114] px-4 py-2 text-sm font-medium whitespace-nowrap text-[#F8F8FA] transition-transform duration-150 hover:bg-[#27272A] active:scale-[0.98] sm:inline-flex dark:bg-[#E5A93C] dark:text-[#09090B] dark:hover:bg-[#F0B851]"
          >
            Contact Me
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-black/10 text-[#111114] transition-colors hover:bg-black/5 md:hidden dark:border-white/12 dark:text-[#F4F4F5] dark:hover:bg-white/5"
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Collapsible mobile navigation panel */}
      <div
        className={`overflow-hidden border-b border-black/10 bg-[#F8F8FA]/95 backdrop-blur-lg transition-all duration-200 md:hidden dark:border-white/10 dark:bg-[#09090B]/95 ${
          menuOpen ? 'max-h-96 opacity-100' : 'max-h-0 border-transparent opacity-0'
        }`}
      >
        <nav
          aria-label="Mobile navigation"
          className="mx-auto flex max-w-6xl flex-col gap-1 px-6 py-4"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="flex min-h-[44px] items-center rounded-md px-3 text-base font-medium text-[#27272A] transition-colors hover:bg-black/5 hover:text-[#111114] dark:text-[#D4D4D8] dark:hover:bg-white/5 dark:hover:text-[#F4F4F5]"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#contact"
            onClick={() => setMenuOpen(false)}
            className="mt-2 flex min-h-[44px] items-center justify-center rounded-lg bg-[#111114] px-4 py-2.5 text-sm font-semibold text-[#F8F8FA] transition-colors hover:bg-[#27272A] dark:bg-[#E5A93C] dark:text-[#09090B] dark:hover:bg-[#F0B851]"
          >
            Contact Me
          </a>
        </nav>
      </div>
    </header>
  );
}

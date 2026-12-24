import { ArrowUp } from 'lucide-react';
import { PROFILE } from '../data/resume';

export function Footer() {
  return (
    <footer className="border-t border-black/8 py-10 dark:border-white/8">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-6 sm:flex-row sm:items-center lg:px-8">
        <p className="text-sm text-[#52525B] dark:text-[#A1A1AA]">
          © {new Date().getFullYear()} {PROFILE.name}. Built in Kerala, India.
        </p>

        <a
          href="#top"
          className="inline-flex min-h-[40px] items-center gap-1.5 text-sm font-medium text-[#52525B] transition-colors hover:text-[#111114] dark:text-[#A1A1AA] dark:hover:text-[#F4F4F5]"
        >
          Back to top
          <ArrowUp className="h-4 w-4" />
        </a>
      </div>
    </footer>
  );
}

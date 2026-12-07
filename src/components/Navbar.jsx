import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, Moon, Sun } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { LINE_EASE, MorphButton, RevealLine } from './MotionPrimitives';

const NAV_LINKS = [
  { label: 'Projects', href: '#projects' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Activity', href: '#github' },
  { label: 'Experience', href: '#experience' },
  { label: 'Contact', href: '#contact' }
];

export default function Navbar({ theme, onToggleTheme }) {
  const isDark = theme === 'dark';
  const reduced = useReducedMotion();

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--border)] bg-[var(--bg)]/85 backdrop-blur-md">
      <div className="mx-auto flex h-15 w-full max-w-[1800px] items-center justify-between px-5 sm:px-8 lg:px-12">
        <a
          href="#top"
          className="text-sm font-semibold tracking-tight text-[var(--ink)] transition-opacity duration-200 hover:opacity-75"
        >
          <RevealLine delay={0.02} duration={0.6}>
            {PROFILE.name}
          </RevealLine>
        </a>

        <nav aria-label="Primary" className="hidden items-center gap-7 md:flex">
          {NAV_LINKS.map((item, idx) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-[var(--ink-muted)] transition-colors duration-200 hover:text-[var(--ink)]"
            >
              <RevealLine delay={0.06 + idx * 0.045} duration={0.56}>
                {item.label}
              </RevealLine>
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2.5">
          <MorphButton
            href={PROFILE.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            variant="elevated"
            size="sm"
            textFrom="below"
            delay={0.28}
          >
            <span>Resume</span>
            <ArrowUpRight
              size={13}
              strokeWidth={2}
              className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </MorphButton>

          <motion.button
            type="button"
            onClick={onToggleTheme}
            aria-label="Toggle theme"
            initial={reduced ? false : { opacity: 0, y: '40%' }}
            animate={{ opacity: 1, y: '0%' }}
            transition={{ duration: 0.45, delay: reduced ? 0 : 0.4, ease: LINE_EASE }}
            whileTap={{ scale: 0.97 }}
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-transparent text-[var(--ink-muted)] transition-colors duration-200 hover:border-[var(--border)] hover:bg-[var(--surface)] hover:text-[var(--ink)]"
          >
            {isDark ? <Sun size={16} strokeWidth={1.75} /> : <Moon size={16} strokeWidth={1.75} />}
          </motion.button>
        </div>
      </div>
    </header>
  );
}

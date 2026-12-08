import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, Moon, Sun } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { LINE_EASE, RevealLine } from './MotionPrimitives';

const NAV_LINKS = [
  { label: 'Projects', href: '#projects' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Activity', href: '#github-activity' },
  { label: 'Experience', href: '#experience' },
  { label: 'Credentials', href: '#certifications' },
  { label: 'Contact', href: '#contact' }
];

export default function Navbar({ theme, onToggleTheme }) {
  const isDark = theme === 'dark';
  const reduced = useReducedMotion();
  const [firstName, ...lastParts] = PROFILE.name.split(' ');
  const lastName = lastParts.join(' ');

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--border)] bg-[var(--bg)]/60 backdrop-blur-lg">
      <div className="mx-auto flex h-15 w-full max-w-[1520px] items-center justify-between px-6 sm:px-12 lg:px-20 xl:px-24">
        <a
          href="#overview"
          className="text-base font-bold tracking-tight transition-opacity duration-300 ease-out hover:opacity-80 sm:text-lg"
        >
          <RevealLine delay={0.02} duration={0.6}>
            <span>
              <span className="text-[var(--ink)]">{firstName}</span>{' '}
              {lastName && <span className="text-[#9CA3AF]">{lastName}</span>}
            </span>
          </RevealLine>
        </a>

        <nav aria-label="Primary" className="hidden items-center gap-6 md:flex lg:gap-7">
          {NAV_LINKS.map((item, idx) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-[var(--ink-muted)] transition-colors duration-300 ease-out hover:text-[#9CA3AF]"
            >
              <RevealLine delay={0.06 + idx * 0.04} duration={0.56}>
                {item.label}
              </RevealLine>
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3.5">
          <a
            href={PROFILE.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center text-xs font-semibold text-[var(--ink)] transition-colors duration-300 ease-out hover:text-[#9CA3AF]"
          >
            <RevealLine delay={0.28} duration={0.55}>
              <span className="inline-flex items-center gap-1">
                <span>Resume</span>
                <ArrowUpRight
                  size={13}
                  strokeWidth={2}
                  className="transition-transform duration-300 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </span>
            </RevealLine>
          </a>

          <motion.button
            type="button"
            onClick={onToggleTheme}
            aria-label="Toggle theme"
            initial={reduced ? false : { opacity: 0, y: '40%' }}
            animate={{ opacity: 1, y: '0%' }}
            transition={{ duration: 0.45, delay: reduced ? 0 : 0.4, ease: LINE_EASE }}
            whileTap={{ scale: 0.94 }}
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border-0 bg-transparent text-[var(--ink-muted)] transition-colors duration-300 ease-out hover:text-[#9CA3AF] focus:outline-none"
          >
            {isDark ? <Sun size={16} strokeWidth={1.75} /> : <Moon size={16} strokeWidth={1.75} />}
          </motion.button>
        </div>
      </div>
    </header>
  );
}

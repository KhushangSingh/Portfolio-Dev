import { useRef, useState } from 'react';
import { AnimatePresence, motion, useInView, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, Check, Copy } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { LINE_EASE, RevealLine } from './MotionPrimitives';

const LINKS = [
  { label: 'GitHub', href: PROFILE.githubUrl },
  { label: 'LinkedIn', href: PROFILE.linkedinUrl },
  { label: 'LeetCode', href: PROFILE.leetcodeUrl },
  { label: 'Resume PDF', href: PROFILE.resumeUrl }
];

export default function FooterContact() {
  const [copied, setCopied] = useState(false);
  const reduced = useReducedMotion();
  const cardRef = useRef(null);
  const bottomRef = useRef(null);
  const cardInView = useInView(cardRef, { once: true, amount: 0.12 });
  const bottomInView = useInView(bottomRef, { once: true, amount: 0.15 });

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  return (
    <footer id="contact" className="border-t border-[var(--border)] bg-[var(--bg)]">
      <div className="mx-auto w-full max-w-[1800px] px-5 pt-20 pb-10 sm:px-8 lg:px-12">
        <div
          ref={cardRef}
          className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-6 sm:p-10 lg:p-12"
        >
          <h2 className="text-5xl leading-[1.06] font-extrabold tracking-[-0.035em] text-[var(--ink)] sm:text-7xl lg:text-[5.25rem] xl:text-[6.25rem]">
            <span className="block overflow-hidden">
              <motion.span
                initial={reduced ? false : { y: '115%' }}
                animate={cardInView || reduced ? { y: '0%' } : { y: '115%' }}
                transition={{ duration: 0.65, ease: LINE_EASE }}
                className="block py-[0.12em]"
              >
                Get in Contact
              </motion.span>
            </span>
          </h2>

          <div className="mt-8 grid grid-cols-1 gap-6 border-t border-[var(--border)] pt-7 lg:grid-cols-12 lg:items-center">
            <p className="max-w-lg text-sm leading-relaxed text-[var(--ink-muted)] sm:text-base lg:col-span-6">
              <RevealLine inView delay={0.14} duration={0.65}>
                Open to Software Developer and versatile engineering roles across software, cloud
                and product teams.
              </RevealLine>
            </p>

            <div className="space-y-4 lg:col-span-6 lg:text-right">
              <div className="overflow-hidden">
                <motion.div
                  initial={reduced ? false : { y: '115%' }}
                  animate={cardInView || reduced ? { y: '0%' } : { y: '115%' }}
                  transition={{ duration: 0.58, delay: 0.2, ease: LINE_EASE }}
                  className="py-1"
                >
                  <motion.button
                    type="button"
                    onClick={handleCopyEmail}
                    whileTap={{ scale: 0.97 }}
                    className="group inline-flex flex-wrap items-center gap-2.5 text-left font-mono text-sm font-semibold text-[var(--ink)] transition-colors duration-200 hover:text-[var(--accent)] sm:text-base"
                  >
                    <span className="break-all">{PROFILE.email}</span>

                    <AnimatePresence mode="wait" initial={false}>
                      {copied ? (
                        <motion.span
                          key="copied-badge"
                          initial={{ scale: 0.72, opacity: 0 }}
                          animate={{ scale: 1, opacity: 1 }}
                          exit={{ scale: 0.72, opacity: 0 }}
                          transition={{ type: 'spring', stiffness: 420, damping: 24 }}
                          className="inline-flex shrink-0 items-center gap-1 font-mono text-xs font-semibold text-[var(--accent)]"
                        >
                          <Check size={12} strokeWidth={2.25} />
                          Copied
                        </motion.span>
                      ) : (
                        <motion.span
                          key="copy-icon"
                          initial={{ opacity: 0, scale: 0.85 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0, scale: 0.85 }}
                          transition={{ duration: 0.15 }}
                          className="inline-flex shrink-0"
                        >
                          <Copy
                            size={15}
                            strokeWidth={1.75}
                            className="text-[var(--ink-subtle)] transition-colors duration-200 group-hover:text-[var(--accent)]"
                          />
                        </motion.span>
                      )}
                    </AnimatePresence>
                  </motion.button>
                </motion.div>
              </div>

              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 lg:justify-end">
                {LINKS.map((link, idx) => (
                  <a
                    key={link.label}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group/link inline-flex items-center text-xs font-medium text-[var(--ink-muted)] transition-colors duration-200 hover:text-[var(--ink)]"
                  >
                    <span className="block overflow-hidden">
                      <motion.span
                        initial={reduced ? false : { y: '115%' }}
                        animate={cardInView || reduced ? { y: '0%' } : { y: '115%' }}
                        transition={{ duration: 0.5, delay: 0.24 + idx * 0.05, ease: LINE_EASE }}
                        className="inline-flex items-center gap-1 py-0.5"
                      >
                        <span>{link.label}</span>
                        <ArrowUpRight
                          size={12}
                          strokeWidth={1.75}
                          className="transition-transform duration-200 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5"
                        />
                      </motion.span>
                    </span>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div
          ref={bottomRef}
          className="mt-8 flex flex-col items-center justify-between gap-2 text-xs text-[var(--ink-subtle)] sm:flex-row"
        >
          <p className="overflow-hidden">
            <motion.span
              initial={reduced ? false : { y: '115%' }}
              animate={bottomInView || reduced ? { y: '0%' } : { y: '115%' }}
              transition={{ duration: 0.55, delay: 0.06, ease: LINE_EASE }}
              className="block py-0.5"
            >
              © 2026 Khushang Singh
            </motion.span>
          </p>
          <p className="overflow-hidden font-mono">
            <motion.span
              initial={reduced ? false : { y: '115%' }}
              animate={bottomInView || reduced ? { y: '0%' } : { y: '115%' }}
              transition={{ duration: 0.55, delay: 0.14, ease: LINE_EASE }}
              className="block py-0.5"
            >
              Built with React, Tailwind CSS &amp; Framer Motion
            </motion.span>
          </p>
        </div>
      </div>
    </footer>
  );
}

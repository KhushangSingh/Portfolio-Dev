import { useRef, useState } from 'react';
import { AnimatePresence, motion, useInView, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, Check, Copy } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { LINE_EASE, MorphButton, RevealLine } from './MotionPrimitives';

const LINKS = [
  { label: 'GitHub', href: PROFILE.githubUrl },
  { label: 'LinkedIn', href: PROFILE.linkedinUrl },
  { label: 'LeetCode', href: PROFILE.leetcodeUrl }
];

export default function FooterContact() {
  const [copied, setCopied] = useState(false);
  const reduced = useReducedMotion();
  const cardRef = useRef(null);
  const rowRef = useRef(null);
  const wordmarkRef = useRef(null);

  const cardInView = useInView(cardRef, { once: true, amount: 0.12 });
  const rowInView = useInView(rowRef, { once: true, amount: 0.15 });
  const wordmarkInView = useInView(wordmarkRef, { once: true, amount: 0.08 });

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
    <footer id="contact" className="bg-[var(--bg)] pb-0">
      <div className="mx-auto w-full max-w-[1520px] px-6 pt-20 sm:px-12 lg:px-20 xl:px-24">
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
                Get in <span className="text-[#9CA3AF]">Contact.</span>
              </motion.span>
            </span>
          </h2>

          <div
            ref={rowRef}
            className="mt-8 grid grid-cols-1 gap-6 border-t border-[var(--border)] pt-7 lg:grid-cols-12 lg:items-center"
          >
            <p className="max-w-lg text-sm leading-relaxed text-[var(--ink-muted)] sm:text-base lg:col-span-6">
              <RevealLine inView delay={0.1} duration={0.65}>
                Open to Software Developer and versatile engineering roles across software, cloud
                and product teams.
              </RevealLine>
            </p>

            <div className="flex flex-col items-start gap-4 lg:col-span-6 lg:items-end lg:text-right">
              <div className="overflow-hidden">
                <motion.div
                  initial={reduced ? false : { y: '115%' }}
                  animate={rowInView || reduced ? { y: '0%' } : { y: '115%' }}
                  transition={{ duration: 0.58, delay: 0.14, ease: LINE_EASE }}
                  className="py-1"
                >
                  <motion.button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label={copied ? 'Email copied to clipboard' : 'Copy email address'}
                    whileTap={{ scale: 0.97 }}
                    className="group inline-flex flex-wrap items-center gap-2.5 text-left text-sm font-semibold text-[var(--ink)] sm:text-base"
                  >
                    <span className="break-all">{PROFILE.email}</span>

                    <AnimatePresence mode="wait" initial={false}>
                      {copied ? (
                        <motion.span
                          key="copied-icon"
                          initial={{ scale: 0.72, opacity: 0 }}
                          animate={{ scale: 1, opacity: 1 }}
                          exit={{ scale: 0.72, opacity: 0 }}
                          transition={{ type: 'spring', stiffness: 420, damping: 24 }}
                          className="inline-flex shrink-0 text-[var(--ink)]"
                        >
                          <Check size={15} strokeWidth={2.25} />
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
                            className="text-[#9CA3AF] transition-colors duration-300 ease-out group-hover:text-[var(--ink)]"
                          />
                        </motion.span>
                      )}
                    </AnimatePresence>
                  </motion.button>
                </motion.div>
              </div>

              <div className="flex flex-wrap items-center gap-x-5 gap-y-2.5 lg:justify-end">
                {LINKS.map((link, idx) => (
                  <a
                    key={link.label}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group/link inline-flex items-center text-xs font-medium text-[#9CA3AF] transition-colors duration-300 ease-out hover:text-[var(--ink)]"
                  >
                    <span className="block overflow-hidden">
                      <motion.span
                        initial={reduced ? false : { y: '115%' }}
                        animate={rowInView || reduced ? { y: '0%' } : { y: '115%' }}
                        transition={{ duration: 0.5, delay: 0.2 + idx * 0.06, ease: LINE_EASE }}
                        className="inline-flex items-center gap-1 py-0.5"
                      >
                        <span>{link.label}</span>
                        <ArrowUpRight
                          size={12}
                          strokeWidth={1.75}
                          className="transition-transform duration-300 ease-out group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5"
                        />
                      </motion.span>
                    </span>
                  </a>
                ))}

                <MorphButton
                  href={PROFILE.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="elevated"
                  size="sm"
                  textFrom="below"
                  inView
                  delay={0.34}
                >
                  <span>Resume PDF</span>
                  <ArrowUpRight
                    size={12}
                    strokeWidth={2}
                    className="transition-transform duration-300 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </MorphButton>
              </div>
            </div>
          </div>
        </div>

      </div>

      <div
        ref={wordmarkRef}
        className="mx-auto mt-12 w-full max-w-[1520px] px-6 pb-0 sm:mt-14 sm:px-12 lg:px-20 xl:px-24"
      >
        <div className="w-full text-center" style={{ containerType: 'inline-size' }}>
          <div className="inline-flex flex-col items-end">
            <div
              style={{ paddingRight: '0.45cqw' }}
              className="relative z-10 -mb-1 text-[11px] font-semibold tracking-wider text-[#9CA3AF] sm:-mb-2 sm:text-xs"
            >
              <p className="overflow-hidden">
                <RevealLine inView delay={0.05} duration={0.55} padClass="py-0">
                  © 2026
                </RevealLine>
              </p>
            </div>

            <div className="overflow-hidden">
              <motion.p
                initial={reduced ? false : { y: '105%' }}
                animate={wordmarkInView || reduced ? { y: '0%' } : { y: '105%' }}
                transition={{ duration: 0.85, ease: LINE_EASE }}
                style={{ fontSize: '11.35cqw' }}
                className="translate-y-[0.09em] bg-gradient-to-b from-[#6B7280] via-[#4B5563] to-[#374151] bg-clip-text text-center leading-[0.74] font-extrabold tracking-[-0.045em] whitespace-nowrap text-transparent uppercase select-none dark:from-[#B4BBC6] dark:via-[#7B8492] dark:to-[#3F4754]"
              >
                Khushang Singh
              </motion.p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

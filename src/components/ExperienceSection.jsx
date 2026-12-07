import { useRef } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { CREDENTIALS, EXPERIENCE } from '../data/portfolioData';
import { LINE_EASE, RevealLine } from './MotionPrimitives';

const MODAL_SPRING = { type: 'spring', stiffness: 320, damping: 30, mass: 0.9 };

export default function ExperienceSection({ selectedCredentialId, onSelectCredential }) {
  const timelineRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 0.8', 'end 0.55']
  });
  const lineScale = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001
  });

  return (
    <section
      id="experience"
      className="mx-auto w-full max-w-[1800px] px-5 py-16 sm:px-8 sm:py-20 lg:px-12"
    >
      <div className="mb-8 border-b border-[var(--border)] pb-4">
        <h2 className="text-2xl font-bold tracking-tight text-[var(--ink)] sm:text-3xl">
          <RevealLine inView duration={0.62}>
            Experience &amp; Credentials
          </RevealLine>
        </h2>
      </div>

      <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-6 sm:p-8">
        <div ref={timelineRef} className="relative space-y-9 pl-7 sm:pl-9">
          <span
            className="absolute top-2 bottom-2 left-[5px] w-px bg-[var(--border)]"
            aria-hidden="true"
          />
          <motion.span
            style={{ scaleY: lineScale }}
            className="absolute top-2 bottom-2 left-[5px] w-[2px] -translate-x-[0.5px] origin-top bg-[var(--accent)]"
            aria-hidden="true"
          />

          {EXPERIENCE.map((item, idx) => (
            <div key={`${item.org}-${item.role}`} className="relative">
              <motion.span
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true, amount: 0.6 }}
                transition={{ type: 'spring', stiffness: 400, damping: 20, delay: idx * 0.06 }}
                className="absolute top-1.5 -left-7 h-[11px] w-[11px] rounded-full border-2 border-[var(--surface)] bg-[var(--accent)] sm:-left-9"
                aria-hidden="true"
              />

              <motion.div
                initial={{ opacity: 0, x: 16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                className="grid grid-cols-1 gap-4 md:grid-cols-12 md:gap-8"
              >
                <div className="md:col-span-4">
                  <h3 className="text-base font-bold text-[var(--ink)]">{item.role}</h3>
                  <p className="mt-1 text-sm font-medium text-[var(--ink-muted)]">{item.org}</p>
                  <p className="mt-1.5 font-mono text-xs text-[var(--ink-subtle)] tabular-nums">
                    {item.period}
                  </p>
                </div>

                <ul className="space-y-2 text-sm leading-relaxed text-[var(--ink-muted)] md:col-span-8">
                  {item.bullets.map((bullet, bIdx) => (
                    <motion.li
                      key={bIdx}
                      initial={{ opacity: 0, y: 10 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.25 }}
                      transition={{ duration: 0.38, delay: bIdx * 0.06, ease: LINE_EASE }}
                      className="flex gap-3"
                    >
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--ink-subtle)]" />
                      <span>{bullet}</span>
                    </motion.li>
                  ))}
                </ul>
              </motion.div>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {CREDENTIALS.map((cred, idx) => {
          const isSelected = selectedCredentialId === cred.id;

          return (
            <motion.div
              key={cred.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: idx * 0.06, ease: LINE_EASE }}
              className="h-full"
            >
              <motion.button
                type="button"
                layoutId={isSelected ? undefined : `cred-card-${cred.id}`}
                transition={MODAL_SPRING}
                style={{ opacity: isSelected ? 0 : 1 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => onSelectCredential(cred)}
                className="group flex h-full w-full flex-col justify-between rounded-xl border border-[var(--border)] bg-[var(--surface)] p-5 text-left transition-colors duration-200 hover:bg-[var(--surface-hover)] focus:outline-none"
              >
                <div className="min-w-0">
                  <motion.p
                    layoutId={isSelected ? undefined : `cred-title-${cred.id}`}
                    transition={MODAL_SPRING}
                    className="text-sm font-bold text-[var(--ink)]"
                  >
                    {cred.title}
                  </motion.p>
                  <motion.p
                    layoutId={isSelected ? undefined : `cred-detail-${cred.id}`}
                    transition={MODAL_SPRING}
                    className="mt-1 text-xs leading-relaxed text-[var(--ink-muted)]"
                  >
                    {cred.detail}
                  </motion.p>
                </div>

                <span className="mt-4 inline-flex items-center gap-1 font-mono text-[11px] font-medium text-[var(--ink-subtle)] transition-colors group-hover:text-[var(--accent)]">
                  <span>View certificate</span>
                  <ArrowUpRight
                    size={12}
                    strokeWidth={2}
                    className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </span>
              </motion.button>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}

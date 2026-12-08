import { useRef } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { EXPERIENCE } from '../data/portfolioData';
import { BrandLogo } from './BrandLogos';
import { LINE_EASE, RevealLine, SectionHeading } from './MotionPrimitives';

export default function ExperienceSection() {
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
    <section id="experience" className="mx-auto w-full max-w-[1520px] px-6 py-16 sm:px-12 sm:py-20 lg:px-20 xl:px-24">
      <div className="mb-8">
        <SectionHeading>Experience</SectionHeading>
      </div>

      <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-6 sm:p-8">
        <div ref={timelineRef} className="relative space-y-9 pl-7 sm:pl-9">
          <span
            className="absolute top-2 bottom-2 left-[5px] w-px bg-[var(--border)]"
            aria-hidden="true"
          />
          <motion.span
            style={{ scaleY: lineScale }}
            className="absolute top-2 bottom-2 left-[5px] w-[2px] -translate-x-[0.5px] origin-top bg-[#9CA3AF]"
            aria-hidden="true"
          />

          {EXPERIENCE.map((item, idx) => (
            <div key={item.id} className="relative">
              <motion.span
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true, amount: 0.6 }}
                transition={{ type: 'spring', stiffness: 400, damping: 20, delay: idx * 0.06 }}
                className="absolute top-2 -left-7 h-[11px] w-[11px] rounded-full border-2 border-[var(--surface)] bg-[#9CA3AF] sm:-left-9"
                aria-hidden="true"
              />

              <motion.div
                initial={{ opacity: 0, x: 16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.45, ease: LINE_EASE }}
                className="grid grid-cols-1 gap-4 md:grid-cols-12 md:gap-8"
              >
                <div className="flex flex-col items-start gap-2.5 md:col-span-4">
                  <BrandLogo
                    brand={item.logo}
                    className={item.logo === 'mponline' ? '' : 'h-9 w-9'}
                  />
                  <div className="min-w-0">
                    <h3 className="text-base font-bold text-[var(--ink)]">{item.role}</h3>
                    <p className="mt-0.5 text-sm font-medium text-[var(--ink-muted)]">{item.org}</p>
                    <p className="mt-1.5 text-xs text-[var(--ink-subtle)] tabular-nums">
                      {item.period}
                    </p>
                  </div>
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
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#9CA3AF]" />
                      <span>{bullet}</span>
                    </motion.li>
                  ))}
                </ul>
              </motion.div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

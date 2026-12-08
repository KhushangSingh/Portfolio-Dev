import { useEffect, useRef, useState } from 'react';
import { animate, motion, useInView, useReducedMotion } from 'framer-motion';
import { EDUCATION, PROFILE } from '../data/portfolioData';
import { BrandLogo } from './BrandLogos';
import { LINE_EASE, RevealLine, SectionHeading } from './MotionPrimitives';

function AnimatedCgpa({ targetValue }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const reduced = useReducedMotion();
  const [display, setDisplay] = useState(reduced ? targetValue : '0.00');

  useEffect(() => {
    const numericTarget = parseFloat(targetValue);
    if (!Number.isFinite(numericTarget)) {
      setDisplay(targetValue);
      return undefined;
    }

    if (reduced) {
      setDisplay(numericTarget.toFixed(2));
      return undefined;
    }

    if (!inView) return undefined;

    const controls = animate(0, numericTarget, {
      duration: 0.8,
      ease: 'easeOut',
      onUpdate: (latest) => setDisplay(latest.toFixed(2))
    });

    return () => controls.stop();
  }, [inView, reduced, targetValue]);

  return (
    <div ref={ref} className="text-right">
      <p className="text-[10px] font-semibold tracking-wider text-[#9CA3AF] uppercase">CGPA</p>
      <p className="mt-0.5 leading-none tabular-nums">
        <span className="text-2xl font-extrabold tracking-tight text-[var(--ink)] sm:text-[1.75rem]">
          {display}
        </span>
        <span className="ml-1 text-xs font-semibold text-[#9CA3AF]">/ 10</span>
      </p>
    </div>
  );
}

export default function AboutSection() {
  const cgpaTarget = EDUCATION.cgpa.split('/')[0].trim();

  return (
    <section id="about" className="mx-auto w-full max-w-[1520px] px-6 py-16 sm:px-12 sm:py-20 lg:px-20 xl:px-24">
      <div className="mb-8">
        <SectionHeading>About Me</SectionHeading>
      </div>

      <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
        <div className="space-y-4 text-justify text-[15px] leading-relaxed text-[var(--ink-muted)] sm:text-base lg:col-span-7">
          {PROFILE.aboutParagraphs.map((paragraph, index) => (
            <motion.p
              key={index}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.48, delay: index * 0.08, ease: LINE_EASE }}
            >
              {paragraph}
            </motion.p>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, delay: 0.12, ease: LINE_EASE }}
          className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-5 lg:col-span-4 lg:col-start-9"
        >
          <div className="space-y-3.5">
            <div className="flex items-center justify-between gap-3">
              <BrandLogo brand="vitb" className="" />
              <p className="text-[11px] font-medium text-[var(--ink-subtle)]">
                <RevealLine inView delay={0.14} duration={0.5}>
                  Education
                </RevealLine>
              </p>
            </div>
            <div>
              <h3 className="text-base leading-snug font-bold text-[var(--ink)]">
                <RevealLine inView delay={0.2} duration={0.55}>
                  {EDUCATION.degree}
                </RevealLine>
              </h3>
              <p className="mt-1 text-sm text-[var(--ink-muted)]">
                <RevealLine inView delay={0.26} duration={0.55}>
                  {EDUCATION.institution}
                </RevealLine>
              </p>
            </div>
          </div>

          <div className="mt-5 flex items-end justify-between gap-3 border-t border-[var(--border)] pt-4">
            <span className="text-xs text-[var(--ink-subtle)] tabular-nums">
              {EDUCATION.period}
            </span>
            <AnimatedCgpa targetValue={cgpaTarget} />
          </div>
        </motion.div>
      </div>
    </section>
  );
}

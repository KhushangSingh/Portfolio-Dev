import { useRef } from 'react';
import { motion, useInView, useReducedMotion } from 'framer-motion';

export const LINE_EASE = [0.22, 1, 0.36, 1];

/**
 * Masked line reveal translating upward from outside its overflow-hidden clip box.
 * When `inView` is true, observes the stationary outer clip wrapper so shifted
 * children never miss intersection near viewport boundaries.
 */
export function RevealLine({
  children,
  delay = 0,
  duration = 0.72,
  inView = false,
  amount = 0.15,
  padClass = 'py-[0.12em]',
  className = ''
}) {
  const reduced = useReducedMotion();
  const clipRef = useRef(null);
  const isInView = useInView(clipRef, { once: true, amount });
  const shouldShow = inView ? isInView : true;

  return (
    <span ref={clipRef} className={`block overflow-hidden ${className}`}>
      <motion.span
        initial={reduced ? false : { y: '115%' }}
        animate={shouldShow || reduced ? { y: '0%' } : { y: '115%' }}
        transition={{ duration, delay, ease: LINE_EASE }}
        className={`block ${padClass}`}
      >
        {children}
      </motion.span>
    </span>
  );
}

/**
 * Section heading with enlarged display typography and a left vertical `#9CA3AF` bar
 * automatically matched to the heading height.
 */
export function SectionHeading({ children, className = '' }) {
  return (
    <h2
      className={`inline-flex items-stretch gap-3.5 text-3xl leading-[1.06] font-extrabold tracking-tight text-[var(--ink)] sm:gap-4 sm:text-4xl lg:text-[2.85rem] ${className}`}
    >
      <span
        className="my-[0.04em] w-[5px] shrink-0 self-stretch rounded-full bg-[#9CA3AF] sm:w-[6px]"
        aria-hidden="true"
      />
      <RevealLine inView duration={0.62}>
        {children}
      </RevealLine>
    </h2>
  );
}

const VARIANT_CLASSES = {
  primary: 'bg-[var(--ink)] group-hover:opacity-90',
  accent:
    'bg-[#6B7280] group-hover:bg-[#4B5563] dark:bg-[#9CA3AF] dark:group-hover:bg-[#D1D5DB]',
  white: 'border border-[var(--border)] bg-white group-hover:bg-[#E4E4E7]',
  secondary:
    'border border-[var(--border)] bg-[var(--surface)] group-hover:border-transparent group-hover:bg-[#9CA3AF]',
  elevated:
    'border border-[var(--border)] bg-[var(--surface-elevated)] group-hover:border-transparent group-hover:bg-[#9CA3AF]'
};

const TEXT_CLASSES = {
  primary: 'text-[var(--bg)] transition-colors duration-300 ease-out',
  accent: 'text-white transition-colors duration-300 ease-out dark:text-[#09090B]',
  white: 'text-[#09090B] transition-colors duration-300 ease-out',
  secondary:
    'text-[var(--ink)] transition-colors duration-300 ease-out group-hover:text-white dark:group-hover:text-[#09090B]',
  elevated:
    'text-[var(--ink)] transition-colors duration-300 ease-out group-hover:text-white dark:group-hover:text-[#09090B]'
};

/**
 * 2D vertical left-edge line expanding horizontally into a button box before
 * revealing its clipped label from below or above.
 */
export function MorphButton({
  href,
  target,
  rel,
  variant = 'primary',
  size = 'md',
  textFrom = 'below',
  delay = 0.42,
  inView = false,
  amount = 0.15,
  children
}) {
  const reduced = useReducedMotion();
  const btnRef = useRef(null);
  const isInView = useInView(btnRef, { once: true, amount });
  const active = inView ? isInView : true;
  const startY = textFrom === 'above' ? '-125%' : '125%';
  const isCompact = size === 'sm';

  return (
    <motion.a
      ref={btnRef}
      href={href}
      target={target}
      rel={rel}
      whileTap={{ scale: 0.97 }}
      className={`group relative inline-flex items-center justify-center overflow-hidden rounded-lg font-semibold ${
        isCompact ? 'px-3.5 py-1 text-xs' : 'px-7 py-2.5 text-sm'
      } ${TEXT_CLASSES[variant] || TEXT_CLASSES.secondary}`}
    >
      <motion.span
        aria-hidden="true"
        initial={
          reduced
            ? { clipPath: 'inset(0% 0% 0% 0%)', opacity: 1 }
            : {
                clipPath: 'inset(100% calc(100% - 2px) 0% 0%)',
                opacity: 0
              }
        }
        animate={
          reduced
            ? { clipPath: 'inset(0% 0% 0% 0%)', opacity: 1 }
            : active
              ? {
                  clipPath: [
                    'inset(100% calc(100% - 2px) 0% 0%)',
                    'inset(0% calc(100% - 2px) 0% 0%)',
                    'inset(0% 0% 0% 0%)'
                  ],
                  opacity: [0, 1, 1]
                }
              : {
                  clipPath: 'inset(100% calc(100% - 2px) 0% 0%)',
                  opacity: 0
                }
        }
        transition={{
          duration: reduced ? 0 : 0.68,
          times: [0, 0.34, 1],
          delay: reduced ? 0 : delay,
          ease: LINE_EASE
        }}
        className={`absolute inset-0 rounded-lg transition-colors duration-200 ${
          VARIANT_CLASSES[variant] || VARIANT_CLASSES.secondary
        }`}
      />

      <span className="relative z-10 block overflow-hidden">
        <motion.span
          initial={reduced ? false : { y: startY, opacity: 0 }}
          animate={active || reduced ? { y: '0%', opacity: 1 } : { y: startY, opacity: 0 }}
          transition={{
            duration: 0.48,
            delay: reduced ? 0 : delay + 0.44,
            ease: LINE_EASE
          }}
          className={`inline-flex items-center ${isCompact ? 'gap-1 py-0.5' : 'gap-2 py-1'}`}
        >
          {children}
        </motion.span>
      </span>
    </motion.a>
  );
}

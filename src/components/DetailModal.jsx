import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, Check, FileText, X } from 'lucide-react';
import { BrandLogo } from './BrandLogos';
import { LINE_EASE, RevealLine } from './MotionPrimitives';

const MODAL_SPRING = { type: 'spring', stiffness: 320, damping: 30, mass: 0.9 };

function GlasioModalStage() {
  return (
    <div className="flex h-full min-h-[260px] flex-col justify-between rounded-xl border border-[var(--border)] bg-[#0D0E12] p-6 font-mono text-xs text-[#F4F4F5]">
      <div className="flex items-center justify-between text-[11px] text-[#D4D4D8]">
        <span>glasio-ui · packages/primitives</span>
        <span className="rounded border border-[#27272A] px-2 py-0.5 text-[#9CA3AF]">
          TypeScript + npm
        </span>
      </div>

      <div className="my-6 space-y-2.5 text-[12px] leading-relaxed">
        <p className="text-[#D4D4D8]">$ npm install glasio-ui</p>
        <p className="text-[#D4D4D8]">$ code --install-extension khushang.glasio-snippets</p>
        <div className="mt-3 rounded-lg border border-[#1E2025] bg-[#111215] p-4">
          <p>
            <span className="text-[#D4D4D8]">import</span>{' '}
            <span>{'{ GlassPanel, CommandBar }'}</span>{' '}
            <span className="text-[#D4D4D8]">from</span>{' '}
            <span className="text-[#E4E4E7]">&apos;glasio-ui&apos;</span>;
          </p>
          <p className="mt-1.5 text-[#E4E4E7]">
            {'<'}
            <span className="text-[#D4D4D8]">GlassPanel</span> intensity=&quot;subtle&quot;{' />'}
          </p>
        </div>
      </div>

      <p className="text-[11px] text-[#D4D4D8]">
        Modular monorepo · Tree-shakeable · VS Code Scaffolding
      </p>
    </div>
  );
}

function LeftVisualStage({ isProject, item, activeMediaIdx, onSelectMedia }) {
  const gallery = isProject ? item.gallery || [] : [];
  const reduced = useReducedMotion();

  if (isProject) {
    if (gallery.length === 0) {
      return <GlasioModalStage />;
    }

    const activeSrc = gallery[activeMediaIdx] || gallery[0];

    return (
      <div className="flex h-full flex-col justify-between gap-4">
        <div className="flex flex-1 items-center justify-center">
          <AnimatePresence mode="wait" initial={false}>
            <motion.img
              key={activeSrc}
              src={activeSrc}
              alt={`${item.title} screen ${activeMediaIdx + 1}`}
              initial={reduced ? false : { opacity: 0, scale: 1.015 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={reduced ? undefined : { opacity: 0 }}
              transition={{ duration: 0.2, ease: LINE_EASE }}
              draggable={false}
              className="h-auto max-h-[72vh] w-full rounded-lg object-contain"
            />
          </AnimatePresence>
        </div>

        {gallery.length > 1 && (
          <div className="flex gap-2.5 overflow-x-auto pb-0.5">
            {gallery.map((src, idx) => (
              <motion.button
                key={src}
                type="button"
                onClick={() => onSelectMedia(idx)}
                initial={reduced ? false : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.28, delay: 0.1 + idx * 0.035, ease: LINE_EASE }}
                whileTap={{ scale: 0.95 }}
                className={`h-12 w-20 shrink-0 overflow-hidden rounded-lg border transition-all duration-300 ease-out ${
                  activeMediaIdx === idx
                    ? 'border-[#9CA3AF] opacity-100'
                    : 'border-[var(--border)] opacity-55 hover:border-[#9CA3AF] hover:opacity-100'
                }`}
              >
                <img
                  src={src}
                  alt={`${item.title} thumbnail ${idx + 1}`}
                  draggable={false}
                  className="h-full w-full object-cover object-top"
                  loading="lazy"
                />
              </motion.button>
            ))}
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="flex h-full flex-col justify-between gap-4">
      <div className="flex flex-1 items-center justify-center">
        <motion.img
          src={item.image}
          alt={`${item.title} certificate`}
          draggable={false}
          initial={reduced ? false : { opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.34, delay: 0.08, ease: LINE_EASE }}
          className="h-auto max-h-[76vh] w-full rounded-lg object-contain"
        />
      </div>

      {(item.date || item.validationNumber) && (
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[var(--ink-muted)]">
          {item.date && (
            <span className="font-medium text-[var(--ink)]">
              <RevealLine delay={0.14} duration={0.5}>
                {item.date}
              </RevealLine>
            </span>
          )}
          {item.validationNumber && (
            <span className="text-[11px]">
              <RevealLine delay={0.2} duration={0.5}>
                ID: {item.validationNumber}
              </RevealLine>
            </span>
          )}
        </div>
      )}
    </div>
  );
}

export default function DetailModal({ selection, onClose }) {
  const [activeMediaIdx, setActiveMediaIdx] = useState(0);
  const [redirectFeedback, setRedirectFeedback] = useState(false);
  const redirectTimerRef = useRef(null);
  const item = selection?.item;
  const isProject = selection?.type === 'project';

  useEffect(() => {
    setActiveMediaIdx(0);
    setRedirectFeedback(false);
    if (redirectTimerRef.current) {
      clearTimeout(redirectTimerRef.current);
      redirectTimerRef.current = null;
    }
  }, [item?.id]);

  useEffect(() => {
    return () => {
      if (redirectTimerRef.current) clearTimeout(redirectTimerRef.current);
    };
  }, []);

  const needsManualCodePaste =
    Boolean(item?.validationNumber) &&
    Boolean(item?.verificationUrl) &&
    !item.verificationUrl.includes(item.validationNumber);

  const handleVerifyClick = async (event) => {
    if (!item?.validationNumber) return;

    if (needsManualCodePaste) {
      event.preventDefault();
      try {
        await navigator.clipboard.writeText(item.validationNumber);
      } catch {
        // Clipboard access may be denied in restricted environments; still proceed to AWS portal.
      }
      setRedirectFeedback(true);

      if (redirectTimerRef.current) clearTimeout(redirectTimerRef.current);
      const targetUrl = item.verificationUrl;
      redirectTimerRef.current = setTimeout(() => {
        window.open(targetUrl, '_blank', 'noopener,noreferrer');
        setRedirectFeedback(false);
      }, 1250);
    }
  };

  useEffect(() => {
    if (!selection) return undefined;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [selection, onClose]);

  return (
    <AnimatePresence>
      {selection && item && (
        <>
          <motion.div
            key="detail-modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={onClose}
            className="fixed inset-0 z-[55] bg-black/65 backdrop-blur-sm"
            aria-hidden="true"
          />

          <div className="pointer-events-none fixed inset-0 z-[60] flex items-center justify-center p-3 sm:p-5 lg:p-6">
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label={isProject ? `${item.title} Details` : `${item.title} Credential`}
              layoutId={isProject ? `project-card-${item.id}` : `cred-card-${item.id}`}
              transition={MODAL_SPRING}
              className="pointer-events-auto relative grid max-h-[94vh] w-full max-w-[1400px] grid-cols-1 overflow-y-auto rounded-2xl border border-[var(--border)] bg-[var(--surface-elevated)] text-[var(--ink)] shadow-2xl lg:grid-cols-12 lg:overflow-hidden"
            >
              <motion.button
                type="button"
                onClick={onClose}
                aria-label="Close details modal"
                whileTap={{ scale: 0.97 }}
                className="absolute top-4 right-4 z-20 inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--surface)] text-[var(--ink-muted)] transition-colors duration-300 ease-out hover:border-[#9CA3AF] hover:bg-[var(--surface-hover)] hover:text-[#9CA3AF]"
              >
                <X size={16} strokeWidth={2} />
              </motion.button>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ delay: 0.06, duration: 0.24 }}
                className="border-b border-[var(--border)] p-5 sm:p-6 lg:col-span-7 lg:border-r lg:border-b-0 lg:p-7"
              >
                <LeftVisualStage
                  isProject={isProject}
                  item={item}
                  activeMediaIdx={activeMediaIdx}
                  onSelectMedia={setActiveMediaIdx}
                />
              </motion.div>

              <div className="flex flex-col justify-between p-5 sm:p-7 lg:col-span-5 lg:p-8">
                <div className="space-y-4">
                  <div className="pr-10">
                    <div className="flex flex-wrap items-center gap-3">
                      {!isProject && item.provider && <BrandLogo brand={item.provider} className="" />}
                      <motion.h2
                        layoutId={isProject ? `project-title-${item.id}` : `cred-title-${item.id}`}
                        transition={MODAL_SPRING}
                        className="text-xl font-bold tracking-tight sm:text-2xl"
                      >
                        {item.title}
                      </motion.h2>

                      {isProject && (
                        <motion.span
                          layoutId={`project-year-${item.id}`}
                          transition={MODAL_SPRING}
                          className="text-xs text-[var(--ink-subtle)] tabular-nums"
                        >
                          {item.year}
                        </motion.span>
                      )}
                    </div>

                    {isProject ? (
                      <p className="mt-1 text-xs font-medium text-[var(--ink-subtle)]">
                        <RevealLine delay={0.08} duration={0.45}>
                          {item.role}
                        </RevealLine>
                      </p>
                    ) : (
                      <motion.p
                        layoutId={`cred-detail-${item.id}`}
                        transition={MODAL_SPRING}
                        className="mt-1 text-xs text-[var(--ink-muted)] sm:text-sm"
                      >
                        {item.detail}
                      </motion.p>
                    )}
                  </div>

                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 6 }}
                    transition={{ delay: 0.1, duration: 0.28, ease: LINE_EASE }}
                    className="space-y-4"
                  >
                    <p className="text-[13px] leading-relaxed text-[var(--ink-muted)] sm:text-sm">
                      {isProject ? item.description : item.summary}
                    </p>

                    {isProject && item.specs?.length > 0 && (
                      <div className="grid grid-cols-2 gap-2.5">
                        {item.specs.map((spec) => (
                          <div
                            key={spec.label}
                            className="rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3 py-2"
                          >
                            <p className="text-[10px] font-semibold tracking-wide text-[#9CA3AF] uppercase">
                              {spec.label}
                            </p>
                            <p className="mt-0.5 text-xs font-semibold text-[var(--ink)]">
                              {spec.value}
                            </p>
                          </div>
                        ))}
                      </div>
                    )}

                    {item.highlights?.length > 0 && (
                      <div className="border-t border-[var(--border)] pt-3.5">
                        <h3 className="mb-2.5 text-[11px] font-semibold tracking-wide text-[var(--ink-subtle)] uppercase">
                          <RevealLine delay={0.14} duration={0.45}>
                            {isProject ? 'Key Build Highlights' : 'Validated Domains'}
                          </RevealLine>
                        </h3>
                        <ul className="space-y-2.5">
                          {item.highlights.map((pt, idx) => (
                            <motion.li
                              key={idx}
                              initial={{ opacity: 0, y: 8 }}
                              animate={{ opacity: 1, y: 0 }}
                              transition={{
                                delay: 0.16 + idx * 0.055,
                                duration: 0.3,
                                ease: LINE_EASE
                              }}
                              className="flex items-start gap-2.5 text-[12.5px] leading-snug text-[var(--ink-muted)] sm:text-[13px]"
                            >
                              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#9CA3AF]" />
                              {typeof pt === 'string' ? (
                                <span>{pt}</span>
                              ) : (
                                <span>
                                  <strong className="font-semibold text-[var(--ink)]">
                                    {pt.title}:{' '}
                                  </strong>
                                  <span>{pt.detail}</span>
                                </span>
                              )}
                            </motion.li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {isProject && (
                      <motion.div
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.28, duration: 0.28, ease: LINE_EASE }}
                        className="flex flex-wrap gap-1.5 border-t border-[var(--border)] pt-3"
                      >
                        {item.stackLine.split('·').map((tech) => (
                          <span
                            key={tech}
                            className="rounded-md border border-[var(--border)] bg-[var(--surface)] px-2 py-0.5 text-[11px] font-medium text-[var(--ink-subtle)]"
                          >
                            {tech.trim()}
                          </span>
                        ))}
                      </motion.div>
                    )}
                  </motion.div>
                </div>

                {(isProject || item.certificateUrl || item.verificationUrl) && (
                  <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border)] pt-4 text-xs">
                    {isProject ? (
                      <div className="flex flex-wrap items-center gap-4">
                        <a
                          href={item.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group/link inline-flex items-center font-semibold text-[var(--ink)] transition-colors duration-300 ease-out hover:text-[#9CA3AF]"
                        >
                          <RevealLine delay={0.26} duration={0.42}>
                            <span className="inline-flex items-center gap-1">
                              <span>Source on GitHub</span>
                              <ArrowUpRight
                                size={14}
                                strokeWidth={1.75}
                                className="transition-transform duration-300 ease-out group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5"
                              />
                            </span>
                          </RevealLine>
                        </a>

                        {item.live && (
                          <motion.a
                            href={item.live}
                            target="_blank"
                            rel="noopener noreferrer"
                            whileTap={{ scale: 0.97 }}
                            className="group/link inline-flex items-center font-semibold text-[var(--ink)] transition-colors duration-300 ease-out hover:text-[#9CA3AF]"
                          >
                            <RevealLine delay={0.32} duration={0.42}>
                              <span className="inline-flex items-center gap-1">
                                <span>Live Deployment</span>
                                <ArrowUpRight
                                  size={14}
                                  strokeWidth={2}
                                  className="transition-transform duration-300 ease-out group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5"
                                />
                              </span>
                            </RevealLine>
                          </motion.a>
                        )}
                      </div>
                    ) : (
                      <div className="flex w-full flex-wrap items-center justify-between gap-2.5">
                        {item.certificateUrl && (
                          <motion.a
                            href={item.certificateUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            whileTap={{ scale: 0.97 }}
                            className="inline-flex items-center font-semibold text-[var(--ink)] transition-colors duration-300 ease-out hover:text-[#9CA3AF]"
                          >
                            <RevealLine delay={0.26} duration={0.42}>
                              <span className="inline-flex items-center gap-1.5">
                                <FileText size={13} strokeWidth={1.75} />
                                <span>Certificate PDF</span>
                              </span>
                            </RevealLine>
                          </motion.a>
                        )}

                        {item.verificationUrl && (
                          <motion.a
                            href={item.verificationUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={handleVerifyClick}
                            whileTap={{ scale: 0.97 }}
                            className="group/link ml-auto inline-flex items-center font-semibold text-[var(--ink)] transition-colors duration-300 ease-out hover:text-[#9CA3AF]"
                          >
                            <RevealLine delay={0.32} duration={0.42}>
                              <span className="inline-flex items-center gap-1.5">
                                {redirectFeedback && (
                                  <Check size={13} strokeWidth={2.25} className="text-[#D1D5DB]" />
                                )}
                                <span>
                                  {redirectFeedback
                                    ? 'Code Copied · Opening Verify'
                                    : item.verificationLabel || 'Verify'}
                                </span>
                                <ArrowUpRight
                                  size={14}
                                  strokeWidth={2}
                                  className="transition-transform duration-300 ease-out group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5"
                                />
                              </span>
                            </RevealLine>
                          </motion.a>
                        )}
                      </div>
                    )}
                  </div>
                )}

                <AnimatePresence>
                  {redirectFeedback && (
                    <motion.div
                      key="aws-redirect-toast"
                      role="status"
                      initial={{ opacity: 0, y: 10, scale: 0.96 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 6, scale: 0.97 }}
                      transition={{ duration: 0.22, ease: LINE_EASE }}
                      className="mt-3 flex items-center justify-between gap-3 rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3.5 py-2.5 text-xs text-[var(--ink)] shadow-lg"
                    >
                      <span className="inline-flex items-center gap-2 font-medium">
                        <Check size={14} strokeWidth={2.25} className="shrink-0 text-[#D1D5DB]" />
                        <span>
                          Verification code copied to clipboard. Redirecting to AWS...
                        </span>
                      </span>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  );
}

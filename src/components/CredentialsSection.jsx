import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { CREDENTIALS } from '../data/portfolioData';
import { BrandLogo } from './BrandLogos';
import { LINE_EASE, RevealLine, SectionHeading } from './MotionPrimitives';

const MODAL_SPRING = { type: 'spring', stiffness: 320, damping: 30, mass: 0.9 };

export default function CredentialsSection({ selectedCredentialId, onSelectCredential }) {
  return (
    <section
      id="certifications"
      className="mx-auto w-full max-w-[1520px] px-6 py-16 sm:px-12 sm:py-20 lg:px-20 xl:px-24"
    >
      <div className="mb-8">
        <SectionHeading>Credentials &amp; Certifications</SectionHeading>
      </div>

      <div className="grid grid-cols-1 items-start gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {CREDENTIALS.map((cred, idx) => {
          const isSelected = selectedCredentialId === cred.id;

          return (
            <motion.div
              key={cred.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: idx * 0.06, ease: LINE_EASE }}
            >
              <motion.button
                type="button"
                layoutId={isSelected ? undefined : `cred-card-${cred.id}`}
                transition={MODAL_SPRING}
                style={{ opacity: isSelected ? 0 : 1 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => onSelectCredential(cred)}
                className="group flex w-full flex-col gap-3.5 rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4 text-left transition-colors duration-300 ease-out hover:bg-[var(--surface-hover)] focus:outline-none"
              >
                <div className="flex items-start gap-3.5">
                  <BrandLogo brand={cred.provider} className="mt-0.5" />
                  <div className="min-w-0">
                    <motion.p
                      layoutId={isSelected ? undefined : `cred-title-${cred.id}`}
                      transition={MODAL_SPRING}
                      className="text-sm leading-snug font-bold text-[var(--ink)]"
                    >
                      {cred.title}
                    </motion.p>
                    <motion.p
                      layoutId={isSelected ? undefined : `cred-detail-${cred.id}`}
                      transition={MODAL_SPRING}
                      className="mt-1 text-xs leading-snug text-[var(--ink-muted)]"
                    >
                      {cred.detail}
                    </motion.p>
                  </div>
                </div>

                <span className="inline-flex items-center gap-1 text-[11px] font-medium text-[var(--ink-subtle)] transition-colors duration-300 ease-out group-hover:text-[var(--ink)]">
                  <span>View certificate</span>
                  <ArrowUpRight
                    size={12}
                    strokeWidth={2}
                    className="transition-transform duration-300 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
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

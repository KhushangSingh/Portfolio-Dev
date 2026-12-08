import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { PROJECTS } from '../data/portfolioData';
import { LINE_EASE, SectionHeading } from './MotionPrimitives';

const MODAL_SPRING = { type: 'spring', stiffness: 320, damping: 30, mass: 0.9 };

function MonitorPreview({ src, alt }) {
  return (
    <div className="relative mx-auto w-full max-w-[460px] select-none lg:mx-0 lg:max-w-[500px]">
      <img
        src="/images/monitor-frame.png"
        alt=""
        aria-hidden="true"
        draggable={false}
        className="relative z-0 block h-auto w-full drop-shadow-[0_18px_36px_rgba(0,0,0,0.22)] dark:invert dark:brightness-95 dark:drop-shadow-[0_14px_28px_rgba(0,0,0,0.65)]"
        loading="lazy"
      />
      <div
        style={{ left: '0.97%', top: '1.37%', width: '98.05%', height: '80.71%' }}
        className="absolute z-10 flex items-center justify-center overflow-hidden rounded-[4px] bg-[#0D0E12]"
      >
        <img
          src={src}
          alt={alt}
          draggable={false}
          className="h-full w-full object-contain object-center transition-transform duration-500 ease-out group-hover/card:scale-[1.02]"
          loading="lazy"
        />
      </div>
    </div>
  );
}

export default function ProjectsSection({ selectedProjectId, onSelectProject }) {
  return (
    <section id="projects" className="mx-auto w-full max-w-[1520px] px-6 py-16 sm:px-12 sm:py-20 lg:px-20 xl:px-24">
      <div className="mb-10">
        <SectionHeading>Selected Projects</SectionHeading>
      </div>

      <div className="space-y-16 px-2 sm:px-4 lg:space-y-24 lg:px-6">
        {PROJECTS.map((project, index) => {
          const isSelected = selectedProjectId === project.id;
          const coverImage = project.gallery?.[0];
          const detailsFirst = index % 2 === 0;

          return (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{ duration: 0.5, delay: index * 0.06, ease: LINE_EASE }}
            >
              <motion.article
                layoutId={isSelected ? undefined : `project-card-${project.id}`}
                transition={MODAL_SPRING}
                style={{ opacity: isSelected ? 0 : 1 }}
                onClick={(event) => {
                  if (event.target.closest('a, button')) return;
                  onSelectProject(project);
                }}
                className="group/card grid cursor-pointer grid-cols-1 items-center gap-8 rounded-xl bg-transparent py-2 lg:min-h-[380px] lg:grid-cols-12 lg:gap-12"
              >
                <div
                  className={`flex flex-col justify-center lg:col-span-5 order-2 ${
                    detailsFirst ? 'lg:order-1' : 'lg:order-2'
                  }`}
                >
                  <div className="flex items-baseline justify-between gap-4">
                    <motion.h3
                      layoutId={isSelected ? undefined : `project-title-${project.id}`}
                      transition={MODAL_SPRING}
                      className="text-2xl font-bold tracking-tight text-[var(--ink)] sm:text-3xl"
                    >
                      <button
                        type="button"
                        onClick={() => onSelectProject(project)}
                        className="text-left focus:outline-none"
                      >
                        {project.title}
                      </button>
                    </motion.h3>

                    <motion.span
                      layoutId={isSelected ? undefined : `project-year-${project.id}`}
                      transition={MODAL_SPRING}
                      className="shrink-0 font-mono text-xs text-[var(--ink-subtle)] tabular-nums"
                    >
                      {project.year}
                    </motion.span>
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-[var(--ink-muted)] sm:text-base">
                    {project.summaryRuns
                      ? project.summaryRuns.map((run, runIndex) => {
                          if (run.emphasis === 'bold') {
                            return (
                              <strong
                                key={runIndex}
                                className="font-semibold text-[var(--ink)]"
                              >
                                {run.text}
                              </strong>
                            );
                          }
                          if (run.emphasis === 'italic') {
                            return (
                              <em
                                key={runIndex}
                                className="italic text-[var(--ink)]"
                              >
                                {run.text}
                              </em>
                            );
                          }
                          return (
                            <span key={runIndex}>{run.text}</span>
                          );
                        })
                      : project.description}
                  </p>

                  <div className="mt-7 space-y-5 border-t border-[var(--border)] pt-5">
                    <p className="font-mono text-xs leading-relaxed text-[var(--ink-subtle)]">
                      {project.stackLine}
                    </p>

                    <div className="flex flex-wrap items-center justify-between gap-4 text-xs">
                      <button
                        type="button"
                        onClick={() => onSelectProject(project)}
                        className="group/btn inline-flex items-center gap-1.5 font-semibold text-[var(--ink)] transition-colors duration-300 ease-out hover:text-[#9CA3AF] focus:outline-none"
                      >
                        <span>Explore Case Study</span>
                        <ArrowUpRight
                          size={14}
                          strokeWidth={1.9}
                          className="transition-transform duration-300 ease-out group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5"
                        />
                      </button>

                      <div className="flex items-center gap-5">
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group/link inline-flex items-center gap-1 font-medium text-[var(--ink-muted)] transition-colors duration-300 ease-out hover:text-[#9CA3AF]"
                        >
                          <span>GitHub</span>
                          <ArrowUpRight
                            size={13}
                            strokeWidth={1.75}
                            className="transition-transform duration-300 ease-out group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5"
                          />
                        </a>

                        {project.live && (
                          <motion.a
                            href={project.live}
                            target="_blank"
                            rel="noopener noreferrer"
                            whileTap={{ scale: 0.97 }}
                            className="group/link inline-flex items-center gap-1 font-semibold text-[var(--ink)] transition-colors duration-300 ease-out hover:text-[#9CA3AF]"
                          >
                            <span>Live</span>
                            <ArrowUpRight
                              size={13}
                              strokeWidth={2}
                              className="transition-transform duration-300 ease-out group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5"
                            />
                          </motion.a>
                        )}
                      </div>
                    </div>
                  </div>
                </div>

                <div
                  className={`flex items-center justify-center lg:col-span-7 order-1 ${
                    detailsFirst ? 'lg:order-2 lg:justify-end' : 'lg:order-1 lg:justify-start'
                  }`}
                >
                  {coverImage && (
                    <MonitorPreview
                      src={coverImage}
                      alt={`${project.title} interface preview`}
                    />
                  )}
                </div>
              </motion.article>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}

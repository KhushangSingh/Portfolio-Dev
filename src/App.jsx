import { useEffect, useState } from 'react';
import { flushSync } from 'react-dom';
import {
  LayoutGroup,
  MotionConfig,
  motion,
  useScroll,
  useSpring
} from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import Navbar from './components/Navbar';
import { LINE_EASE, MorphButton, RevealLine } from './components/MotionPrimitives';
import ProjectsSection from './components/ProjectsSection';
import AboutSection from './components/AboutSection';
import SkillsSection from './components/SkillsSection';
import GitHubActivityCanvas from './components/GitHubActivityCanvas';
import ExperienceSection from './components/ExperienceSection';
import CredentialsSection from './components/CredentialsSection';
import FooterContact from './components/FooterContact';
import DetailModal from './components/DetailModal';
import { PROFILE } from './data/portfolioData';

function getInitialTheme() {
  if (typeof window === 'undefined') return 'light';
  const stored = window.localStorage.getItem('ks-theme');
  return stored === 'dark' ? 'dark' : 'light';
}

export default function App() {
  const [theme, setTheme] = useState(getInitialTheme);
  const [modalSelection, setModalSelection] = useState(null);

  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 260,
    damping: 30,
    restDelta: 0.001
  });

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
    window.localStorage.setItem('ks-theme', theme);
  }, [theme]);

  useEffect(() => {
    const preventImageTransfer = (event) => {
      if (event.target instanceof HTMLImageElement) {
        event.preventDefault();
      }
    };
    document.addEventListener('dragstart', preventImageTransfer);
    document.addEventListener('contextmenu', preventImageTransfer);
    return () => {
      document.removeEventListener('dragstart', preventImageTransfer);
      document.removeEventListener('contextmenu', preventImageTransfer);
    };
  }, []);

  const toggleTheme = (event) => {
    const nextTheme = theme === 'dark' ? 'light' : 'dark';
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (
      prefersReduced ||
      typeof document === 'undefined' ||
      typeof document.startViewTransition !== 'function'
    ) {
      setTheme(nextTheme);
      return;
    }

    const rect = event?.currentTarget?.getBoundingClientRect?.();
    const x = rect ? rect.left + rect.width / 2 : window.innerWidth;
    const y = rect ? rect.top + rect.height / 2 : 0;
    const endRadius = Math.hypot(
      Math.max(x, window.innerWidth - x),
      Math.max(y, window.innerHeight - y)
    );

    const transition = document.startViewTransition(() => {
      flushSync(() => {
        setTheme(nextTheme);
      });
      document.documentElement.classList.toggle('dark', nextTheme === 'dark');
    });

    transition.ready.then(() => {
      document.documentElement.animate(
        {
          clipPath: [
            `circle(0px at ${x}px ${y}px)`,
            `circle(${endRadius}px at ${x}px ${y}px)`
          ]
        },
        {
          duration: 680,
          easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
          pseudoElement: '::view-transition-new(root)'
        }
      );
    });
  };

  return (
    <MotionConfig reducedMotion="user">
      <LayoutGroup>
        <div id="overview" className="min-h-screen bg-[var(--bg)] text-[var(--ink)] antialiased">
          <motion.div
            style={{ scaleX: smoothProgress }}
            className="fixed top-0 right-0 left-0 z-50 h-[2px] origin-left bg-[#9CA3AF]"
            aria-hidden="true"
          />

          <Navbar theme={theme} onToggleTheme={toggleTheme} />

          <main>
            <section className="mx-auto flex min-h-[calc(100svh-3.75rem)] w-full max-w-[1520px] flex-col justify-between px-6 pt-16 pb-5 sm:px-12 sm:pt-24 sm:pb-6 lg:max-h-[960px] lg:px-20 lg:pt-28 lg:pb-7 xl:px-24">
              <div className="my-auto w-full pt-8 pb-4 sm:pt-12 lg:pt-16">
                <h1 className="text-5xl leading-[0.9] font-extrabold tracking-[-0.03em] text-[var(--ink)] uppercase sm:text-7xl lg:text-[6.25rem] xl:text-[7.5rem]">
                  <RevealLine delay={0.04} padClass="py-[0.02em]">
                    Software
                  </RevealLine>
                  <RevealLine delay={0.12} padClass="py-[0.02em]" className="text-[#9CA3AF]">
                    Developer
                  </RevealLine>
                </h1>

                <div className="mt-7 grid grid-cols-1 items-end gap-8 lg:grid-cols-12 lg:gap-12">
                  <div className="space-y-0.5 text-sm leading-relaxed text-[var(--ink-muted)] sm:text-[15px] lg:col-span-7">
                    <p>
                      <RevealLine delay={0.22}>
                        Building scalable web applications, open-source developer tools and
                        AI-integrated products
                      </RevealLine>
                    </p>
                    <p>
                      <RevealLine delay={0.31}>
                        with UI/UX systems and product craftsmanship across architecture and
                        interface.
                      </RevealLine>
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-4 lg:col-span-5 lg:translate-y-2 lg:justify-end">
                    <MorphButton href="#projects" variant="accent" textFrom="below" delay={0.42}>
                      View Projects
                    </MorphButton>

                    <MorphButton
                      href={PROFILE.resumeUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      variant="white"
                      textFrom="above"
                      delay={0.54}
                    >
                      <span>Resume</span>
                      <ArrowUpRight
                        size={16}
                        strokeWidth={2}
                        className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      />
                    </MorphButton>
                  </div>
                </div>
              </div>

              <div className="mt-14 flex w-full justify-start overflow-hidden lg:justify-end">
                <motion.div
                  initial={{ y: '115%' }}
                  animate={{ y: '0%' }}
                  transition={{ duration: 0.6, delay: 0.9, ease: LINE_EASE }}
                  className="flex flex-wrap items-center gap-x-5 gap-y-2 py-1 text-sm font-medium text-[var(--ink-subtle)] lg:justify-end"
                >
                  <a
                    href={PROFILE.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="transition-colors duration-300 ease-out hover:text-[var(--ink)]"
                  >
                    GitHub
                  </a>
                  <span aria-hidden="true">·</span>
                  <a
                    href={PROFILE.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="transition-colors duration-300 ease-out hover:text-[var(--ink)]"
                  >
                    LinkedIn
                  </a>
                  <span aria-hidden="true">·</span>
                  <a
                    href={PROFILE.leetcodeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="transition-colors duration-300 ease-out hover:text-[var(--ink)]"
                  >
                    LeetCode
                  </a>
                  <span aria-hidden="true">·</span>
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="transition-colors duration-300 ease-out hover:text-[var(--ink)]"
                  >
                    {PROFILE.email}
                  </a>
                </motion.div>
              </div>
            </section>

            <ProjectsSection
              selectedProjectId={
                modalSelection?.type === 'project' ? modalSelection.item.id : null
              }
              onSelectProject={(item) => setModalSelection({ type: 'project', item })}
            />
            <SkillsSection />
            <GitHubActivityCanvas theme={theme} />
            <CredentialsSection
              selectedCredentialId={
                modalSelection?.type === 'credential' ? modalSelection.item.id : null
              }
              onSelectCredential={(item) => setModalSelection({ type: 'credential', item })}
            />
            <ExperienceSection />
            <AboutSection />
          </main>

          <FooterContact />

          <DetailModal
            selection={modalSelection}
            onClose={() => setModalSelection(null)}
          />
        </div>
      </LayoutGroup>
    </MotionConfig>
  );
}

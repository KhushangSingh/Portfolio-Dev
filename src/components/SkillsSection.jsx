import { motion } from 'framer-motion';
import {
  siDotnet,
  siExpress,
  siFigma,
  siFramer,
  siGit,
  siGooglechrome,
  siJavascript,
  siMongodb,
  siMysql,
  siNextdotjs,
  siNodedotjs,
  siOpenjdk,
  siPython,
  siReact,
  siRender,
  siSocketdotio,
  siTailwindcss,
  siTypescript,
  siVercel
} from 'simple-icons';
import { ArrowLeftRight, Blocks, Database, LayoutGrid, PenTool } from 'lucide-react';
import { TECHNICAL_SKILLS } from '../data/portfolioData';
import { LINE_EASE, RevealLine } from './MotionPrimitives';

const BRAND_ICONS = {
  typescript: { icon: siTypescript },
  javascript: { icon: siJavascript },
  java: { icon: siOpenjdk },
  python: { icon: siPython },
  react: { icon: siReact },
  nextjs: { icon: siNextdotjs, mono: true },
  tailwind: { icon: siTailwindcss },
  framer: { icon: siFramer, mono: true },
  figma: { icon: siFigma },
  nodejs: { icon: siNodedotjs },
  express: { icon: siExpress, mono: true },
  socketio: { icon: siSocketdotio, mono: true },
  mongodb: { icon: siMongodb },
  mysql: { icon: siMysql },
  dotnet: { icon: siDotnet },
  git: { icon: siGit },
  vercel: { icon: siVercel, mono: true },
  render: { icon: siRender, mono: true },
  chrome: { icon: siGooglechrome }
};

const FALLBACK_ICONS = {
  sql: Database,
  rest: ArrowLeftRight,
  components: Blocks,
  'design-systems': LayoutGrid,
  prototyping: PenTool
};

function SkillIcon({ id }) {
  if (id === 'aws') {
    return (
      <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" aria-hidden="true">
        <path
          fill="#FF9900"
          d="M18.9 16.3c-2.2 1.6-5.3 2.5-8 2.5-3.8 0-7.2-1.4-9.8-3.7-.2-.2 0-.4.2-.3 2.8 1.6 6.2 2.6 9.8 2.6 2.4 0 5-.5 7.4-1.5.4-.2.7.2.4.4zm.9-1c-.3-.4-1.8-.2-2.5-.1-.2 0-.2-.2 0-.3 1.2-.9 3.3-.6 3.5-.3.2.3-.1 2.4-1.2 3.4-.2.2-.3.1-.3-.1.3-.7.8-2.2.5-2.6z"
        />
        <path
          fill="currentColor"
          d="M7.6 10.7c0 .5.1.9.2 1.2.1.3.3.6.5.8.1.1.1.2 0 .3l-.7.5c-.1.1-.2.1-.3 0-.3-.3-.5-.6-.6-.9l-.3-.7c-.8 1-1.9 1.5-3.2 1.5-.9 0-1.6-.3-2.2-.8-.6-.5-.9-1.2-.9-2.1 0-.9.3-1.7 1-2.2.6-.5 1.5-.8 2.7-.8.4 0 .8 0 1.2.1.4.1.8.2 1.3.3V7.1c0-.8-.2-1.3-.5-1.6-.3-.3-.9-.5-1.7-.5-.4 0-.8.1-1.2.2-.4.1-.8.2-1.2.4-.2.1-.3.1-.4.1s-.2-.1-.2-.3v-.6c0-.2 0-.3.1-.4.1-.1.2-.2.4-.3.4-.2.9-.4 1.4-.5.6-.1 1.1-.2 1.7-.2 1.3 0 2.2.3 2.9.9.6.6.9 1.5.9 2.7v3.7zm-4 1.4c.4 0 .8-.1 1.2-.2.4-.2.8-.4 1.1-.8.2-.2.3-.5.4-.8.1-.3.1-.7.1-1.1v-.5c-.4-.1-.7-.2-1.1-.2-.4-.1-.7-.1-1.1-.1-.7 0-1.3.1-1.6.4-.4.3-.5.7-.5 1.2 0 .5.1.9.4 1.2.3.3.6.4 1.1.4zm7.7 1c-.2 0-.3 0-.4-.1-.1-.1-.2-.2-.2-.4L8.5 5.3c-.1-.2-.1-.4-.1-.5 0-.2.1-.3.3-.3h1c.2 0 .3 0 .4.1.1.1.1.2.2.4l1.6 6.2 1.5-6.2c.1-.2.1-.3.2-.4.1-.1.2-.1.4-.1h.8c.2 0 .3 0 .4.1.1.1.1.2.2.4L17 11.3l1.6-6.3c.1-.2.1-.3.2-.4.1-.1.2-.1.4-.1h1c.2 0 .3.1.3.3 0 .1 0 .2 0 .3l-.1.3-2.3 7.3c-.1.2-.1.3-.2.4-.1.1-.2.1-.4.1h-.9c-.2 0-.3 0-.4-.1-.1-.1-.1-.2-.2-.4l-1.5-6-1.4 6c-.1.2-.1.3-.2.4-.1.1-.2.1-.4.1h-1zm10.2.3c-.6 0-1.1-.1-1.6-.2-.5-.1-.9-.3-1.2-.4-.2-.1-.3-.2-.3-.3 0-.1-.1-.2-.1-.4v-.6c0-.2.1-.3.3-.3.1 0 .2 0 .3.1.3.1.6.2.9.3.4.1.9.2 1.3.2.7 0 1.2-.1 1.6-.4.4-.2.5-.6.5-1 0-.3-.1-.6-.3-.8-.2-.2-.6-.4-1.1-.5l-1.6-.5c-.8-.3-1.4-.6-1.7-1.1-.4-.4-.5-1-.5-1.5 0-.5.1-.9.3-1.3.2-.4.5-.7.9-.9.4-.3.8-.4 1.2-.6.5-.1 1-.2 1.5-.2.3 0 .5 0 .8.1.3 0 .5.1.8.1.2.1.4.1.6.2.2.1.4.1.5.2.1.1.2.2.3.3.1.1.1.2.1.4v.5c0 .2-.1.3-.3.3-.1 0-.2 0-.4-.1-.6-.3-1.3-.4-2-.4-.6 0-1.1.1-1.5.3-.3.2-.5.5-.5.9 0 .3.1.6.3.8.2.2.7.4 1.3.6l1.5.5c.8.2 1.3.6 1.7 1 .3.4.5.9.5 1.5 0 .5-.1.9-.3 1.3-.2.4-.5.7-.9 1-.4.3-.8.5-1.3.6-.5.2-1 .2-1.6.2z"
        />
      </svg>
    );
  }

  if (id === 'vscode') {
    return (
      <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" aria-hidden="true">
        <path
          fill="#007ACC"
          d="M23.15 2.587L18.21.21a1.494 1.494 0 0 0-1.705.29l-9.46 8.63-4.12-3.128a.999.999 0 0 0-1.276.057L.327 7.261A1 1 0 0 0 .326 8.74L3.899 12 .326 15.26a1 1 0 0 0 .001 1.479L1.65 17.94a.999.999 0 0 0 1.276.057l4.12-3.128 9.46 8.63a1.492 1.492 0 0 0 1.704.29l4.942-2.377A1.5 1.5 0 0 0 24 20.06V3.939a1.5 1.5 0 0 0-.85-1.352zm-5.146 14.861L10.826 12l7.178-5.448v10.896z"
        />
      </svg>
    );
  }

  const brand = BRAND_ICONS[id];
  if (brand) {
    const { icon, mono } = brand;
    return (
      <svg
        viewBox="0 0 24 24"
        className={`h-4 w-4 shrink-0 ${mono ? 'text-[var(--ink)]' : ''}`}
        aria-hidden="true"
      >
        <path fill={mono ? 'currentColor' : `#${icon.hex}`} d={icon.path} />
      </svg>
    );
  }

  const Fallback = FALLBACK_ICONS[id] || Blocks;
  return <Fallback size={15} strokeWidth={1.75} className="shrink-0 text-[var(--ink-subtle)]" />;
}

export default function SkillsSection() {
  return (
    <section id="skills" className="mx-auto w-full max-w-[1800px] px-5 py-16 sm:px-8 sm:py-20 lg:px-12">
      <div className="mb-8 border-b border-[var(--border)] pb-4">
        <h2 className="text-2xl font-bold tracking-tight text-[var(--ink)] sm:text-3xl">
          <RevealLine inView duration={0.62}>
            Skills &amp; Tech Stack
          </RevealLine>
        </h2>
      </div>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-6">
        {TECHNICAL_SKILLS.map((group, idx) => (
          <motion.div
            key={group.id}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.45, delay: idx * 0.05, ease: LINE_EASE }}
            className={`rounded-xl border border-[var(--border)] bg-[var(--surface)] p-6 ${group.span}`}
          >
            <div className="flex items-baseline justify-between gap-4 border-b border-[var(--border)] pb-3.5">
              <h3 className="text-base font-bold tracking-tight text-[var(--ink)]">
                <RevealLine inView delay={idx * 0.04} duration={0.5}>
                  {group.label}
                </RevealLine>
              </h3>
              <span className="font-mono text-[11px] text-[var(--ink-subtle)] tabular-nums">
                {String(group.items.length).padStart(2, '0')}
              </span>
            </div>

            <div className="mt-4 flex flex-wrap gap-2.5">
              {group.items.map((skill, skillIdx) => (
                <motion.div
                  key={skill.id}
                  initial={{ opacity: 0, scale: 0.92, y: 8 }}
                  whileInView={{ opacity: 1, scale: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  whileHover={{ y: -2 }}
                  transition={{
                    duration: 0.3,
                    delay: idx * 0.04 + skillIdx * 0.03,
                    ease: LINE_EASE
                  }}
                  className="inline-flex items-center gap-2.5 rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3 py-2 text-xs font-medium text-[var(--ink)] transition-colors duration-200 hover:border-[var(--ink-subtle)]"
                >
                  <SkillIcon id={skill.id} />
                  <span>{skill.name}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

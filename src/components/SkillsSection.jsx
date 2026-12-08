import { motion } from 'framer-motion';
import {
  siClaude,
  siCloudflare,
  siDotnet,
  siExpress,
  siFramer,
  siGit,
  siGooglecloud,
  siJavascript,
  siMongodb,
  siMysql,
  siNextdotjs,
  siNodedotjs,
  siPostgresql,
  siPostman,
  siPython,
  siReact,
  siRender,
  siSocketdotio,
  siSupabase,
  siTailwindcss,
  siTypescript,
  siVercel
} from 'simple-icons';
import { ArrowLeftRight, Blocks, LayoutGrid, PenTool } from 'lucide-react';
import { TECHNICAL_SKILLS } from '../data/portfolioData';
import { LINE_EASE, RevealLine, SectionHeading } from './MotionPrimitives';

const BRAND_ICONS = {
  typescript: { icon: siTypescript },
  javascript: { icon: siJavascript },
  python: { icon: siPython },
  react: { icon: siReact },
  nextjs: { icon: siNextdotjs, mono: true },
  tailwind: { icon: siTailwindcss },
  framer: { icon: siFramer, mono: true },
  nodejs: { icon: siNodedotjs },
  express: { icon: siExpress, mono: true },
  socketio: { icon: siSocketdotio, mono: true },
  mongodb: { icon: siMongodb },
  mysql: { icon: siMysql },
  postgresql: { icon: siPostgresql },
  dotnet: { icon: siDotnet },
  git: { icon: siGit },
  postman: { icon: siPostman },
  gcloud: { icon: siGooglecloud },
  supabase: { icon: siSupabase },
  cloudflare: { icon: siCloudflare },
  vercel: { icon: siVercel, mono: true },
  render: { icon: siRender, mono: true },
  claude: { icon: siClaude }
};

const FALLBACK_ICONS = {
  rest: ArrowLeftRight,
  components: Blocks,
  'design-systems': LayoutGrid,
  prototyping: PenTool
};

function SkillIcon({ id }) {
  if (id === 'java') {
    return (
      <svg viewBox="0 0 24 24" className="h-4.5 w-4.5 shrink-0" aria-hidden="true">
        <path
          fill="#EA2D2E"
          d="M12.3 1.4c.5 1.8-1.9 2.6-2.7 3.9-.6 1 .2 2.1 1.4 3-.9-.5-2.6-1.6-1.9-3.1.6-1.3 2.7-2.2 3.2-3.8zm2.3 2.1c.2 1.2-1.2 1.9-1.7 2.8-.4.8.1 1.5.9 2.1-.7-.3-1.8-1-1.3-2.2.4-.9 1.7-1.6 2.1-2.7z"
        />
        <path
          fill="#5382A1"
          d="M8.6 10.7h7.3c.4 0 .7.3.7.7v2.4c0 2.2-1.6 4-3.7 4-2.1 0-3.7-1.8-3.7-4v-2.4c0-.4.3-.7.7-.7zm8.2.9h1.3c1 0 1.8.7 1.8 1.6s-.8 1.6-1.8 1.6h-1.3v-3.2zm0 1v1.2h1.2c.4 0 .7-.3.7-.6s-.3-.6-.7-.6h-1.2zm-10.3 6.2c3.8.9 8.7.9 12.1 0 .5-.1.9.3.4.6-2.1 1.1-8.5 1.4-12.6.2-.5-.2-.4-.9.1-.8zm-1.4 2c4.4 1.2 10.6 1.2 14.5-.1.5-.2.9.3.3.6-2.8 1.4-11.2 1.6-15.1.1-.4-.2-.2-.8.3-.6z"
        />
      </svg>
    );
  }

  if (id === 'figma') {
    return (
      <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" aria-hidden="true">
        <path fill="#0ACF83" d="M8.5 22a3.5 3.5 0 0 0 3.5-3.5V15H8.5a3.5 3.5 0 0 0 0 7z" />
        <path fill="#A259FF" d="M5 11.5A3.5 3.5 0 0 1 8.5 8H12v7H8.5A3.5 3.5 0 0 1 5 11.5z" />
        <path fill="#F24E1E" d="M5 4.5A3.5 3.5 0 0 1 8.5 1H12v7H8.5A3.5 3.5 0 0 1 5 4.5z" />
        <path fill="#FF7262" d="M12 1h3.5a3.5 3.5 0 1 1 0 7H12V1z" />
        <path fill="#1ABCFE" d="M19 11.5a3.5 3.5 0 1 1-7 0 3.5 3.5 0 0 1 7 0z" />
      </svg>
    );
  }

  if (id === 'playwright') {
    return (
      <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" aria-hidden="true">
        <path
          fill="#E2574C"
          d="M2.2 4.5c0-.6.5-1.1 1.1-1l6.4 1c.6.1 1 .6 1 1.2v5.8c0 2.7-1.9 5-4.3 5-2.4 0-4.2-2.3-4.2-5V4.5zm2.1 4.1c0 .5.4.9.9.9s.9-.4.9-.9-.4-.9-.9-.9-.9.4-.9.9zm3.4.5c0 .5.4.9.9.9s.9-.4.9-.9-.4-.9-.9-.9-.9.4-.9.9zm-3 3.1c.6.9 1.6 1.4 2.7 1.2 1-.2 1.7-.9 2-1.8l-4.7.6z"
        />
        <path
          fill="#2EAD33"
          d="M11.8 6.7c0-.7.6-1.3 1.3-1.2l7.6 1.2c.7.1 1.2.7 1.2 1.4v6.7c0 3.2-2.3 5.9-5.1 5.9-2.8 0-5-2.7-5-5.9V6.7zm2.5 4.7c0 .6.5 1.1 1.1 1.1s1.1-.5 1.1-1.1-.5-1.1-1.1-1.1-1.1.5-1.1 1.1zm4 .6c0 .6.5 1.1 1.1 1.1s1.1-.5 1.1-1.1-.5-1.1-1.1-1.1-1.1.5-1.1 1.1zm-3.6 3.5c.8 1.2 2 1.8 3.3 1.5 1.2-.2 2.1-1.1 2.4-2.2l-5.7.7z"
        />
      </svg>
    );
  }

  if (id === 'antigravity') {
    return (
      <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" aria-hidden="true">
        <path
          fill="#4285F4"
          d="M12 2.2L4.2 21h3.1l1.7-4.3h6l1.7 4.3h3.1L12 2.2zm-1.9 11.7L12 8.7l1.9 5.2h-3.8z"
        />
      </svg>
    );
  }

  if (id === 'codex') {
    return (
      <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0 text-[#09090B] dark:text-white" aria-hidden="true">
        <path
          fill="currentColor"
          d="M22.28 9.82a5.98 5.98 0 0 0-.51-4.91 6.05 6.05 0 0 0-6.51-2.9A6.07 6.07 0 0 0 4.98 4.18a5.98 5.98 0 0 0-4 2.9 6.05 6.05 0 0 0 .74 7.1 5.98 5.98 0 0 0 .51 4.91 6.05 6.05 0 0 0 6.51 2.9 5.98 5.98 0 0 0 4.5 2.01 6.06 6.06 0 0 0 5.77-4.21 5.99 5.99 0 0 0 4-2.9 6.06 6.06 0 0 0-.73-7.07zM13.26 22.43a4.48 4.48 0 0 1-2.88-1.04l.14-.08 4.78-2.76a.79.79 0 0 0 .39-.68v-6.74l2.02 1.17a.07.07 0 0 1 .04.05v5.58a4.5 4.5 0 0 1-4.49 4.5zm-9.66-4.13a4.47 4.47 0 0 1-.54-3.01l.14.08 4.78 2.76a.77.77 0 0 0 .78 0l5.84-3.37v2.33a.08.08 0 0 1-.03.06l-4.83 2.79a4.5 4.5 0 0 1-6.14-1.64zM2.34 7.9a4.49 4.49 0 0 1 2.37-1.97V11.6a.77.77 0 0 0 .39.68l5.81 3.35-2.02 1.17a.08.08 0 0 1-.07 0l-4.83-2.79A4.5 4.5 0 0 1 2.34 7.9zm16.6 3.85L13.1 8.36l2.02-1.16a.08.08 0 0 1 .07 0l4.83 2.79a4.49 4.49 0 0 1-.68 8.1v-5.67a.79.79 0 0 0-.4-.67zm2.01-3.02l-.14-.09-4.77-2.78a.78.78 0 0 0-.79 0L9.41 9.23V6.9a.07.07 0 0 1 .03-.06l4.83-2.79a4.5 4.5 0 0 1 6.68 4.66zM8.31 12.86l-2.02-1.16a.08.08 0 0 1-.04-.06V6.07a4.5 4.5 0 0 1 7.38-3.45l-.14.08-4.78 2.76a.79.79 0 0 0-.39.68zm1.1-2.37l2.6-1.5 2.6 1.5v3l-2.6 1.5-2.6-1.5z"
        />
      </svg>
    );
  }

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
        className={`h-4 w-4 shrink-0 ${mono ? 'text-[#09090B] dark:text-white' : ''}`}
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
    <section id="skills" className="mx-auto w-full max-w-[1520px] px-6 py-16 sm:px-12 sm:py-20 lg:px-20 xl:px-24">
      <div className="mb-8">
        <SectionHeading>Skills &amp; Tech Stack</SectionHeading>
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
                  transition={{
                    duration: 0.3,
                    delay: idx * 0.04 + skillIdx * 0.03,
                    ease: LINE_EASE
                  }}
                  className="inline-flex items-center gap-2.5 rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3 py-2 text-xs font-medium text-[var(--ink)]"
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

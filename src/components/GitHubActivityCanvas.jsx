import { useEffect, useMemo, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { RotateCcw } from 'lucide-react';
import githubData from '../data/github.json';
import { PROFILE } from '../data/portfolioData';
import { buildCalendarModel } from '../utils/githubCalendar';
import { RevealLine, SectionHeading } from './MotionPrimitives';

const LIGHT_RAMP = ['#EBEDF0', '#9BE9A8', '#40C463', '#30A14E', '#216E39'];
const DARK_RAMP = ['#161B22', '#0E4429', '#006D32', '#26A641', '#39D353'];

const VIZ_MODES = [
  { id: 'grid', label: 'Grid' },
  { id: 'skyline', label: 'Skyline' }
];

const clamp = (v, min = 0, max = 1) => Math.max(min, Math.min(max, v));

const easeBack = (x) => {
  const c1 = 1.70158;
  const c3 = c1 + 1;
  return 1 + c3 * Math.pow(x - 1, 3) + c1 * Math.pow(x - 1, 2);
};

function hexToRgb(hex) {
  const clean = hex.replace('#', '');
  const n = parseInt(clean, 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

function mixHex(a, b, t) {
  const [ar, ag, ab] = hexToRgb(a);
  const [br, bg, bb] = hexToRgb(b);
  const k = clamp(t);
  return `rgb(${Math.round(ar + (br - ar) * k)}, ${Math.round(ag + (bg - ag) * k)}, ${Math.round(ab + (bb - ab) * k)})`;
}

export default function GitHubActivityCanvas({ theme = 'light' }) {
  const wrapRef = useRef(null);
  const canvasRef = useRef(null);
  const gridHitCacheRef = useRef({ ox: 0, oy: 0, pitch: 1, size: 1, cols: 53 });
  const animStartRef = useRef(0);
  const completedRef = useRef(false);

  const [mode, setMode] = useState('grid');
  const [isVisible, setIsVisible] = useState(false);
  const [runKey, setRunKey] = useState(0);
  const [hoverInfo, setHoverInfo] = useState(null);

  const calendar = useMemo(() => buildCalendarModel(githubData), []);

  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return undefined;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsVisible(true);
      },
      { threshold: 0.3 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    animStartRef.current = performance.now();
    completedRef.current = false;
  }, [mode, runKey, isVisible]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || !isVisible) return undefined;

    const isDark = theme === 'dark';
    const ramp = isDark ? DARK_RAMP : LIGHT_RAMP;
    const inkColor = isDark ? '#F4F4F5' : '#09090B';
    const accentStroke = isDark ? '#39D353' : '#216E39';

    const reduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let rafId = 0;

    const draw = (now) => {
      const rect = canvas.getBoundingClientRect();
      if (!rect.width || !rect.height) {
        rafId = requestAnimationFrame(draw);
        return;
      }

      const dpr = Math.min(2, window.devicePixelRatio || 1);
      const targetW = Math.round(rect.width * dpr);
      const targetH = Math.round(rect.height * dpr);
      if (canvas.width !== targetW || canvas.height !== targetH) {
        canvas.width = targetW;
        canvas.height = targetH;
      }

      const ctx = canvas.getContext('2d');
      ctx.save();
      ctx.scale(dpr, dpr);

      const w = rect.width;
      const h = rect.height;
      const t = reduced || completedRef.current ? 100000 : now - animStartRef.current;

      ctx.clearRect(0, 0, w, h);

      if (mode === 'grid') {
        const padX = 6;
        const availW = w - padX * 2;
        const pitchX = Math.max(5, availW / calendar.cols);
        const pitchY = Math.max(8, Math.min(Math.floor(pitchX + 1), Math.floor((h - 6) / 7)));
        const size = Math.max(4, Math.min(Math.floor(pitchX - 3), pitchY - 3, 15));
        const ox = Math.floor((w - calendar.cols * pitchX) / 2);
        const oy = Math.floor((h - 7 * pitchY) / 2);

        gridHitCacheRef.current = { ox, oy, pitchX, pitchY, size, cols: calendar.cols };

        calendar.cells.forEach((cell) => {
          const delay = (cell.col + cell.row * 1.4) * 14;
          const p = clamp((t - delay) / 360);
          if (p <= 0) return;

          const s = p < 1 ? size * clamp(0.25 + 0.75 * easeBack(p), 0, 1.12) : size;
          const x = ox + cell.col * pitchX + (pitchX - s) / 2;
          const y = oy + cell.row * pitchY + (pitchY - s) / 2;
          const baseColor = ramp[cell.level];
          ctx.fillStyle =
            p < 0.85 && cell.level > 0 ? mixHex(ramp[4], baseColor, p / 0.85) : baseColor;
          ctx.beginPath();
          ctx.roundRect(x, y, s, s, 2);
          ctx.fill();
        });
      } else if (mode === 'skyline') {
        const topHeadroom = 32;
        const skewStep = 5;
        const skewSpan = 6 * skewStep;
        const pitchX = Math.max(6, (w - 20 - skewSpan) / calendar.cols);
        const pitchY = Math.max(4, Math.min(6, (h - topHeadroom - 18) / 7));
        const barW = Math.max(4, Math.min(pitchX * 0.72, 12));
        const baseOx = Math.floor((w - (calendar.cols * pitchX + skewSpan)) / 2);
        const baseOy = h - 8;
        const maxBarH = Math.max(40, baseOy - 6 * pitchY - topHeadroom);
        const zeroBar = isDark ? '#161B22' : '#EBEDF0';
        const shadowMix = isDark ? '#0A0B0D' : '#A1A1AA';

        for (let row = 0; row < 7; row += 1) {
          for (let col = 0; col < calendar.cols; col += 1) {
            const cell = calendar.cells.find((c) => c.col === col && c.row === row);
            if (!cell) continue;

            const delay = row * 95 + col * 11;
            const p = clamp((t - delay) / 450);
            if (p <= 0) continue;

            const targetH =
              3 + Math.sqrt(cell.count) * (maxBarH / Math.sqrt(Math.max(1, calendar.peakCell.count)));
            const barH = targetH * clamp(easeBack(p), 0, 1.05);

            const sx = baseOx + col * pitchX + (6 - row) * skewStep;
            const sy = baseOy - (6 - row) * pitchY;

            const depthDx = 4;
            const depthDy = -3.2;

            const frontCol = cell.level === 0 ? zeroBar : ramp[cell.level];
            const sideCol = mixHex(frontCol, shadowMix, 0.42);
            const topCol = mixHex(frontCol, '#ffffff', isDark ? 0.2 : 0.35);

            ctx.fillStyle = frontCol;
            ctx.fillRect(sx, sy - barH, barW, barH);

            ctx.fillStyle = sideCol;
            ctx.beginPath();
            ctx.moveTo(sx + barW, sy - barH);
            ctx.lineTo(sx + barW + depthDx, sy - barH + depthDy);
            ctx.lineTo(sx + barW + depthDx, sy + depthDy);
            ctx.lineTo(sx + barW, sy);
            ctx.closePath();
            ctx.fill();

            ctx.fillStyle = topCol;
            ctx.beginPath();
            ctx.moveTo(sx, sy - barH);
            ctx.lineTo(sx + depthDx, sy - barH + depthDy);
            ctx.lineTo(sx + barW + depthDx, sy - barH + depthDy);
            ctx.lineTo(sx + barW, sy - barH);
            ctx.closePath();
            ctx.fill();
          }
        }

        const leaderP = clamp((t - 1100) / 420);
        if (leaderP > 0 && calendar.peakCell.count > 0) {
          const pk = calendar.peakCell;
          const pkBarH = 3 + maxBarH;
          const sx = baseOx + pk.col * pitchX + (6 - pk.row) * skewStep + barW * 0.5;
          const barTopY = baseOy - (6 - pk.row) * pitchY - pkBarH;
          const elbowY = Math.max(18, barTopY - 8);
          const flipLeft = pk.col > calendar.cols * 0.65;
          const label = `Peak: ${pk.count} on ${pk.date}`;
          ctx.globalAlpha = leaderP;
          ctx.strokeStyle = accentStroke;
          ctx.lineWidth = 1.2;
          ctx.font = '600 11px "Inter", sans-serif';
          const textW = ctx.measureText(label).width;
          const elbowX = flipLeft ? sx - 16 : sx + 16;
          const endX = flipLeft ? elbowX - textW - 12 : elbowX + textW + 12;

          ctx.beginPath();
          ctx.moveTo(sx, barTopY - 1);
          ctx.lineTo(elbowX, elbowY);
          ctx.lineTo(endX, elbowY);
          ctx.stroke();

          ctx.fillStyle = inkColor;
          ctx.fillText(label, flipLeft ? endX + 4 : elbowX + 6, elbowY - 5);
          ctx.globalAlpha = 1;
        }
      }

      ctx.restore();

      if (!reduced && !completedRef.current && t < 2500) {
        rafId = requestAnimationFrame(draw);
      } else {
        completedRef.current = true;
      }
    };

    rafId = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(rafId);
  }, [isVisible, mode, runKey, calendar, theme]);

  const handleCanvasMove = (e) => {
    if (mode !== 'grid') {
      if (hoverInfo) setHoverInfo(null);
      return;
    }

    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const { ox, oy, pitchX, pitchY, size } = gridHitCacheRef.current;
    const col = Math.floor((x - ox) / pitchX);
    const row = Math.floor((y - oy) / pitchY);
    const cellPadX = (pitchX - size) / 2;
    const cellPadY = (pitchY - size) / 2;

    if (
      col < 0 ||
      col >= calendar.cols ||
      row < 0 ||
      row > 6 ||
      x - (ox + col * pitchX) < cellPadX ||
      x - (ox + col * pitchX) > cellPadX + size ||
      y - (oy + row * pitchY) < cellPadY ||
      y - (oy + row * pitchY) > cellPadY + size
    ) {
      if (hoverInfo) setHoverInfo(null);
      return;
    }

    const cell = calendar.cells.find((c) => c.col === col && c.row === row);
    if (!cell) {
      if (hoverInfo) setHoverInfo(null);
      return;
    }

    setHoverInfo({
      x: clamp(x, 60, rect.width - 130),
      y: Math.max(20, y - 34),
      count: cell.count,
      date: cell.date
    });
  };

  const handleReplay = () => {
    completedRef.current = false;
    animStartRef.current = performance.now();
    setRunKey((k) => k + 1);
  };

  return (
    <section
      id="github-activity"
      ref={wrapRef}
      className="mx-auto w-full max-w-[1520px] px-6 py-12 sm:px-12 sm:py-16 lg:px-20 xl:px-24"
    >
      <div className="mb-8">
        <SectionHeading>GitHub Activity</SectionHeading>
      </div>

      <div className="relative mx-auto w-full max-w-[1060px] rounded-xl border border-[var(--border)] bg-[var(--surface)] p-5 sm:p-6">
        <div className="mb-3 flex flex-col justify-between gap-2.5 border-b border-[var(--border)] pb-3 sm:flex-row sm:items-center">
          <div className="font-mono text-xs text-[var(--ink-muted)] sm:text-sm">
            <RevealLine inView delay={0.08} duration={0.55}>
              <span>
                {calendar.total.toLocaleString()} contributions in the last year ·{' '}
                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-[var(--ink)] underline decoration-[var(--border)] underline-offset-4 transition-colors duration-300 ease-out hover:text-[#9CA3AF]"
                >
                  {PROFILE.githubHandle}
                </a>
              </span>
            </RevealLine>
          </div>

          <div className="flex items-center gap-2.5">
            <div className="inline-flex items-center gap-1 rounded-lg border border-[var(--border)] bg-[var(--bg)] p-1">
              {VIZ_MODES.map((item) => {
                const active = mode === item.id;
                return (
                  <motion.button
                    key={item.id}
                    type="button"
                    whileTap={{ scale: 0.97 }}
                    onClick={() => {
                      setMode(item.id);
                      setHoverInfo(null);
                    }}
                    className={`relative rounded-md px-3 py-1 text-xs transition-colors duration-300 ease-out ${
                      active
                        ? 'font-semibold text-[var(--bg)]'
                        : 'text-[var(--ink-subtle)] hover:text-[var(--ink)]'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="github-active-tab"
                        transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                        className="absolute inset-0 rounded-md bg-[var(--ink)]"
                        aria-hidden="true"
                      />
                    )}
                    <span className="relative z-10">{item.label}</span>
                  </motion.button>
                );
              })}
            </div>

            <motion.button
              type="button"
              onClick={handleReplay}
              aria-label="Replay GitHub activity animation"
              whileTap={{ scale: 0.97 }}
              className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--bg)] text-[var(--ink-muted)] transition-colors duration-300 ease-out hover:border-[#9CA3AF] hover:bg-[var(--surface-hover)] hover:text-[#9CA3AF]"
            >
              <RotateCcw size={14} strokeWidth={1.75} />
            </motion.button>
          </div>
        </div>

        <div className="relative">
          <canvas
            ref={canvasRef}
            onMouseMove={handleCanvasMove}
            onMouseLeave={() => setHoverInfo(null)}
            className="h-[164px] w-full sm:h-[192px]"
            aria-label="GitHub annual contribution graph"
          />

          {hoverInfo && mode === 'grid' && (
            <div
              style={{ left: hoverInfo.x, top: hoverInfo.y }}
              className="pointer-events-none absolute rounded-md border border-[var(--border)] bg-[var(--bg)] px-2.5 py-1 font-mono text-[11px] text-[var(--ink)] shadow-sm"
            >
              {hoverInfo.count} contributions · {hoverInfo.date}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

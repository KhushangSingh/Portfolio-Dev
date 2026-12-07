/**
 * Fetches Khushang Singh's real 53-week GitHub contribution calendar.
 * 1. Uses GitHub GraphQL API when GITHUB_TOKEN is available.
 * 2. Falls back to GitHub's public contributions SVG/HTML calendar endpoint
 *    so fresh real data can always be generated without secrets.
 *
 * Writes normalized data to src/data/github.json for static import at build time.
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const USERNAME = 'KhushangSingh';
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const OUT_PATH = path.resolve(__dirname, '../src/data/github.json');

const LEVEL_MAP = {
  NONE: 0,
  FIRST_QUARTILE: 1,
  SECOND_QUARTILE: 2,
  THIRD_QUARTILE: 3,
  FOURTH_QUARTILE: 4
};

function computeStreaks(dates, counts) {
  let longest = 0;
  let running = 0;
  let maxCount = 0;
  let maxDate = dates[0] || '';

  for (let i = 0; i < counts.length; i += 1) {
    const c = counts[i];
    if (c > maxCount) {
      maxCount = c;
      maxDate = dates[i] || '';
    }
    if (c > 0) {
      running += 1;
      if (running > longest) longest = running;
    } else {
      running = 0;
    }
  }

  let current = 0;
  let i = counts.length - 1;
  if (i >= 0 && counts[i] === 0) i -= 1;
  while (i >= 0 && counts[i] > 0) {
    current += 1;
    i -= 1;
  }

  return { longestStreak: longest, currentStreak: current, maxCount, maxDate };
}

async function fetchViaGraphQL(token) {
  const query = `query {
    user(login: "${USERNAME}") {
      contributionsCollection {
        contributionCalendar {
          totalContributions
          weeks {
            contributionDays {
              date
              contributionCount
              contributionLevel
            }
          }
        }
      }
    }
  }`;

  const res = await fetch('https://api.github.com/graphql', {
    method: 'POST',
    headers: {
      Authorization: `bearer ${token}`,
      'Content-Type': 'application/json',
      'User-Agent': 'Portfolio-Dev-FetchScript'
    },
    body: JSON.stringify({ query })
  });

  if (!res.ok) throw new Error(`GitHub GraphQL HTTP ${res.status}`);
  const json = await res.json();
  const cal = json?.data?.user?.contributionsCollection?.contributionCalendar;
  if (!cal?.weeks) throw new Error('Missing contributionCalendar in GraphQL payload');

  const days = cal.weeks.flatMap((w) => w.contributionDays);
  const dates = days.map((d) => d.date);
  const counts = days.map((d) => d.contributionCount);
  const levels = days.map((d) => LEVEL_MAP[d.contributionLevel] ?? 0).join('');
  const streaks = computeStreaks(dates, counts);

  return {
    username: USERNAME,
    fetchedAt: new Date().toISOString(),
    source: 'github-graphql',
    start: dates[0],
    end: dates[dates.length - 1],
    total: cal.totalContributions,
    ...streaks,
    dates,
    counts,
    levels
  };
}

async function fetchViaPublicPage() {
  const res = await fetch(`https://github.com/users/${USERNAME}/contributions`, {
    headers: { 'User-Agent': 'Portfolio-Dev-FetchScript' }
  });
  if (!res.ok) throw new Error(`GitHub public page HTTP ${res.status}`);
  const html = await res.text();

  const totalMatch = html.match(/([\d,]+)\s+contributions?\s+in\s+the\s+last\s+year/i);
  const totalHeading = totalMatch ? Number(totalMatch[1].replace(/,/g, '')) : 0;

  // Map tooltip id -> count
  const tipCountMap = new Map();
  for (const m of html.matchAll(/<tool-tip[^>]*for="([^"]+)"[^>]*>([\s\S]*?)<\/tool-tip>/g)) {
    const text = m[2].replace(/\s+/g, ' ').trim();
    const numMatch = text.match(/^(\d+)\s+contribution/i);
    tipCountMap.set(m[1], numMatch ? Number(numMatch[1]) : 0);
  }

  // Extract every day cell (date, id, level)
  const dayRecords = [];
  for (const m of html.matchAll(/<td\b[^>]*class="ContributionCalendar-day"[^>]*>/g)) {
    const tag = m[0];
    const dateM = tag.match(/data-date="(\d{4}-\d{2}-\d{2})"/);
    const levelM = tag.match(/data-level="([0-4])"/);
    const idM = tag.match(/id="([^"]+)"/);
    if (!dateM || !levelM) continue;
    const count = idM && tipCountMap.has(idM[1]) ? tipCountMap.get(idM[1]) : 0;
    dayRecords.push({
      date: dateM[1],
      level: Number(levelM[1]),
      count
    });
  }

  dayRecords.sort((a, b) => a.date.localeCompare(b.date));
  if (dayRecords.length === 0) throw new Error('No contribution day cells parsed');

  const dates = dayRecords.map((d) => d.date);
  const counts = dayRecords.map((d) => d.count);
  const levels = dayRecords.map((d) => d.level).join('');
  const sumCounts = counts.reduce((acc, c) => acc + c, 0);
  const streaks = computeStreaks(dates, counts);

  return {
    username: USERNAME,
    fetchedAt: new Date().toISOString(),
    source: 'github-public-calendar',
    start: dates[0],
    end: dates[dates.length - 1],
    total: totalHeading || sumCounts,
    ...streaks,
    dates,
    counts,
    levels
  };
}

async function main() {
  const token = process.env.GITHUB_TOKEN;
  let data;
  if (token) {
    try {
      data = await fetchViaGraphQL(token);
    } catch (err) {
      console.warn('GraphQL failed, falling back to public page:', err.message);
    }
  }
  if (!data) {
    data = await fetchViaPublicPage();
  }

  fs.mkdirSync(path.dirname(OUT_PATH), { recursive: true });
  fs.writeFileSync(OUT_PATH, JSON.stringify(data, null, 2) + '\n', 'utf8');
  console.log(
    `Saved ${data.counts.length} days for @${data.username} (total: ${data.total}, peak: ${data.maxCount} on ${data.maxDate}) -> ${OUT_PATH}`
  );
}

main().catch((err) => {
  console.error('Failed to fetch GitHub contributions:', err);
  process.exit(1);
});

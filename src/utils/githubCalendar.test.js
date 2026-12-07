import { describe, expect, it } from 'vitest';
import { buildCalendarModel } from './githubCalendar';
import githubData from '../data/github.json';

describe('buildCalendarModel', () => {
  it('computes columns, weekday rows, and peak day accurately', () => {
    const model = buildCalendarModel({
      total: 12,
      dates: ['2026-01-04', '2026-01-05', '2026-01-11'], // Jan 4 2026 is Sunday (row 0)
      counts: [2, 9, 1],
      levels: '141'
    });

    expect(model.cols).toBe(2);
    expect(model.cells[0]).toMatchObject({ col: 0, row: 0, count: 2, level: 1 });
    expect(model.cells[1]).toMatchObject({ col: 0, row: 1, count: 9, level: 4 });
    expect(model.cells[2]).toMatchObject({ col: 1, row: 0, count: 1, level: 1 });
    expect(model.peakCell.count).toBe(9);
    expect(model.peakCell.date).toBe('2026-01-05');
  });

  it('parses bundled real @KhushangSingh dataset cleanly', () => {
    const model = buildCalendarModel(githubData);
    expect(model.cells.length).toBeGreaterThan(360);
    expect(model.total).toBe(githubData.total);
    expect(model.peakCell.count).toBe(githubData.maxCount);
  });
});

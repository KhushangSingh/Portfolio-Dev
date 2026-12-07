const MS_PER_DAY = 86400000;

export function buildCalendarModel(raw) {
  const counts = raw?.counts || [];
  const dates = raw?.dates || [];
  const levels = (raw?.levels || '').split('').map(Number);

  if (!counts.length) {
    return {
      cells: [],
      cols: 0,
      peakCell: { col: 0, row: 0, count: 0, date: '' },
      total: raw?.total ?? 0
    };
  }

  const firstDate = dates[0] ? new Date(`${dates[0]}T00:00:00Z`) : new Date();
  const startPad = firstDate.getUTCDay();

  let maxCol = 0;
  const cells = counts.map((count, i) => {
    const dateStr = dates[i] || '';
    const dayOffset = dateStr
      ? Math.round((new Date(`${dateStr}T00:00:00Z`).getTime() - firstDate.getTime()) / MS_PER_DAY)
      : i;
    const slot = startPad + Math.max(0, dayOffset);
    const col = Math.floor(slot / 7);
    const row = slot % 7;
    if (col > maxCol) maxCol = col;

    return {
      index: i,
      col,
      row,
      date: dateStr,
      count,
      level: levels[i] ?? 0
    };
  });

  let peakCell = cells[0];
  for (let i = 1; i < cells.length; i += 1) {
    if (cells[i].count >= peakCell.count) peakCell = cells[i];
  }

  return {
    cells,
    cols: maxCol + 1,
    peakCell,
    total: raw?.total ?? counts.reduce((a, b) => a + b, 0)
  };
}

export interface CandlePoint {
  index: number;
  label: string;
  open: number;
  high: number;
  low: number;
  close: number;
  volume: number;
}

export function createInitialSeries(count = 30): CandlePoint[] {
  const points: CandlePoint[] = [];
  let price = 152;
  for (let i = 0; i < count; i += 1) {
    const open = price;
    const change = (Math.random() - 0.46) * 8.2;
    const close = Math.max(98, open + change);
    const high = Math.max(open, close) + Math.random() * 4.2;
    const low = Math.min(open, close) - Math.random() * 4.2;
    points.push({
      index: i,
      label: `T-${count - i}`,
      open: Number(open.toFixed(2)),
      high: Number(high.toFixed(2)),
      low: Number(low.toFixed(2)),
      close: Number(close.toFixed(2)),
      volume: Math.round(45 + Math.random() * 90),
    });
    price = close;
  }
  return points;
}

export function appendNextTick(series: CandlePoint[]): CandlePoint[] {
  const last = series[series.length - 1];
  const open = last.close;
  const delta = (Math.random() - 0.47) * 7.4;
  const close = Math.max(96, Number((open + delta).toFixed(2)));
  const high = Number((Math.max(open, close) + Math.random() * 3.6).toFixed(2));
  const low = Number((Math.min(open, close) - Math.random() * 3.6).toFixed(2));
  const next: CandlePoint = {
    index: last.index + 1,
    label: `#${last.index + 1}`,
    open,
    high,
    low,
    close,
    volume: Math.round(40 + Math.random() * 95),
  };
  return [...series.slice(1), next];
}

export function mapLinear(
  value: number,
  domainMin: number,
  domainMax: number,
  rangeMin: number,
  rangeMax: number
): number {
  if (domainMax === domainMin) return (rangeMin + rangeMax) / 2;
  const ratio = (value - domainMin) / (domainMax - domainMin);
  return rangeMin + ratio * (rangeMax - rangeMin);
}

export function buildSmoothPath(coords: Array<{ x: number; y: number }>): string {
  if (!coords.length) return '';
  if (coords.length === 1) return `M ${coords[0].x} ${coords[0].y}`;
  let path = `M ${coords[0].x} ${coords[0].y}`;
  for (let i = 1; i < coords.length; i += 1) {
    const prev = coords[i - 1];
    const curr = coords[i];
    const midX = (prev.x + curr.x) / 2;
    path += ` C ${midX} ${prev.y}, ${midX} ${curr.y}, ${curr.x} ${curr.y}`;
  }
  return path;
}

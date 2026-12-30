import React, { useMemo } from 'react';
import { buildSmoothPath, mapLinear, type CandlePoint } from '../../utils/chartMath';

export type ChartMode = 'candlestick' | 'line' | 'bar';

interface MarketChartProps {
  series: CandlePoint[];
  mode: ChartMode;
  onHover: (point: CandlePoint | null) => void;
}

const WIDTH = 920;
const HEIGHT = 300;
const MARGIN = { top: 20, right: 58, bottom: 26, left: 16 };
const INNER_W = WIDTH - MARGIN.left - MARGIN.right;
const INNER_H = HEIGHT - MARGIN.top - MARGIN.bottom;

export const MarketChart: React.FC<MarketChartProps> = ({ series, mode, onHover }) => {
  const { minY, maxY, yTicks, step, barWidth, linePath, areaPath, maxVol } = useMemo(() => {
    const low = Math.min(...series.map((p) => p.low));
    const high = Math.max(...series.map((p) => p.high));
    const pad = (high - low) * 0.14 || 6;
    const minVal = low - pad;
    const maxVal = high + pad;

    const ticks = Array.from({ length: 5 }, (_, i) => minVal + ((maxVal - minVal) * i) / 4);
    const bandStep = INNER_W / Math.max(series.length, 1);
    const bw = Math.max(6, bandStep * 0.62);

    const coords = series.map((point, i) => ({
      x: MARGIN.left + i * bandStep + bandStep / 2,
      y: MARGIN.top + mapLinear(point.close, maxVal, minVal, 0, INNER_H),
    }));

    const line = buildSmoothPath(coords);
    const lastX = coords[coords.length - 1]?.x ?? MARGIN.left;
    const firstX = coords[0]?.x ?? MARGIN.left;
    const bottomY = MARGIN.top + INNER_H;
    const area = line ? `${line} L ${lastX} ${bottomY} L ${firstX} ${bottomY} Z` : '';

    return {
      minY: minVal,
      maxY: maxVal,
      yTicks: ticks,
      step: bandStep,
      barWidth: bw,
      linePath: line,
      areaPath: area,
      maxVol: Math.max(...series.map((p) => p.volume), 1),
    };
  }, [series]);

  return (
    <svg
      viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
      className="h-auto w-full select-none"
      role="img"
      aria-label="Interactive streaming financial chart preview"
      onMouseLeave={() => onHover(null)}
    >
      <defs>
        <linearGradient id="km-chart-fill" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0%" stopColor="rgb(var(--accent-soft-rgb))" stopOpacity="0.34" />
          <stop offset="100%" stopColor="rgb(var(--accent-soft-rgb))" stopOpacity="0" />
        </linearGradient>
      </defs>

      {yTicks.map((tick, idx) => {
        const y = MARGIN.top + mapLinear(tick, maxY, minY, 0, INNER_H);
        return (
          <g key={idx}>
            <line
              x1={MARGIN.left}
              x2={MARGIN.left + INNER_W}
              y1={y}
              y2={y}
              stroke="rgb(var(--line-rgb))"
              strokeDasharray="3 5"
              strokeOpacity="0.7"
            />
            <text
              x={MARGIN.left + INNER_W + 10}
              y={y + 4}
              fill="rgb(var(--muted-rgb))"
              fontSize="10"
              fontFamily="JetBrains Mono, monospace"
            >
              ${tick.toFixed(0)}
            </text>
          </g>
        );
      })}

      {mode === 'candlestick' &&
        series.map((point, idx) => {
          const cx = MARGIN.left + idx * step + step / 2;
          const yHigh = MARGIN.top + mapLinear(point.high, maxY, minY, 0, INNER_H);
          const yLow = MARGIN.top + mapLinear(point.low, maxY, minY, 0, INNER_H);
          const yOpen = MARGIN.top + mapLinear(point.open, maxY, minY, 0, INNER_H);
          const yClose = MARGIN.top + mapLinear(point.close, maxY, minY, 0, INNER_H);
          const bullish = point.close >= point.open;
          const color = bullish ? '#10b981' : '#f43f5e';
          return (
            <g key={point.index}>
              <line x1={cx} x2={cx} y1={yHigh} y2={yLow} stroke={color} strokeWidth="1.6" />
              <rect
                x={cx - barWidth / 2}
                y={Math.min(yOpen, yClose)}
                width={barWidth}
                height={Math.max(3, Math.abs(yOpen - yClose))}
                rx="2"
                fill={color}
                fillOpacity="0.92"
              />
            </g>
          );
        })}

      {mode === 'line' && (
        <>
          <path d={areaPath} fill="url(#km-chart-fill)" />
          <path
            d={linePath}
            fill="none"
            stroke="rgb(var(--accent-soft-rgb))"
            strokeWidth="2.4"
          />
          {series.length > 0 && (
            <circle
              cx={MARGIN.left + (series.length - 1) * step + step / 2}
              cy={
                MARGIN.top +
                mapLinear(series[series.length - 1].close, maxY, minY, 0, INNER_H)
              }
              r="5"
              fill="rgb(var(--accent-soft-rgb))"
            />
          )}
        </>
      )}

      {mode === 'bar' &&
        series.map((point, idx) => {
          const cx = MARGIN.left + idx * step + step / 2;
          const barHeight = (point.volume / maxVol) * INNER_H;
          const color = point.close >= point.open ? '#10b981' : '#f43f5e';
          return (
            <rect
              key={point.index}
              x={cx - barWidth / 2}
              y={MARGIN.top + INNER_H - barHeight}
              width={barWidth}
              height={barHeight}
              rx="3"
              fill={color}
              fillOpacity="0.82"
            />
          );
        })}

      {series.map((point, idx) => (
        <rect
          key={`hit-${point.index}`}
          x={MARGIN.left + idx * step}
          y={MARGIN.top}
          width={step}
          height={INNER_H}
          fill="transparent"
          className="cursor-crosshair"
          onMouseEnter={() => onHover(point)}
        />
      ))}
    </svg>
  );
};

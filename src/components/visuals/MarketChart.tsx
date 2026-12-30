import React, { useEffect, useMemo, useState } from 'react';
import { buildSmoothPath, mapLinear, type CandlePoint } from '../../utils/chartMath';

export type ChartMode = 'candlestick' | 'line' | 'bar';

interface MarketChartProps {
  series: CandlePoint[];
  mode: ChartMode;
  onHover: (point: CandlePoint | null) => void;
}

export const MarketChart: React.FC<MarketChartProps> = ({ series, mode, onHover }) => {
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth < 640 : false
  );

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 639px)');
    const onChange = () => setIsMobile(mq.matches);
    onChange();
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  const width = isMobile ? 420 : 920;
  const height = isMobile ? 250 : 300;
  const margin = isMobile
    ? { top: 18, right: 48, bottom: 22, left: 8 }
    : { top: 20, right: 58, bottom: 26, left: 16 };
  const innerW = width - margin.left - margin.right;
  const innerH = height - margin.top - margin.bottom;

  const visibleSeries = useMemo(
    () => (isMobile ? series.slice(-16) : series),
    [isMobile, series]
  );

  const { minY, maxY, yTicks, step, barWidth, linePath, areaPath, maxVol } = useMemo(() => {
    const low = Math.min(...visibleSeries.map((p) => p.low));
    const high = Math.max(...visibleSeries.map((p) => p.high));
    const pad = (high - low) * 0.14 || 6;
    const minVal = low - pad;
    const maxVal = high + pad;

    const tickCount = isMobile ? 4 : 5;
    const ticks = Array.from(
      { length: tickCount },
      (_, i) => minVal + ((maxVal - minVal) * i) / (tickCount - 1)
    );
    const bandStep = innerW / Math.max(visibleSeries.length, 1);
    const bw = Math.max(isMobile ? 8 : 6, bandStep * 0.62);

    const coords = visibleSeries.map((point, i) => ({
      x: margin.left + i * bandStep + bandStep / 2,
      y: margin.top + mapLinear(point.close, maxVal, minVal, 0, innerH),
    }));

    const line = buildSmoothPath(coords);
    const lastX = coords[coords.length - 1]?.x ?? margin.left;
    const firstX = coords[0]?.x ?? margin.left;
    const bottomY = margin.top + innerH;
    const area = line ? `${line} L ${lastX} ${bottomY} L ${firstX} ${bottomY} Z` : '';

    return {
      minY: minVal,
      maxY: maxVal,
      yTicks: ticks,
      step: bandStep,
      barWidth: bw,
      linePath: line,
      areaPath: area,
      maxVol: Math.max(...visibleSeries.map((p) => p.volume), 1),
    };
  }, [visibleSeries, isMobile, innerW, innerH, margin.left, margin.top]);

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      className="h-auto w-full touch-pan-y select-none"
      role="img"
      aria-label="Interactive simulated financial chart preview"
      onMouseLeave={() => onHover(null)}
    >
      <defs>
        <linearGradient id="km-chart-fill" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0%" stopColor="rgb(var(--accent-soft-rgb))" stopOpacity="0.34" />
          <stop offset="100%" stopColor="rgb(var(--accent-soft-rgb))" stopOpacity="0" />
        </linearGradient>
      </defs>

      {yTicks.map((tick, idx) => {
        const y = margin.top + mapLinear(tick, maxY, minY, 0, innerH);
        return (
          <g key={idx}>
            <line
              x1={margin.left}
              x2={margin.left + innerW}
              y1={y}
              y2={y}
              stroke="rgb(var(--line-rgb))"
              strokeDasharray="3 5"
              strokeOpacity="0.7"
            />
            <text
              x={margin.left + innerW + 8}
              y={y + 4}
              fill="rgb(var(--ink-rgb))"
              fillOpacity="0.72"
              fontSize={isMobile ? '13' : '10.5'}
              fontFamily="JetBrains Mono, monospace"
            >
              ${tick.toFixed(0)}
            </text>
          </g>
        );
      })}

      {mode === 'candlestick' &&
        visibleSeries.map((point, idx) => {
          const cx = margin.left + idx * step + step / 2;
          const yHigh = margin.top + mapLinear(point.high, maxY, minY, 0, innerH);
          const yLow = margin.top + mapLinear(point.low, maxY, minY, 0, innerH);
          const yOpen = margin.top + mapLinear(point.open, maxY, minY, 0, innerH);
          const yClose = margin.top + mapLinear(point.close, maxY, minY, 0, innerH);
          const bullish = point.close >= point.open;
          const color = bullish ? '#10b981' : '#f43f5e';
          return (
            <g key={point.index}>
              <line x1={cx} x2={cx} y1={yHigh} y2={yLow} stroke={color} strokeWidth={isMobile ? '2' : '1.6'} />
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
            strokeWidth={isMobile ? '2.8' : '2.4'}
          />
          {visibleSeries.length > 0 && (
            <circle
              cx={margin.left + (visibleSeries.length - 1) * step + step / 2}
              cy={
                margin.top +
                mapLinear(visibleSeries[visibleSeries.length - 1].close, maxY, minY, 0, innerH)
              }
              r={isMobile ? '5.5' : '5'}
              fill="rgb(var(--accent-soft-rgb))"
            />
          )}
        </>
      )}

      {mode === 'bar' &&
        visibleSeries.map((point, idx) => {
          const cx = margin.left + idx * step + step / 2;
          const barHeight = (point.volume / maxVol) * innerH;
          const color = point.close >= point.open ? '#10b981' : '#f43f5e';
          return (
            <rect
              key={point.index}
              x={cx - barWidth / 2}
              y={margin.top + innerH - barHeight}
              width={barWidth}
              height={barHeight}
              rx="3"
              fill={color}
              fillOpacity="0.82"
            />
          );
        })}

      {visibleSeries.map((point, idx) => (
        <rect
          key={`hit-${point.index}`}
          x={margin.left + idx * step}
          y={margin.top}
          width={step}
          height={innerH}
          fill="transparent"
          className="cursor-crosshair"
          onMouseEnter={() => onHover(point)}
          onClick={() => onHover(point)}
          onTouchStart={() => onHover(point)}
        />
      ))}
    </svg>
  );
};

import React, { useEffect, useState } from 'react';
import {
  Activity,
  Cpu,
  Layers,
  Pause,
  Play,
  RefreshCw,
  ScanBarcode,
  ShieldCheck,
} from 'lucide-react';
import { appendNextTick, createInitialSeries, type CandlePoint } from '../../utils/chartMath';
import { Badge } from '../ui/Badge';
import { Reveal } from '../ui/Reveal';
import { SectionHeading } from '../ui/SectionHeading';
import { SpotlightCard } from '../ui/SpotlightCard';
import { MarketChart, type ChartMode } from '../visuals/MarketChart';

type LabTab = 'chart' | 'scanner' | 'architecture';

const SCANNER_STAGES = [
  {
    id: 'acquire',
    title: '1. Scan Capture',
    tag: 'Dynamsoft SDK',
    summary: 'Connects physical scanners through Dynamsoft SDK and TWAIN inside React & TypeScript apps.',
    code: `Package: scan-app-file-generate (Internal NPM)
Step 1 : Dynamsoft SDK + TWAIN acquisition
Input  : Physical scanner feed (single or batch)
Output : Structured scan frame queue`,
  },
  {
    id: 'worker',
    title: '2. Background Render',
    tag: 'Web Workers',
    summary: 'Moves PDF.js rendering and PDF-to-image conversion onto Web Workers and OffscreenCanvas.',
    code: `Step 2 : pdfjs-dist + Web Worker + OffscreenCanvas
Benefit: Heavy image/PDF conversion never freezes UI
Export : PNG frames and PDF page buffers`,
  },
  {
    id: 'reorder',
    title: '3. Batch & Reorder',
    tag: 'IndexedDB',
    summary: 'Persists scanned batches locally in IndexedDB with preview reordering before upload.',
    code: `Step 3 : IndexedDB batch storage
Control: Reorder previews, add/remove pages safely
Output : Final PDF or PNG document ready for API upload`,
  },
  {
    id: 'publish',
    title: '4. Package & Release',
    tag: 'Vite → Nexus',
    summary: 'Bundled via Vite library build config, versioned via NPM, and published to Nexus.',
    code: `Step 4 : Vite library build -> NPM package version
CI/CD  : Jenkins pipeline -> internal Nexus registry
Reuse  : Consumed across BrightPeers enterprise apps`,
  },
];

const ARCH_LAYERS = [
  {
    title: 'Enterprise UI Layers',
    metric: '~100 Components',
    detail: 'Bootstrap for CFRS, Material UI for SFI & LDS, and dedicated responsive UI engineering for EMS.',
  },
  {
    title: 'Shared Hooks & Reusability',
    metric: '31 Custom Hooks',
    detail: '27 shared React hooks standardizing forms, grids, permissions, uploads, and scanning across apps.',
  },
  {
    title: 'State & API Caching',
    metric: 'RTK Query · 85 Routes',
    detail: 'Redux Toolkit state management, RTK Query REST caching, and 70+ structured screens across 85 routes.',
  },
  {
    title: 'Enterprise Auth Systems',
    metric: 'JWT · Keycloak · OIDC',
    detail: 'Frontend integrations across Microsoft Identity, JWT tokens, Keycloak SSO, and OpenID Connect.',
  },
  {
    title: 'Backend & Delivery Pipeline',
    metric: 'ASP.NET · SQL · Jenkins',
    detail: 'Hands-on ASP.NET Core/C# and SQL Server exposure, Azure DevOps tickets, Jenkins CI/CD, and Nexus NPM.',
  },
];

export const InteractiveLab: React.FC = () => {
  const [tab, setTab] = useState<LabTab>('chart');
  const [mode, setMode] = useState<ChartMode>('candlestick');
  const [live, setLive] = useState(true);
  const [series, setSeries] = useState<CandlePoint[]>(() => createInitialSeries(30));
  const [hovered, setHovered] = useState<CandlePoint | null>(null);
  const [stageIndex, setStageIndex] = useState(0);
  const [layerIndex, setLayerIndex] = useState(0);

  useEffect(() => {
    if (!live || tab !== 'chart') return;
    const id = window.setInterval(() => {
      setSeries((prev) => appendNextTick(prev));
    }, 1500);
    return () => window.clearInterval(id);
  }, [live, tab]);

  const current = hovered || series[series.length - 1];
  const prevClose = series[Math.max(0, series.length - 2)]?.close ?? current.open;
  const deltaPct = (((series[series.length - 1].close - prevClose) / prevClose) * 100).toFixed(2);

  return (
    <section id="lab" className="py-12 sm:py-16 lg:py-24">
      <div className="shell">
        <Reveal>
          <SectionHeading
            eyebrow="Interactive Lab"
            title="Interactive engineering"
            accentWord="demos"
            description="Lightweight browser previews inspired by production systems — chart uses simulated sample data."
            action={
              <div
                className="grid w-full grid-cols-3 gap-1 rounded-xl border border-line bg-surface p-1 lg:inline-flex lg:w-auto lg:gap-1"
                role="tablist"
                aria-label="Interactive demos"
              >
                {[
                  { id: 'chart' as const, label: 'Market Chart', shortLabel: 'Chart', icon: Activity },
                  {
                    id: 'scanner' as const,
                    label: 'scan-app-file-generate',
                    shortLabel: 'Scanner Lib',
                    icon: ScanBarcode,
                  },
                  { id: 'architecture' as const, label: 'Architecture', shortLabel: 'Architecture', icon: Layers },
                ].map((item) => {
                  const Icon = item.icon;
                  const active = tab === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setTab(item.id)}
                      className={`inline-flex min-h-[42px] flex-col items-center justify-center gap-1 rounded-lg px-2 py-1.5 text-[11px] font-semibold transition sm:flex-row sm:gap-1.5 sm:px-3 sm:text-xs lg:min-h-0 lg:py-1.5 ${
                        active
                          ? 'bg-accent text-white dark:text-zinc-950'
                          : 'text-muted hover:bg-elevated/70 hover:text-ink'
                      }`}
                    >
                      <Icon className="h-3.5 w-3.5 shrink-0" />
                      <span className="truncate sm:hidden">{item.shortLabel}</span>
                      <span className="hidden whitespace-nowrap sm:inline">{item.label}</span>
                    </button>
                  );
                })}
              </div>
            }
          />
        </Reveal>

        <SpotlightCard className="min-w-0 p-4 sm:p-7">
          {tab === 'chart' && (
            <div className="min-w-0">
              <div className="mb-4 flex flex-col gap-3.5 border-b border-line pb-4 sm:flex-row sm:flex-wrap sm:items-end sm:justify-between">
                <div className="min-w-0">
                  <div className="mb-1.5 flex flex-wrap items-center gap-2 font-mono text-[10px] uppercase tracking-wider text-muted">
                    <span className="whitespace-nowrap rounded border border-accent/35 bg-accent/10 px-1.5 py-0.5 font-semibold text-accent">
                      Simulated
                    </span>
                    <span>Sample ticks — not live market data</span>
                  </div>
                  <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                    <span className="font-display text-2xl font-bold tabular-nums text-ink">
                      ${current.close.toFixed(2)}
                    </span>
                    <span
                      className={`font-mono text-xs font-semibold tabular-nums ${
                        Number(deltaPct) >= 0 ? 'text-emerald-500' : 'text-rose-500'
                      }`}
                    >
                      {Number(deltaPct) >= 0 ? '+' : ''}
                      {deltaPct}%
                    </span>
                  </div>
                  <div className="mt-2 grid grid-cols-4 gap-2 font-mono text-[11px] text-muted sm:flex sm:flex-wrap sm:gap-4 sm:text-xs">
                    <span className="tabular-nums">
                      <span className="mr-1 text-[10px] text-muted/80">O</span>
                      <b className="font-medium text-ink">${current.open.toFixed(2)}</b>
                    </span>
                    <span className="tabular-nums">
                      <span className="mr-1 text-[10px] text-muted/80">H</span>
                      <b className="font-medium text-ink">${current.high.toFixed(2)}</b>
                    </span>
                    <span className="tabular-nums">
                      <span className="mr-1 text-[10px] text-muted/80">L</span>
                      <b className="font-medium text-ink">${current.low.toFixed(2)}</b>
                    </span>
                    <span className="tabular-nums">
                      <span className="mr-1 text-[10px] text-muted/80">Vol</span>
                      <b className="font-medium text-ink">{current.volume}K</b>
                    </span>
                  </div>
                </div>

                <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
                  <div className="grid grid-cols-3 gap-1 rounded-xl border border-line bg-canvas p-1 sm:inline-flex">
                    {(['candlestick', 'line', 'bar'] as const).map((item) => (
                      <button
                        key={item}
                        type="button"
                        onClick={() => setMode(item)}
                        className={`min-h-[38px] rounded-lg px-2.5 py-1.5 font-mono text-[11px] capitalize transition sm:min-h-0 sm:py-1 ${
                          mode === item
                            ? 'bg-accent font-semibold text-white dark:text-zinc-950'
                            : 'text-muted hover:text-ink'
                        }`}
                      >
                        {item}
                      </button>
                    ))}
                  </div>
                  <div className="grid grid-cols-2 gap-2 sm:flex sm:items-center">
                    <button
                      type="button"
                      onClick={() => setLive((prev) => !prev)}
                      className="inline-flex min-h-[38px] items-center justify-center gap-1.5 rounded-xl border border-line bg-elevated px-3 py-1.5 font-mono text-[11px] text-ink hover:border-accent/45 sm:min-h-0 sm:rounded-lg sm:py-1.5"
                    >
                      {live ? (
                        <Pause className="h-3.5 w-3.5 text-accent" />
                      ) : (
                        <Play className="h-3.5 w-3.5 text-accent" />
                      )}
                      {live ? 'Pause Sim' : 'Auto-play'}
                    </button>
                    <button
                      type="button"
                      onClick={() => setSeries(createInitialSeries(30))}
                      aria-label="Reset chart data"
                      className="inline-flex min-h-[38px] items-center justify-center gap-1.5 rounded-xl border border-line bg-elevated px-3 py-1.5 font-mono text-[11px] text-muted hover:border-accent/45 hover:text-ink sm:min-h-0 sm:rounded-lg sm:px-2.5 sm:py-1.5"
                    >
                      <RefreshCw className="h-3.5 w-3.5" />
                      <span className="sm:hidden">Reset</span>
                    </button>
                  </div>
                </div>
              </div>

              <MarketChart series={series} mode={mode} onHover={setHovered} />
            </div>
          )}

          {tab === 'scanner' && (
            <div className="grid min-w-0 gap-4 sm:gap-6 lg:grid-cols-12">
              <div className="grid min-w-0 gap-2.5 sm:grid-cols-2 lg:col-span-6 lg:grid-cols-1">
                {SCANNER_STAGES.map((stage, idx) => (
                  <button
                    key={stage.id}
                    type="button"
                    onClick={() => setStageIndex(idx)}
                    className={`min-w-0 rounded-xl border p-3.5 text-left transition sm:p-4 ${
                      stageIndex === idx
                        ? 'border-accent/55 bg-accent/10'
                        : 'border-line bg-canvas hover:border-accent/35'
                    }`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-display text-sm font-semibold text-ink">
                        {stage.title}
                      </span>
                      <Badge variant="accent">{stage.tag}</Badge>
                    </div>
                    <p className="mt-1.5 break-words text-xs leading-relaxed text-muted">{stage.summary}</p>
                  </button>
                ))}
              </div>
              <div className="flex min-w-0 flex-col justify-between rounded-xl border border-line bg-canvas p-4 sm:p-6 lg:col-span-6">
                <div className="min-w-0">
                  <div className="mb-3 flex flex-wrap items-center justify-between gap-2 font-mono text-xs text-muted">
                    <span className="inline-flex items-center gap-2 text-accent">
                      <Cpu className="h-4 w-4 shrink-0" />
                      {SCANNER_STAGES[stageIndex].title}
                    </span>
                    <span>Jenkins → Nexus</span>
                  </div>
                  <pre className="w-full overflow-x-auto rounded-xl border border-line bg-surface p-3.5 font-mono text-[11px] leading-relaxed text-ink sm:p-4 sm:text-xs">
                    <code>{SCANNER_STAGES[stageIndex].code}</code>
                  </pre>
                </div>
                <div className="mt-6 flex flex-wrap items-center gap-2 font-mono text-[11px]">
                  {SCANNER_STAGES.map((stage, idx) => (
                    <React.Fragment key={stage.id}>
                      <span
                        className={`rounded-lg px-2.5 py-1 ${
                          idx === stageIndex
                            ? 'bg-accent font-semibold text-white dark:text-zinc-950'
                            : 'bg-elevated text-muted'
                        }`}
                      >
                        {stage.tag}
                      </span>
                      {idx < SCANNER_STAGES.length - 1 && <span className="text-accent">→</span>}
                    </React.Fragment>
                  ))}
                </div>
              </div>
            </div>
          )}

          {tab === 'architecture' && (
            <div className="grid min-w-0 gap-4 sm:gap-6 lg:grid-cols-12">
              <div className="min-w-0 space-y-2.5 lg:col-span-7">
                {ARCH_LAYERS.map((layer, idx) => (
                  <button
                    key={layer.title}
                    type="button"
                    onClick={() => setLayerIndex(idx)}
                    className={`flex w-full flex-wrap items-center justify-between gap-2 rounded-xl border px-4 py-3.5 text-left transition ${
                      layerIndex === idx
                        ? 'border-accent/55 bg-accent/10'
                        : 'border-line bg-canvas hover:border-accent/35'
                    }`}
                  >
                    <span className="flex items-center gap-3">
                      <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-elevated font-mono text-xs font-bold text-accent">
                        0{idx + 1}
                      </span>
                      <span className="font-display text-sm font-semibold text-ink">
                        {layer.title}
                      </span>
                    </span>
                    <span className="font-mono text-[11px] text-accent">{layer.metric}</span>
                  </button>
                ))}
              </div>
              <div className="flex min-w-0 flex-col justify-between rounded-xl border border-line bg-canvas p-4 sm:p-6 lg:col-span-5">
                <div>
                  <Badge variant="accent">
                    <ShieldCheck className="h-3.5 w-3.5" />
                    Production Blueprint
                  </Badge>
                  <h3 className="mt-3 font-display text-xl font-bold text-ink">
                    {ARCH_LAYERS[layerIndex].title}
                  </h3>
                  <p className="mt-1 font-mono text-xs text-accent">
                    {ARCH_LAYERS[layerIndex].metric}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-muted">
                    {ARCH_LAYERS[layerIndex].detail}
                  </p>
                </div>
                <p className="mt-6 border-t border-line pt-4 font-mono text-[11px] text-muted">
                  Shipped across CFRS, SFI, and LDS at BrightPeers Technology Solutions.
                </p>
              </div>
            </div>
          )}
        </SpotlightCard>
      </div>
    </section>
  );
};

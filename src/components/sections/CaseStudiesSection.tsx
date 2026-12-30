import React, { useState } from 'react';
import { CheckCircle2, ChevronDown, Layers, LineChart, ScanLine } from 'lucide-react';
import { Badge } from '../ui/Badge';
import { Reveal } from '../ui/Reveal';
import { SectionHeading } from '../ui/SectionHeading';
import { SpotlightCard } from '../ui/SpotlightCard';

interface CaseStudy {
  id: string;
  label: string;
  shortLabel: string;
  title: string;
  subtitle: string;
  icon: React.FC<{ className?: string }>;
  metrics: Array<{ label: string; value: string }>;
  flow: Array<{ step: string; detail: string }>;
  decisions: Array<{ choice: string; rationale: string }>;
  sections: Array<{ heading: string; body: string }>;
  bullets: string[];
  stack: string[];
}

const CASE_STUDIES: CaseStudy[] = [
  {
    id: 'enterprise-arch',
    label: 'Enterprise Architecture',
    shortLabel: 'Architecture',
    title: 'Enterprise Frontend Architecture',
    subtitle: 'Scalable React.js + TypeScript foundation across three compliance web applications',
    icon: Layers,
    metrics: [
      { label: 'Single App Scale', value: '70+ screens' },
      { label: 'Routing', value: '85 routes' },
      { label: 'Custom Hooks', value: '31 (27 shared)' },
      { label: 'Shared UI', value: '~100 components' },
    ],
    flow: [
      { step: 'Feature UI', detail: '~100 components' },
      { step: 'Shared Hooks', detail: '31 hooks (27 shared)' },
      { step: 'RTK Query Cache', detail: 'Central error layer' },
      { step: 'Auth / RBAC', detail: 'JWT · OIDC · Keycloak' },
      { step: 'REST APIs', detail: 'ASP.NET / SQL Server' },
    ],
    decisions: [
      {
        choice: 'RTK Query over manual Axios + reducers',
        rationale: 'Removed boilerplate loading/error slices and centralized cache invalidation across 85 nested routes.',
      },
      {
        choice: 'Internal NPM libraries over copy-pasted app modules',
        rationale: 'Shared forms, input fields, auth/RBAC flows, and header/footer shells stayed consistent and easy to upgrade across all three enterprise apps.',
      },
    ],
    sections: [
      {
        heading: 'Problem & My Role',
        body: 'Regulatory teams needed maintainable web portals for multi-step filings, bulk imports, public disclosures, and audit reviews. I architected and developed frontends from scratch across three enterprise compliance apps, led a 3-member frontend team, and later assumed sole frontend ownership across all three.',
      },
      {
        heading: 'Architecture, State & RTK Query',
        body: 'Structured feature modules in React.js and TypeScript using Redux Toolkit for client state and RTK Query for normalized API caching, invalidation, and loading states. One application scaled to 85 nested routes (React Router) with middleware, centralized error handling, and JWT + Microsoft Identity / Keycloak / OIDC RBAC.',
      },
      {
        heading: 'Challenges & Solutions',
        body: 'Extracted repeated cross-app concerns into multiple internal reusable NPM libraries (published to Nexus Repository) covering shared forms, input fields, authentication flows, roles and permissions (RBAC), and header/footer layout shells — paired with ~100 reusable components and 31 custom hooks (27 shared/reusable). Balanced dense admin screens with responsive UI across web, Android, iOS, and macOS while collaborating directly on requirements, change requests, and sprint demos.',
      },
    ],
    bullets: [
      'Packaged reusable forms, input fields, auth/RBAC flows, and header/footer shells as internal NPM libraries.',
      'Redux Toolkit + RTK Query centralized caching, invalidation, and predictable error translation.',
      'Role-aware nested routing (85 routes in one app) protecting stakeholder views via shared permissions.',
    ],
    stack: [
      'React.js',
      'TypeScript',
      'Redux Toolkit',
      'RTK Query',
      'React Router',
      'Material UI',
      'Bootstrap',
      'Keycloak / OIDC',
      'Microsoft Identity',
      'JWT',
    ],
  },
  {
    id: 'scanning-lib',
    label: 'scan-app-file-generate',
    shortLabel: 'Scanner Lib',
    title: 'scan-app-file-generate',
    subtitle: 'Internal TypeScript NPM scanning library published to Nexus Repository',
    icon: ScanLine,
    metrics: [
      { label: 'Distribution', value: 'Internal NPM' },
      { label: 'Capture', value: 'Dynamsoft + TWAIN' },
      { label: 'Processing', value: 'Web Workers' },
      { label: 'Storage', value: 'IndexedDB' },
    ],
    flow: [
      { step: 'Scanner Input', detail: 'TWAIN + Barcode' },
      { step: 'Web Worker', detail: 'PDF.js + OffscreenCanvas' },
      { step: 'IndexedDB', detail: 'Batch & page reorder' },
      { step: 'Export / Print', detail: 'Blob · PDF · PNG' },
      { step: 'Nexus Registry', detail: 'Vite lib + Jenkins CI' },
    ],
    decisions: [
      {
        choice: 'Web Workers + OffscreenCanvas over main-thread rendering',
        rationale: 'Kept large multi-page PDF/image conversions from blocking user clicks or preview reordering.',
      },
      {
        choice: 'Internal versioned NPM package over copy-pasted SDK code',
        rationale: 'Allowed multiple enterprise apps to consume scanning upgrades cleanly via Jenkins and Nexus.',
      },
    ],
    sections: [
      {
        heading: 'Why It Was Required',
        body: 'Multiple internal compliance apps required physical scanner capture, barcode scanning, PDF and PNG generation, and batch preview reordering. Building one independently maintained TypeScript NPM library avoided duplicating vendor integration logic across repositories.',
      },
      {
        heading: 'Scanning & Worker Pipeline',
        body: 'Integrates Dynamsoft SDK and TWAIN for document and barcode capture, PNG/JPG-to-PDF conversion, Blob/PDF generation, printing, and PDF.js rendering. Offloads heavy rendering to Web Workers and OffscreenCanvas so the UI stays responsive during batch scan processing.',
      },
      {
        heading: 'Storage, Build & Publishing',
        body: 'Implements batch scan management, image ordering, and preview reordering persisted in IndexedDB. Packaged with Vite library build configuration, semantically versioned, and published internally to Nexus Repository through Jenkins CI/CD.',
      },
    ],
    bullets: [
      'Internal TypeScript NPM library (not public; Dynamsoft SDK is an underlying dependency).',
      'Non-blocking PDF/image conversion and rendering via Web Workers and OffscreenCanvas.',
      'IndexedDB batch scan persistence with Vite library builds shipped via Jenkins to Nexus.',
    ],
    stack: [
      'TypeScript',
      'React.js',
      'Dynamsoft SDK',
      'TWAIN',
      'PDF.js',
      'Web Workers',
      'OffscreenCanvas',
      'IndexedDB',
      'Vite',
      'Jenkins',
      'Nexus Repository',
    ],
  },
  {
    id: 'financial-viz',
    label: 'D3.js Stock Charts',
    shortLabel: 'D3 Charts',
    title: 'Advanced D3.js Stock Chart Application',
    subtitle: 'Interactive React.js and D3.js charting across four financial chart modes',
    icon: LineChart,
    metrics: [
      { label: 'Chart Modes', value: '4 types' },
      { label: 'Engine', value: 'D3.js + SVG' },
      { label: 'Updates', value: 'Streaming anim.' },
      { label: 'Customization', value: 'Image masking' },
    ],
    flow: [
      { step: 'Market Stream', detail: 'Tick updates' },
      { step: 'Scale Engine', detail: 'D3 math layer' },
      { step: 'SVG Renderer', detail: '4 chart geometries' },
      { step: 'Masking Layer', detail: 'Custom SVG masks' },
      { step: 'React Shell', detail: 'Controls & resize' },
    ],
    decisions: [
      {
        choice: 'Custom D3.js SVG layer over prebuilt chart wrappers',
        rationale: 'Required point-and-figure geometry, custom image masking, and fine-grained streaming animations.',
      },
      {
        choice: 'React owns controls; D3 owns scale/SVG updates',
        rationale: 'Avoided reconciliation conflicts and stale SVG nodes during frequent updates and resizes.',
      },
    ],
    sections: [
      {
        heading: 'Problem Statement',
        body: 'Off-the-shelf chart libraries lacked custom point-and-figure geometry, smooth real-time streaming animations, and tailored SVG image masking inside a responsive React interface.',
      },
      {
        heading: 'React.js & D3.js Implementation',
        body: 'Paired a clean D3.js SVG rendering layer with React state lifecycles to build line, bar, point-and-figure, and candlestick charts. Separated scale math and SVG path updates from React UI controls for predictable re-renders.',
      },
      {
        heading: 'Technical Challenges',
        body: 'Coordinated imperative D3.js streaming transitions with React component updates and window resize events without stale DOM nodes, while supporting custom SVG image masking across modes.',
      },
    ],
    bullets: [
      'Four chart modes: line, bar, point-and-figure, and candlestick.',
      'Real-time streaming animations coordinated cleanly with React lifecycles.',
      'Custom SVG image masking built directly with D3.js.',
    ],
    stack: ['React.js', 'JavaScript', 'D3.js', 'SVG', 'HTML5', 'CSS3'],
  },
];

export const CaseStudiesSection: React.FC = () => {
  const [activeId, setActiveId] = useState(CASE_STUDIES[0].id);
  const [openSectionIdx, setOpenSectionIdx] = useState(0);
  const active = CASE_STUDIES.find((item) => item.id === activeId) || CASE_STUDIES[0];
  const ActiveIcon = active.icon;

  return (
    <section id="case-studies" className="py-12 sm:py-16 lg:py-24">
      <div className="shell">
        <Reveal>
          <SectionHeading
            eyebrow="Deep Dives"
            title="Engineering"
            accentWord="case studies"
            description="Architecture decisions, trade-offs, and technical challenges behind my strongest enterprise and frontend work."
          />
        </Reveal>

        <div
          className="mb-5 grid grid-cols-3 gap-1 rounded-xl border border-line bg-surface p-1 sm:mb-6 sm:inline-flex sm:gap-1.5"
          role="tablist"
          aria-label="Engineering case studies"
        >
          {CASE_STUDIES.map((study) => {
            const Icon = study.icon;
            const selected = study.id === activeId;
            return (
              <button
                key={study.id}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => {
                  setActiveId(study.id);
                  setOpenSectionIdx(0);
                }}
                className={`inline-flex min-h-[42px] flex-col items-center justify-center gap-1 rounded-lg px-2 py-1.5 text-[11px] font-semibold transition sm:min-h-0 sm:flex-row sm:gap-2 sm:px-4 sm:py-2 sm:text-xs ${
                  selected
                    ? 'bg-accent text-white dark:text-zinc-950'
                    : 'text-muted hover:bg-elevated/70 hover:text-ink'
                }`}
              >
                <Icon className="h-3.5 w-3.5 shrink-0" />
                <span className="truncate sm:hidden">{study.shortLabel}</span>
                <span className="hidden whitespace-nowrap sm:inline">{study.label}</span>
              </button>
            );
          })}
        </div>

        <SpotlightCard className="p-4 sm:p-8" role="tabpanel">
          <div className="flex flex-wrap items-start justify-between gap-4 border-b border-line pb-4 sm:pb-5">
            <div className="min-w-0">
              <div className="mb-2 inline-flex items-center gap-2">
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-accent/15 text-accent">
                  <ActiveIcon className="h-4 w-4" />
                </span>
                <Badge variant="accent">Case Study</Badge>
              </div>
              <h3 className="font-display text-xl font-bold text-ink sm:text-3xl">
                {active.title}
              </h3>
              <p className="mt-1 text-sm leading-relaxed text-muted">{active.subtitle}</p>
            </div>
          </div>

          <div className="mt-4 grid grid-cols-2 gap-2.5 sm:mt-5 sm:gap-3 lg:grid-cols-4">
            {active.metrics.map((metric) => (
              <div key={metric.label} className="rounded-xl border border-line bg-canvas p-3 sm:p-3.5">
                <p className="font-display text-sm font-bold leading-snug text-accent sm:text-lg">
                  {metric.value}
                </p>
                <p className="mt-0.5 font-mono text-[10px] uppercase tracking-wider text-muted">
                  {metric.label}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-4 rounded-xl border border-line bg-canvas/60 p-3.5 sm:mt-5 sm:p-4">
            <p className="mb-2.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-accent">
              Architecture Flow
            </p>
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-5">
              {active.flow.map((node, idx) => (
                <div
                  key={node.step}
                  className="relative flex flex-col justify-center rounded-lg border border-line bg-surface px-3 py-2.5"
                >
                  <span className="font-mono text-[10px] text-accent">
                    0{idx + 1} · {node.step}
                  </span>
                  <span className="mt-0.5 text-[11px] text-muted">{node.detail}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-5 space-y-2.5 lg:mt-6 lg:grid lg:grid-cols-3 lg:gap-5 lg:space-y-0">
            {active.sections.map((section, idx) => {
              const expanded = openSectionIdx === idx;
              return (
                <div key={section.heading} className="overflow-hidden rounded-xl border border-line bg-canvas/70">
                  <button
                    type="button"
                    aria-expanded={expanded}
                    onClick={() => setOpenSectionIdx(expanded ? -1 : idx)}
                    className="flex min-h-[46px] w-full items-center justify-between gap-2 px-4 py-3 text-left lg:pointer-events-none lg:min-h-0 lg:pb-0 lg:pt-4"
                  >
                    <h4 className="font-mono text-[11px] font-semibold uppercase tracking-wider text-accent">
                      {section.heading}
                    </h4>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-muted transition-transform lg:hidden ${
                        expanded ? 'rotate-180 text-accent' : ''
                      }`}
                    />
                  </button>
                  <p
                    className={`px-4 pb-4 pt-0 text-sm leading-relaxed text-muted lg:block lg:pt-2 ${
                      expanded ? 'block' : 'hidden'
                    }`}
                  >
                    {section.body}
                  </p>
                </div>
              );
            })}
          </div>

          <div className="mt-4 grid gap-2.5 sm:grid-cols-2">
            {active.decisions.map((item) => (
              <div
                key={item.choice}
                className="rounded-xl border border-accent/20 bg-accent/5 px-4 py-3"
              >
                <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-accent">
                  Key Trade-off
                </p>
                <p className="mt-1 text-xs font-semibold text-ink">{item.choice}</p>
                <p className="mt-1 text-xs leading-relaxed text-muted">{item.rationale}</p>
              </div>
            ))}
          </div>

          <div className="mt-5 flex flex-col gap-4 border-t border-line pt-5 lg:mt-6 lg:flex-row lg:items-start lg:justify-between lg:gap-5">
            <ul className="space-y-2.5 lg:max-w-2xl">
              {active.bullets.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm leading-relaxed text-ink/90">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="border-t border-line pt-4 lg:w-80 lg:shrink-0 lg:border-t-0 lg:pt-0">
              <p className="mb-2.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-accent">
                Tech Stack
              </p>
              <ul className="grid grid-cols-2 gap-x-4 gap-y-1.5 font-mono text-[11.5px] text-ink/85">
                {active.stack.map((tech) => (
                  <li key={tech} className="flex min-w-0 items-center gap-2">
                    <span className="h-1 w-1 shrink-0 rounded-full bg-accent/80" aria-hidden="true" />
                    <span className="truncate">{tech}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </SpotlightCard>
      </div>
    </section>
  );
};

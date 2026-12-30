import React, { useState } from 'react';
import { CheckCircle2, Layers, LineChart, ScanLine } from 'lucide-react';
import { Badge } from '../ui/Badge';
import { Reveal } from '../ui/Reveal';
import { SectionHeading } from '../ui/SectionHeading';
import { SpotlightCard } from '../ui/SpotlightCard';

interface CaseStudy {
  id: string;
  label: string;
  title: string;
  subtitle: string;
  icon: React.FC<{ className?: string }>;
  metrics: Array<{ label: string; value: string }>;
  sections: Array<{ heading: string; body: string }>;
  bullets: string[];
  stack: string[];
}

const CASE_STUDIES: CaseStudy[] = [
  {
    id: 'enterprise-arch',
    label: 'Enterprise Architecture',
    title: 'Enterprise Frontend Architecture',
    subtitle: 'Scalable React.js + TypeScript foundation across three compliance web applications',
    icon: Layers,
    metrics: [
      { label: 'Single App Scale', value: '70+ screens' },
      { label: 'Routing', value: '85 routes' },
      { label: 'Custom Hooks', value: '31 (27 shared)' },
      { label: 'Shared UI', value: '~100 components' },
    ],
    sections: [
      {
        heading: 'Business Problem & Role',
        body: 'Regulatory teams needed maintainable, responsive web portals for multi-step filings, bulk data imports, public disclosures, and audit reviews. I architected and developed the frontend from scratch across three enterprise compliance applications, led a 3-member frontend team, and later held sole frontend ownership across all three.',
      },
      {
        heading: 'Architecture & Technical Decisions',
        body: 'Built around React.js, TypeScript, Redux Toolkit, and RTK Query with clear feature boundaries. One application scaled to 70+ screens and 85 nested routes backed by middleware, centralized error handling, schema-driven forms, and RBAC route guards aligned with JWT, Microsoft Identity, Keycloak, and OIDC auth flows.',
      },
      {
        heading: 'Challenges Solved',
        body: 'Prevented duplicated form and table logic across modules through ~100 reusable components and 31 unique custom hooks (27 shared/reusable). Balanced desktop data density with responsive tablet and mobile layouts while coordinating client requirements, change requests, and sprint demos.',
      },
    ],
    bullets: [
      'Consistent RTK Query cache invalidation and centralized API error translation.',
      'Role-aware nested routing protecting stakeholder views without leaking unauthorized actions.',
      'Shared hook primitives kept onboarding and code reviews predictable across a 3-member frontend team.',
    ],
    stack: [
      'React.js',
      'TypeScript',
      'Redux Toolkit',
      'RTK Query',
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
    title: 'scan-app-file-generate',
    subtitle: 'Internal TypeScript NPM scanning library published to Nexus Repository',
    icon: ScanLine,
    metrics: [
      { label: 'Distribution', value: 'Internal NPM' },
      { label: 'Capture', value: 'Dynamsoft + TWAIN' },
      { label: 'Processing', value: 'Web Workers' },
      { label: 'Storage', value: 'IndexedDB' },
    ],
    sections: [
      {
        heading: 'Why It Was Required',
        body: 'Multiple internal compliance applications required physical scanner integration, multi-page PDF/PNG generation, and preview reordering. Duplicating vendor integration logic across repositories would make upgrades and bug fixes fragile, so I independently developed a reusable internal TypeScript NPM library.',
      },
      {
        heading: 'Processing Pipeline & Architecture',
        body: 'Integrates Dynamsoft SDK and TWAIN for physical document and barcode capture, PNG/JPG-to-PDF conversion, Blob/PDF generation, printing, and PDF.js rendering. Heavy image and PDF processing runs in Web Workers with OffscreenCanvas so the browser UI remains responsive during batch operations.',
      },
      {
        heading: 'Storage, Packaging & Delivery',
        body: 'Uses IndexedDB to persist batch scan state, page ordering, and preview reordering reliably on the client. Built with Vite library mode, semantically versioned, and published internally to Nexus Repository through Jenkins CI/CD pipelines.',
      },
    ],
    bullets: [
      'Internal TypeScript NPM library (not a public package; Dynamsoft SDK is an underlying dependency).',
      'Non-blocking batch rendering via Web Workers and OffscreenCanvas.',
      'Client-side batch scan persistence and reordering backed by IndexedDB.',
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
    label: 'Financial Data Viz',
    title: 'Advanced Financial Data Visualization',
    subtitle: 'Custom React.js and D3.js charting supporting four financial chart modes',
    icon: LineChart,
    metrics: [
      { label: 'Chart Modes', value: '4 types' },
      { label: 'Engine', value: 'D3.js + SVG' },
      { label: 'Updates', value: 'Streaming anim.' },
      { label: 'Customization', value: 'Image masking' },
    ],
    sections: [
      {
        heading: 'Problem Statement',
        body: 'Standard off-the-shelf charting libraries could not satisfy custom point-and-figure geometry, smooth streaming tick transitions, and tailored SVG image masking inside a responsive React interface.',
      },
      {
        heading: 'Implementation & Architecture',
        body: 'Paired a focused D3.js rendering layer cleanly with React component lifecycles to render line, bar, point-and-figure, and candlestick charts. Separated scale calculations and SVG path generation from React UI controls to keep chart updates clean and predictable.',
      },
      {
        heading: 'Technical Challenges',
        body: 'Coordinated imperative D3.js animations with React state updates and window resizes without leaving stale SVG elements, while supporting custom image masking overlays across chart modes.',
      },
    ],
    bullets: [
      'Four chart modes: line, bar, point-and-figure, and candlestick.',
      'Smooth streaming-style animations coordinated cleanly with React state lifecycles.',
      'Custom SVG image masking implemented directly with D3.js.',
    ],
    stack: ['React.js', 'JavaScript', 'D3.js', 'SVG', 'HTML5', 'CSS3'],
  },
];

export const CaseStudiesSection: React.FC = () => {
  const [activeId, setActiveId] = useState(CASE_STUDIES[0].id);
  const active = CASE_STUDIES.find((item) => item.id === activeId) || CASE_STUDIES[0];
  const ActiveIcon = active.icon;

  return (
    <section id="case-studies" className="py-16 lg:py-24">
      <div className="shell">
        <Reveal>
          <SectionHeading
            eyebrow="Deep Dives"
            title="Engineering"
            accentWord="case studies"
            description="Architecture decisions, trade-offs, and technical challenges behind my strongest enterprise and frontend work."
          />
        </Reveal>

        <div className="mb-6 flex flex-wrap gap-2" role="tablist" aria-label="Engineering case studies">
          {CASE_STUDIES.map((study) => {
            const Icon = study.icon;
            const selected = study.id === activeId;
            return (
              <button
                key={study.id}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => setActiveId(study.id)}
                className={`inline-flex items-center gap-2 rounded-xl border px-4 py-2.5 text-xs font-semibold transition ${
                  selected
                    ? 'border-accent bg-accent text-white dark:text-zinc-950'
                    : 'border-line bg-surface text-muted hover:border-accent/45 hover:text-ink'
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                {study.label}
              </button>
            );
          })}
        </div>

        <SpotlightCard className="p-6 sm:p-8" role="tabpanel">
          <div className="flex flex-wrap items-start justify-between gap-4 border-b border-line pb-5">
            <div className="min-w-0">
              <div className="mb-2 inline-flex items-center gap-2">
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-accent/15 text-accent">
                  <ActiveIcon className="h-4 w-4" />
                </span>
                <Badge variant="accent">Case Study</Badge>
              </div>
              <h3 className="font-display text-2xl font-bold text-ink sm:text-3xl">
                {active.title}
              </h3>
              <p className="mt-1 text-sm text-muted">{active.subtitle}</p>
            </div>
          </div>

          <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {active.metrics.map((metric) => (
              <div key={metric.label} className="rounded-xl border border-line bg-canvas p-3.5">
                <p className="font-display text-base font-bold text-accent sm:text-lg">
                  {metric.value}
                </p>
                <p className="font-mono text-[10px] uppercase tracking-wider text-muted">
                  {metric.label}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-6 grid gap-5 lg:grid-cols-3">
            {active.sections.map((section) => (
              <div key={section.heading} className="rounded-xl border border-line bg-canvas/70 p-4">
                <h4 className="font-mono text-[11px] font-semibold uppercase tracking-wider text-accent">
                  {section.heading}
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-muted">{section.body}</p>
              </div>
            ))}
          </div>

          <div className="mt-6 flex flex-col gap-5 border-t border-line pt-5 lg:flex-row lg:items-start lg:justify-between">
            <ul className="space-y-2 lg:max-w-2xl">
              {active.bullets.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-xs leading-relaxed text-ink/90 sm:text-sm">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="flex flex-wrap gap-1.5 lg:max-w-md lg:justify-end">
              {active.stack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-lg border border-line bg-elevated px-2.5 py-1 font-mono text-[10px] text-ink/90"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </SpotlightCard>
      </div>
    </section>
  );
};

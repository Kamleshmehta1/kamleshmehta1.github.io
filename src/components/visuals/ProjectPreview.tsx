import React from 'react';
import type { ProjectVisualType } from '../../types/portfolio';

export const ProjectPreview: React.FC<{
  type: ProjectVisualType;
  imageUrl?: string;
  alt?: string;
  caption?: string;
}> = ({ type, imageUrl, alt = 'Project preview', caption }) => {
  if (imageUrl) {
    return (
      <figure className="overflow-hidden rounded-xl border border-line bg-canvas">
        <div className="aspect-[16/9] max-h-44 w-full overflow-hidden">
          <img
            src={imageUrl}
            alt={alt}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
          />
        </div>
        {caption && (
          <figcaption className="border-t border-line px-3 py-1.5 font-mono text-[11px] text-muted sm:text-[10px]">
            {caption}
          </figcaption>
        )}
      </figure>
    );
  }

  if (type === 'cfrs') {
    return (
      <div className="h-40 w-full rounded-xl border border-line bg-canvas p-3.5">
        <div className="flex items-center justify-between border-b border-line pb-2 font-mono text-[10px]">
          <span className="font-semibold text-accent">CFRS • BOOTSTRAP UI</span>
          <span className="text-muted">70+ screens</span>
        </div>
        <div className="mt-3 grid grid-cols-3 gap-2">
          {[
            ['Committees', '142'],
            ['Filings', '1.8k'],
            ['Imports', 'Bulk'],
          ].map(([label, value]) => (
            <div key={label} className="rounded-lg border border-line bg-surface p-2">
              <div className="font-mono text-[9px] text-muted">{label}</div>
              <div className="mt-1 font-display text-sm font-bold text-ink">{value}</div>
            </div>
          ))}
        </div>
        <div className="mt-3 flex h-7 items-end gap-1.5">
          {[38, 65, 50, 88, 70, 96, 62, 84, 78, 92].map((h, i) => (
            <div
              key={i}
              className="flex-1 rounded-t bg-accent/45"
              style={{ height: `${h}%` }}
            />
          ))}
        </div>
      </div>
    );
  }

  if (type === 'sfi') {
    return (
      <div className="h-40 w-full rounded-xl border border-line bg-canvas p-3.5">
        <div className="flex items-center justify-between border-b border-line pb-2 font-mono text-[10px]">
          <span className="font-semibold text-accent">SFI • MATERIAL UI</span>
          <span className="text-muted">Multi-Schedule</span>
        </div>
        <div className="mt-3 space-y-2.5">
          {[
            ['Schedule A — Property', '92%'],
            ['Schedule B — Investments', '76%'],
            ['Amendments & Audits', '64%'],
          ].map(([label, width]) => (
            <div key={label}>
              <div className="mb-1 flex justify-between font-mono text-[9px] text-muted">
                <span>{label}</span>
                <span className="text-accent">Verified</span>
              </div>
              <div className="h-1.5 w-full rounded-full bg-elevated">
                <div className="h-full rounded-full bg-accent/75" style={{ width }} />
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (type === 'lds') {
    return (
      <div className="h-40 w-full rounded-xl border border-line bg-canvas p-3.5">
        <div className="flex items-center justify-between border-b border-line pb-2 font-mono text-[10px]">
          <span className="font-semibold text-accent">LDS • MATERIAL UI</span>
          <span className="text-muted">4 Roles</span>
        </div>
        <div className="mt-3 grid grid-cols-2 gap-2">
          {['Lobbyist', 'Employer', 'Client', 'Clerk'].map((role) => (
            <div
              key={role}
              className="flex items-center justify-between rounded-lg border border-line bg-surface px-3 py-2"
            >
              <span className="font-mono text-[10px] text-ink">{role}</span>
              <span className="h-2 w-2 rounded-full bg-accent" />
            </div>
          ))}
        </div>
        <p className="mt-2.5 text-center font-mono text-[9px] text-muted">
          Keycloak / OIDC • Filing Cycles • Expenses
        </p>
      </div>
    );
  }

  if (type === 'ems') {
    return (
      <div className="h-40 w-full rounded-xl border border-line bg-canvas p-3.5">
        <div className="flex items-center justify-between border-b border-line pb-2 font-mono text-[10px]">
          <span className="font-semibold text-accent">EMS • UI ENGINEERING</span>
          <span className="text-muted">Dedicated UI</span>
        </div>
        <div className="mt-3 grid grid-cols-2 gap-2">
          {['Responsive Grid', 'Forms & Modals', 'Accessible Views', 'Reusable Tokens'].map(
            (label) => (
              <div
                key={label}
                className="rounded-lg border border-line bg-surface px-2.5 py-2.5 font-mono text-[9px] text-ink/90"
              >
                {label}
              </div>
            )
          )}
        </div>
      </div>
    );
  }

  if (type === 'scanner') {
    return (
      <div className="h-40 w-full rounded-xl border border-line bg-canvas p-3.5">
        <div className="flex items-center justify-between border-b border-line pb-2 font-mono text-[10px]">
          <span className="font-semibold text-accent">scan-app-file-generate</span>
          <span className="text-muted">Internal NPM</span>
        </div>
        <div className="mt-3.5 flex items-center gap-1.5 font-mono text-[9px]">
          {['TWAIN', 'Worker', 'Canvas', 'IDB'].map((stage, i) => (
            <React.Fragment key={stage}>
              <div className="flex-1 rounded-lg border border-accent/35 bg-accent/10 py-3 text-center font-semibold text-ink">
                {stage}
              </div>
              {i < 3 && <span className="text-accent">→</span>}
            </React.Fragment>
          ))}
        </div>
        <div className="mt-3 rounded-lg bg-elevated px-2.5 py-1.5 font-mono text-[9px] text-muted">
          PDF.js + Vite library build → Nexus registry
        </div>
      </div>
    );
  }

  if (type === 'payment') {
    return (
      <div className="h-40 w-full rounded-xl border border-line bg-canvas p-3.5">
        <div className="flex items-center justify-between border-b border-line pb-2 font-mono text-[10px]">
          <span className="font-semibold text-accent">PAID • STRIPE.JS</span>
          <span className="text-muted">Billing</span>
        </div>
        <div className="mt-3 grid grid-cols-2 gap-2">
          <div className="rounded-lg border border-line bg-surface p-2.5">
            <div className="font-mono text-[9px] text-muted">Subscriptions</div>
            <div className="mt-0.5 font-display text-sm font-bold text-ink">Recurring</div>
          </div>
          <div className="rounded-lg border border-line bg-surface p-2.5">
            <div className="font-mono text-[9px] text-muted">Invoices</div>
            <div className="mt-0.5 font-display text-sm font-bold text-accent">Tax Rules</div>
          </div>
        </div>
        <div className="mt-3 flex flex-wrap gap-1.5 font-mono text-[9px] text-muted">
          {['Charges', 'Disputes', 'Payouts', 'Checkout'].map((item) => (
            <span key={item} className="rounded border border-line px-1.5 py-0.5">
              {item}
            </span>
          ))}
        </div>
      </div>
    );
  }

  if (type === 'chart') {
    return (
      <div className="h-40 w-full rounded-xl border border-line bg-canvas p-3.5">
        <div className="flex items-center justify-between border-b border-line pb-2 font-mono text-[10px]">
          <span className="font-semibold text-accent">D3.JS • OHLC</span>
          <span className="text-muted">Streaming</span>
        </div>
        <svg viewBox="0 0 240 82" className="mt-2.5 h-24 w-full">
          {[
            [18, 22, 62, 34, 48, true],
            [46, 28, 68, 52, 38, false],
            [74, 16, 54, 24, 42, true],
            [102, 24, 62, 48, 30, false],
            [130, 16, 50, 22, 38, true],
            [158, 12, 44, 30, 18, true],
            [186, 18, 56, 26, 40, false],
            [214, 10, 42, 16, 30, true],
          ].map(([x, h, l, o, c, up], idx) => {
            const color = up ? 'rgb(var(--accent-soft-rgb))' : '#f43f5e';
            const open = Number(o);
            const close = Number(c);
            return (
              <g key={idx}>
                <line x1={Number(x)} x2={Number(x)} y1={Number(h)} y2={Number(l)} stroke={color} strokeWidth="1.6" />
                <rect
                  x={Number(x) - 5.5}
                  y={Math.min(open, close)}
                  width="11"
                  height={Math.max(4, Math.abs(close - open))}
                  rx="2"
                  fill={color}
                  fillOpacity="0.9"
                />
              </g>
            );
          })}
        </svg>
      </div>
    );
  }

  return (
    <div className="h-40 w-full rounded-xl border border-line bg-canvas p-3.5">
      <div className="flex items-center justify-between border-b border-line pb-2 font-mono text-[10px]">
        <span className="font-semibold text-accent">IOT • TCP/IP</span>
        <span className="text-muted">Edge → Cloud</span>
      </div>
      <svg viewBox="0 0 240 82" className="mt-2.5 h-24 w-full">
        <polyline
          fill="none"
          stroke="rgb(var(--accent-soft-rgb))"
          strokeWidth="2.2"
          points="0,56 26,48 52,58 78,30 104,40 130,22 156,36 182,26 208,32 238,16"
        />
        {[78, 130, 238].map((cx, i) => (
          <circle
            key={cx}
            cx={cx}
            cy={[30, 22, 16][i]}
            r="3.8"
            fill="rgb(var(--accent-soft-rgb))"
          />
        ))}
      </svg>
    </div>
  );
};

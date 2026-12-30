import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowDownRight,
  Check,
  Clock,
  Code2,
  Copy,
  FileText,
  Github,
  Linkedin,
  Mail,
  MapPin,
} from 'lucide-react';
import { getCareerAvailability, getStatusMeta } from '../../constants/availability';
import { LANGUAGE_COLORS } from '../../constants/themes';
import { usePortfolio } from '../../context/PortfolioContext';
import { useLocalClock } from '../../hooks/useLocalClock';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';
import { SpotlightCard } from '../ui/SpotlightCard';

const SNAPSHOT_TABS = [
  {
    id: 'scale',
    label: 'At a Glance',
    code: `Enterprise Scope (BrightPeers):
  Projects : CFRS, SFI, LDS
  Scale    : 70+ screens · 85 routes
  Library  : ~100 reusable components
  Hooks    : 31 unique (27 shared)
  Auth     : JWT, MS Identity, Keycloak, OIDC`,
  },
  {
    id: 'lib',
    label: 'NPM Library',
    code: `Package: scan-app-file-generate
  Type   : Internal TS scanning library
  Stack  : Dynamsoft SDK + TWAIN + PDF.js
  Speed  : Web Workers + OffscreenCanvas
  Cache  : IndexedDB batch reordering
  Publish: Internal Nexus Repository`,
  },
  {
    id: 'focus',
    label: 'Tech Focus',
    code: `Core Strengths:
  UI     : React.js, TypeScript, MUI, Bootstrap
  State  : Redux, Redux Toolkit, RTK Query
  Data   : D3.js charts, REST API integration
  Back   : ASP.NET Core, C#, SQL, Node/Express
  DevOps : Jenkins, Nexus, Docker, Azure DevOps`,
  },
];

export const HeroSection: React.FC = () => {
  const { data, githubProfile, githubRepos, githubLive, showToast } = usePortfolio();
  const { profile, stats } = data;
  const availability = getCareerAvailability(profile);
  const statusMeta = getStatusMeta(availability.status);
  const localTime = useLocalClock(profile.timezone);

  const [roleIdx, setRoleIdx] = useState(0);
  const [copied, setCopied] = useState(false);
  const [activeTab, setActiveTab] = useState('scale');

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;
    const roles = profile.rotatingRoles.length ? profile.rotatingRoles : [profile.role];
    const id = window.setInterval(() => {
      setRoleIdx((prev) => (prev + 1) % roles.length);
    }, 3200);
    return () => window.clearInterval(id);
  }, [profile.rotatingRoles, profile.role]);

  const topLanguages = useMemo(() => {
    const counts: Record<string, number> = {};
    for (const repo of githubRepos) {
      if (repo.language) {
        counts[repo.language] = (counts[repo.language] || 0) + 1;
      }
    }
    const total = Object.values(counts).reduce((sum, n) => sum + n, 0) || 1;
    return Object.entries(counts)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 4)
      .map(([name, count]) => ({
        name,
        pct: Math.round((count / total) * 100),
        color: LANGUAGE_COLORS[name] || '#10b981',
      }));
  }, [githubRepos]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      showToast(`Copied ${profile.email}`);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      showToast(profile.email, 'info');
    }
  };

  const handleResume = () => {
    if (profile.resumePdfUrl) {
      window.open(profile.resumePdfUrl, '_blank', 'noopener,noreferrer');
    } else {
      window.print();
    }
  };

  const activeRole =
    profile.rotatingRoles[roleIdx % Math.max(profile.rotatingRoles.length, 1)] ||
    profile.role;

  const snippet = SNAPSHOT_TABS.find((t) => t.id === activeTab) || SNAPSHOT_TABS[0];

  return (
    <section id="hero" className="relative pb-16 pt-24 sm:pb-20 sm:pt-28 lg:pb-24">
      <div className="pointer-events-none absolute inset-0 grid-backdrop opacity-60 [mask-image:radial-gradient(ellipse_at_top,black_25%,transparent_75%)]" />
      <div className="pointer-events-none absolute left-1/4 top-0 h-[360px] w-[620px] -translate-x-1/2 rounded-full bg-accent/10 blur-[130px]" />

      <div className="shell relative">
        <div className="grid gap-4 lg:grid-cols-12 lg:gap-5">
          <SpotlightCard className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-8 lg:p-10">
            <div>
              <div className="flex flex-wrap items-center gap-3">
                {availability.visible && (
                  <button
                    type="button"
                    onClick={() =>
                      document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })
                    }
                    className={`inline-flex items-center gap-2 rounded-full border px-3 py-1 font-mono text-[11px] font-medium transition hover:brightness-110 ${statusMeta.pillClass}`}
                  >
                    <span className={`h-2 w-2 rounded-full ${statusMeta.dotClass}`} />
                    {statusMeta.label}
                  </button>
                )}
              </div>

              <p className="mt-4 font-mono text-xs font-medium uppercase tracking-[0.14em] text-accent">
                {profile.role}
              </p>

              <h1 className="mt-2 font-display text-4xl font-bold tracking-tight text-ink sm:text-5xl xl:text-[4rem] xl:leading-[1.03]">
                {profile.name} builds{' '}
                <span className="font-serif text-[1.1em] font-normal italic text-accent">
                  resilient
                </span>{' '}
                web systems.
              </h1>

              <p className="mt-5 max-w-4xl text-sm leading-relaxed text-muted sm:text-base lg:text-[17px]">
                {profile.summary}
              </p>

              <p className="mt-3 font-mono text-[11px] text-ink/75">
                Focus: <span className="text-accent">{activeRole}</span>
              </p>

              <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2 font-mono text-xs text-muted">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="h-3.5 w-3.5 text-accent" />
                  {profile.location}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="h-3.5 w-3.5 text-accent" />
                  {localTime || 'IST'}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Code2 className="h-3.5 w-3.5 text-accent" />
                  {profile.tagline}
                </span>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-6">
              <div className="flex flex-wrap items-center gap-2.5">
                <Button
                  variant="primary"
                  onClick={() =>
                    document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })
                  }
                >
                  View Projects
                  <ArrowDownRight className="h-4 w-4" />
                </Button>
                <Button variant="secondary" onClick={handleResume}>
                  <FileText className="h-4 w-4 text-accent" />
                  {profile.resumePdfUrl ? 'Download Resume' : 'Print / Save Resume'}
                </Button>
                <Button
                  variant="accent-outline"
                  onClick={() => {
                    const input = document.getElementById('c-name');
                    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
                    if (input) window.setTimeout(() => input.focus(), 450);
                  }}
                >
                  <Mail className="h-4 w-4" />
                  Let&apos;s Connect
                </Button>
                <Button variant="ghost" onClick={handleCopyEmail} className="max-w-full font-mono text-xs">
                  {copied ? (
                    <>
                      <Check className="h-4 w-4 shrink-0 text-accent" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4 shrink-0" />
                      <span className="truncate">{profile.email}</span>
                    </>
                  )}
                </Button>
              </div>

              <div className="flex items-center gap-2">
                <a
                  href={profile.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub profile"
                  className="flex h-10 w-10 items-center justify-center rounded-xl border border-line bg-canvas text-muted transition hover:border-accent/45 hover:text-accent"
                >
                  <Github className="h-4 w-4" />
                </a>
                <a
                  href={profile.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn profile"
                  className="flex h-10 w-10 items-center justify-center rounded-xl border border-line bg-canvas text-muted transition hover:border-accent/45 hover:text-accent"
                >
                  <Linkedin className="h-4 w-4" />
                </a>
                <a
                  href={profile.leetcodeUrl || profile.leetcodeRepoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LeetCode profile"
                  className="inline-flex h-10 items-center gap-1.5 rounded-xl border border-line bg-canvas px-3 font-mono text-xs text-muted transition hover:border-accent/45 hover:text-accent"
                >
                  <Code2 className="h-3.5 w-3.5" />
                  LeetCode
                </a>
                <a
                  href={`mailto:${profile.email}`}
                  aria-label="Send email"
                  className="flex h-10 w-10 items-center justify-center rounded-xl border border-line bg-canvas text-muted transition hover:border-accent/45 hover:text-accent"
                >
                  <Mail className="h-4 w-4" />
                </a>
              </div>
            </div>
          </SpotlightCard>

          <SpotlightCard className="flex flex-col justify-between p-6 lg:col-span-4">
            <div>
              <div className="flex items-center gap-3.5">
                <img
                  src={profile.avatarUrl || githubProfile.avatar_url}
                  alt={profile.name}
                  width={56}
                  height={56}
                  decoding="async"
                  fetchPriority="high"
                  className="h-14 w-14 rounded-2xl border border-accent/35 object-cover"
                />
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <h2 className="truncate font-display text-base font-semibold text-ink">
                      @{profile.githubUsername}
                    </h2>
                    <Badge variant="accent">{githubLive ? 'LIVE' : 'SYNC'}</Badge>
                  </div>
                  <p className="mt-0.5 truncate text-xs text-muted">
                    {githubProfile.public_repos} public repos · {profile.leetcodeSolved} LeetCode
                  </p>
                </div>
              </div>

              {topLanguages.length > 0 && (
                <div className="mt-6">
                  <div className="mb-2 flex items-center justify-between font-mono text-[10px] uppercase tracking-wider text-muted">
                    <span>GitHub Languages</span>
                    <span>{githubRepos.length} repos</span>
                  </div>
                  <div className="flex h-2 w-full overflow-hidden rounded-full bg-elevated">
                    {topLanguages.map((lang) => (
                      <div
                        key={lang.name}
                        style={{
                          width: `${Math.max(lang.pct, 4)}%`,
                          backgroundColor: lang.color,
                        }}
                        title={`${lang.name}: ${lang.pct}%`}
                      />
                    ))}
                  </div>
                  <div className="mt-2.5 flex flex-wrap gap-x-3 gap-y-1">
                    {topLanguages.map((lang) => (
                      <span
                        key={lang.name}
                        className="inline-flex items-center gap-1.5 font-mono text-[10px] text-muted"
                      >
                        <span
                          className="h-2 w-2 rounded-full"
                          style={{ backgroundColor: lang.color }}
                        />
                        {lang.name} {lang.pct}%
                      </span>
                    ))}
                  </div>
                </div>
              )}
              <div className="mt-5 grid grid-cols-2 gap-2.5">
                <div className="rounded-xl border border-line bg-canvas/80 p-3">
                  <p className="font-mono text-[9px] uppercase tracking-wider text-muted">
                    Primary Focus
                  </p>
                  <p className="mt-1 text-xs font-semibold text-ink">
                    React &amp; TypeScript
                  </p>
                </div>
                <div className="rounded-xl border border-line bg-canvas/80 p-3">
                  <p className="font-mono text-[9px] uppercase tracking-wider text-muted">
                    Work Mode
                  </p>
                  <p className="mt-1 truncate text-xs font-semibold text-ink">
                    {availability.workModes.join(' · ')}
                  </p>
                </div>
                <div className="rounded-xl border border-line bg-canvas/80 p-3">
                  <p className="font-mono text-[9px] uppercase tracking-wider text-muted">
                    Preferred Role
                  </p>
                  <p className="mt-1 truncate text-xs font-semibold text-ink">
                    {availability.preferredRoles[0] || 'Senior Frontend Engineer'}
                  </p>
                </div>
                <div className="rounded-xl border border-line bg-canvas/80 p-3">
                  <p className="font-mono text-[9px] uppercase tracking-wider text-muted">
                    Location
                  </p>
                  <p className="mt-1 truncate text-xs font-semibold text-ink">
                    {availability.preferredLocations.join(', ')}
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-5 overflow-hidden rounded-xl border border-line bg-canvas">
              <div className="flex items-center justify-between border-b border-line px-2 py-1.5">
                <div className="flex items-center gap-1">
                  {SNAPSHOT_TABS.map((tab) => (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setActiveTab(tab.id)}
                      className={`rounded-md px-2.5 py-1 font-mono text-[10px] font-medium transition ${
                        activeTab === tab.id
                          ? 'bg-accent/15 text-accent'
                          : 'text-muted hover:text-ink'
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>
                <span className="hidden pr-1 font-mono text-[9px] uppercase tracking-wider text-muted sm:inline">
                  Overview
                </span>
              </div>
              <pre className="overflow-x-auto p-3.5 font-mono text-[11px] leading-relaxed text-ink/90">
                <code>{snippet.code}</code>
              </pre>
            </div>
          </SpotlightCard>
        </div>

        <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:mt-5 lg:grid-cols-6 lg:gap-4">
          {stats.map((stat) => (
            <SpotlightCard key={stat.id} className="p-4 sm:p-5">
              <p className="font-display text-2xl font-bold tracking-tight text-ink sm:text-3xl">
                {stat.value}
              </p>
              <p className="mt-1 text-xs font-semibold text-accent">{stat.label}</p>
              <p className="mt-1 text-[11px] leading-snug text-muted">{stat.detail}</p>
            </SpotlightCard>
          ))}
        </div>
      </div>
    </section>
  );
};

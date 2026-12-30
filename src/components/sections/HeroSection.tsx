import React, { useMemo, useState } from 'react';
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
  const shortCity = profile.location.split(',')[0].trim();

  const [copied, setCopied] = useState(false);
  const [activeTab, setActiveTab] = useState('scale');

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

  const snippet = SNAPSHOT_TABS.find((t) => t.id === activeTab) || SNAPSHOT_TABS[0];

  return (
    <section id="hero" className="relative pb-12 pt-20 sm:pb-20 sm:pt-28 lg:pb-24">
      <div className="pointer-events-none absolute inset-0 grid-backdrop opacity-60 [mask-image:radial-gradient(ellipse_at_top,black_25%,transparent_75%)]" />
      <div className="pointer-events-none absolute left-1/4 top-0 h-[360px] w-[620px] -translate-x-1/2 rounded-full bg-accent/10 blur-[130px]" />

      <div className="shell relative">
        <div className="grid gap-4 lg:grid-cols-12 lg:gap-5">
          <SpotlightCard className="flex flex-col justify-between p-5 sm:p-8 lg:col-span-8 lg:p-10">
            <div>
              {availability.visible && (
                <button
                  type="button"
                  onClick={() =>
                    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })
                  }
                  className={`group -mx-5 -mt-5 mb-5 flex w-[calc(100%+2.5rem)] items-center justify-between gap-3 border-b px-5 py-3 text-left transition sm:-mx-8 sm:-mt-8 sm:mb-6 sm:w-[calc(100%+4rem)] sm:px-8 lg:-mx-10 lg:-mt-10 lg:w-[calc(100%+5rem)] lg:px-10 ${
                    availability.status === 'actively_looking'
                      ? 'border-emerald-500/30 bg-emerald-500/10 hover:bg-emerald-500/15'
                      : availability.status === 'open'
                      ? 'border-accent/25 bg-accent/10 hover:bg-accent/15'
                      : availability.status === 'hiring'
                      ? 'border-sky-500/25 bg-sky-500/10 hover:bg-sky-500/15'
                      : 'border-line/80 bg-elevated/50 hover:bg-elevated'
                  }`}
                >
                  <span className="inline-flex min-w-0 items-center gap-2.5">
                    <span className="relative flex h-2.5 w-2.5 shrink-0">
                      {availability.status === 'actively_looking' && (
                        <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-80 motion-safe:animate-ping" />
                      )}
                      <span
                        className={`relative inline-flex h-2.5 w-2.5 rounded-full ${statusMeta.dotClass}`}
                      />
                    </span>
                    <span
                      className={`truncate font-display text-[13.5px] font-bold tracking-tight sm:text-sm ${
                        availability.status === 'actively_looking'
                          ? 'text-emerald-600 dark:text-emerald-400'
                          : availability.status === 'open'
                          ? 'text-accent'
                          : availability.status === 'hiring'
                          ? 'text-sky-600 dark:text-sky-400'
                          : 'text-ink'
                      }`}
                    >
                      {statusMeta.label}
                    </span>
                  </span>

                  <span className="inline-flex shrink-0 items-center gap-2 font-mono text-[11px] font-medium text-ink/75">
                    {availability.status !== 'not_looking' && (
                      <span>
                        {availability.employmentTypes[0] || 'Full-time'} ·{' '}
                        {availability.preferredLocations[0] || 'India'}
                      </span>
                    )}
                    <ArrowDownRight
                      className={`h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5 ${
                        availability.status === 'actively_looking'
                          ? 'text-emerald-600 dark:text-emerald-400'
                          : 'text-muted'
                      }`}
                    />
                  </span>
                </button>
              )}

              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-accent sm:text-xs">
                  {profile.role.split('|').map((part, idx) => (
                    <span
                      key={part.trim()}
                      className={`items-center gap-2 whitespace-nowrap ${
                        idx === 0 ? 'inline-flex' : 'hidden sm:inline-flex'
                      }`}
                    >
                      {idx > 0 && (
                        <span className="opacity-40" aria-hidden="true">
                          /
                        </span>
                      )}
                      {part.trim()}
                    </span>
                  ))}
                </div>

                <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-muted">
                  <MapPin className="h-3 w-3 shrink-0 text-accent" />
                  <span>{shortCity}</span>
                  <span className="opacity-40" aria-hidden="true">·</span>
                  <Clock className="h-3 w-3 shrink-0 text-accent" />
                  <span className="tabular-nums">{localTime || 'IST'}</span>
                </span>
              </div>

              <h1 className="mt-2.5 [text-wrap:balance] font-display text-[2.05rem] font-bold leading-[1.08] tracking-tight text-ink sm:mt-3 sm:text-5xl xl:text-[4rem] xl:leading-[1.03]">
                {profile.name} builds{' '}
                <span className="font-serif text-[1.1em] font-normal italic text-accent">
                  resilient
                </span>{' '}
                web systems.
              </h1>

              <p className="mt-4 max-w-4xl text-[15px] leading-relaxed text-muted sm:mt-5 sm:text-base lg:text-[17px]">
                {profile.summary}
              </p>

              <div className="mt-4 flex flex-wrap gap-1.5 sm:mt-5">
                {profile.tagline
                  .split('•')
                  .map((item) => item.trim())
                  .filter(Boolean)
                  .map((skill) => (
                    <span
                      key={skill}
                      className="whitespace-nowrap rounded-md border border-line bg-canvas px-2.5 py-1 font-mono text-[11px] text-ink/85"
                    >
                      {skill}
                    </span>
                  ))}
              </div>
            </div>

            <div className="mt-6 flex flex-col gap-3 border-t border-line pt-5 sm:mt-8 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between sm:gap-4 sm:pt-6">
              <div className="grid grid-cols-1 gap-2.5 sm:flex sm:flex-wrap sm:items-center">
                <Button
                  variant="primary"
                  className="min-h-[44px] w-full sm:min-h-0 sm:w-auto"
                  onClick={() =>
                    document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })
                  }
                >
                  View Projects
                  <ArrowDownRight className="h-4 w-4" />
                </Button>
                <div className="grid grid-cols-1 gap-2.5 min-[440px]:grid-cols-2 sm:contents">
                  <Button
                    variant="secondary"
                    className="min-h-[44px] w-full px-3.5 text-sm sm:min-h-0 sm:w-auto sm:px-4"
                    onClick={handleResume}
                  >
                    <FileText className="h-4 w-4 shrink-0 text-accent" />
                    <span>{profile.resumePdfUrl ? 'Download Resume' : 'Print Resume'}</span>
                  </Button>
                  <Button
                    variant="accent-outline"
                    className="min-h-[44px] w-full px-3.5 text-sm sm:min-h-0 sm:w-auto sm:px-4"
                    onClick={() => {
                      const input = document.getElementById('c-name');
                      document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
                      if (input) window.setTimeout(() => input.focus(), 450);
                    }}
                  >
                    <Mail className="h-4 w-4 shrink-0" />
                    <span>Let&apos;s Connect</span>
                  </Button>
                </div>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="flex min-h-[42px] w-full items-center justify-between gap-2 rounded-xl border border-line bg-canvas/80 px-3.5 py-2 font-mono text-xs text-muted transition hover:border-accent/45 hover:text-ink sm:min-h-0 sm:w-auto sm:justify-start sm:border-transparent sm:bg-transparent sm:px-2"
                >
                  <span className="inline-flex min-w-0 items-center gap-2">
                    <Mail className="h-3.5 w-3.5 shrink-0 text-accent sm:hidden" />
                    <span className="truncate text-ink/90 sm:text-muted">{profile.email}</span>
                  </span>
                  <span className="inline-flex shrink-0 items-center gap-1 rounded-md border border-line bg-elevated px-2 py-0.5 text-[10px] text-ink/80 sm:border-0 sm:bg-transparent sm:p-0">
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-accent" />
                        <span className="text-accent">Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3 w-3" />
                        <span className="sm:hidden">Copy</span>
                      </>
                    )}
                  </span>
                </button>
              </div>

              <div className="grid grid-cols-3 gap-2 sm:flex sm:items-center">
                <a
                  href={profile.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub profile"
                  className="inline-flex h-11 items-center justify-center gap-1.5 rounded-xl border border-line bg-canvas px-2 text-xs font-medium text-muted transition hover:border-accent/45 hover:text-accent sm:h-10 sm:w-10 sm:px-0"
                >
                  <Github className="h-4 w-4 shrink-0" />
                  <span className="sm:hidden">GitHub</span>
                </a>
                <a
                  href={profile.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn profile"
                  className="inline-flex h-11 items-center justify-center gap-1.5 rounded-xl border border-line bg-canvas px-2 text-xs font-medium text-muted transition hover:border-accent/45 hover:text-accent sm:h-10 sm:w-10 sm:px-0"
                >
                  <Linkedin className="h-4 w-4 shrink-0" />
                  <span className="sm:hidden">LinkedIn</span>
                </a>
                <a
                  href={profile.leetcodeUrl || profile.leetcodeRepoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LeetCode profile"
                  className="inline-flex h-11 items-center justify-center gap-1.5 rounded-xl border border-line bg-canvas px-2 text-xs font-medium text-muted transition hover:border-accent/45 hover:text-accent sm:h-10 sm:px-3 sm:font-mono"
                >
                  <Code2 className="h-4 w-4 shrink-0" />
                  <span>LeetCode</span>
                </a>
                <a
                  href={`mailto:${profile.email}`}
                  aria-label="Send email"
                  className="hidden h-10 w-10 items-center justify-center rounded-xl border border-line bg-canvas text-muted transition hover:border-accent/45 hover:text-accent sm:flex"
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
              <div className="mt-5 hidden grid-cols-2 gap-2.5 sm:grid">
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

            <div className="mt-5 min-w-0 overflow-hidden rounded-xl border border-line bg-canvas">
              <div className="flex items-center justify-between gap-2 border-b border-line px-2 py-1.5">
                <div className="flex flex-1 flex-wrap items-center gap-1">
                  {SNAPSHOT_TABS.map((tab) => (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setActiveTab(tab.id)}
                      className={`min-h-[36px] flex-1 whitespace-nowrap rounded-md px-2 py-1 font-mono text-[10.5px] font-medium transition sm:min-h-0 sm:flex-none sm:px-2.5 sm:text-[10px] ${
                        activeTab === tab.id
                          ? 'bg-accent/15 text-accent'
                          : 'text-muted hover:text-ink'
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>
                <span className="hidden shrink-0 pr-1 font-mono text-[9px] uppercase tracking-wider text-muted sm:inline">
                  Overview
                </span>
              </div>
              <pre className="w-full overflow-x-auto p-3.5 font-mono text-[10.5px] leading-relaxed text-ink/90 sm:text-[11px]">
                <code>{snippet.code}</code>
              </pre>
            </div>
          </SpotlightCard>
        </div>

        <div className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-3 sm:gap-3 lg:mt-5 lg:grid-cols-6 lg:gap-4">
          {stats.map((stat) => (
            <SpotlightCard key={stat.id} className="flex h-full flex-col justify-between p-3.5 sm:p-5">
              <div>
                <p className="font-display text-2xl font-bold tracking-tight text-ink sm:text-3xl">
                  {stat.value}
                </p>
                <p className="mt-1 text-xs font-semibold leading-snug text-accent">{stat.label}</p>
              </div>
              <p className="mt-1.5 text-[11px] leading-snug text-muted">{stat.detail}</p>
            </SpotlightCard>
          ))}
        </div>
      </div>
    </section>
  );
};

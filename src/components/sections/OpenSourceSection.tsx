import React, { useMemo, useState } from 'react';
import { ArrowUpRight, GitFork, Github, Search, Star } from 'lucide-react';
import { LANGUAGE_COLORS } from '../../constants/themes';
import { usePortfolio } from '../../context/PortfolioContext';
import { formatShortDate, isNoiseRepo, prettifyRepoName } from '../../utils/formatters';
import { Reveal } from '../ui/Reveal';
import { SectionHeading } from '../ui/SectionHeading';
import { SpotlightCard } from '../ui/SpotlightCard';

type SortKey = 'pushed' | 'stars' | 'name';

export const OpenSourceSection: React.FC = () => {
  const { data, githubProfile, githubRepos, githubLoading, githubLive } = usePortfolio();
  const [curatedOnly, setCuratedOnly] = useState(data.githubConfig.curatedOnlyByDefault);
  const [language, setLanguage] = useState('All');
  const [search, setSearch] = useState('');
  const [sortBy, setSortBy] = useState<SortKey>('pushed');
  const [limit, setLimit] = useState(6);
  const [expandedRepoIds, setExpandedRepoIds] = useState<number[]>([]);

  const toggleRepoDesc = (id: number) => {
    setExpandedRepoIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const nonForkRepos = useMemo(
    () => githubRepos.filter((repo) => !repo.fork && !repo.archived),
    [githubRepos]
  );

  const languages = useMemo(() => {
    const unique = new Set<string>();
    for (const repo of nonForkRepos) {
      if (repo.language) unique.add(repo.language);
    }
    return ['All', ...Array.from(unique).sort()];
  }, [nonForkRepos]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    const featured = new Set(data.githubConfig.featuredRepoNames.map((n) => n.toLowerCase()));

    const list = nonForkRepos.filter((repo) => {
      if (curatedOnly) {
        const isFeatured = featured.has(repo.name.toLowerCase());
        const hasDesc = Boolean(repo.description?.trim());
        const noisy = isNoiseRepo(repo.name, data.githubConfig.hiddenRepoNames);
        if (noisy || (!isFeatured && !hasDesc && repo.stargazers_count === 0)) {
          return false;
        }
      }
      if (language !== 'All' && repo.language !== language) return false;
      if (!q) return true;
      return (
        repo.name.toLowerCase().includes(q) ||
        (repo.description || '').toLowerCase().includes(q) ||
        (repo.language || '').toLowerCase().includes(q)
      );
    });

    return [...list].sort((a, b) => {
      if (sortBy === 'stars') return b.stargazers_count - a.stargazers_count;
      if (sortBy === 'name') return a.name.localeCompare(b.name);
      const aFeat = featured.has(a.name.toLowerCase()) ? 1 : 0;
      const bFeat = featured.has(b.name.toLowerCase()) ? 1 : 0;
      if (curatedOnly && aFeat !== bFeat) return bFeat - aFeat;
      return b.pushed_at.localeCompare(a.pushed_at);
    });
  }, [nonForkRepos, curatedOnly, language, search, sortBy, data.githubConfig]);

  const visible = filtered.slice(0, limit);

  return (
    <section id="opensource" className="py-12 sm:py-16 lg:py-24">
      <div className="shell">
        <Reveal>
          <SectionHeading
            eyebrow="Open Source"
            title="Live GitHub"
            accentWord="repositories"
            description={`Synced directly from github.com/${githubProfile.login} (${nonForkRepos.length} active repositories). Toggle between curated highlights and the full list.`}
            action={
              <div className="flex w-full items-center justify-between gap-3 lg:w-auto lg:justify-end">
                <span className="inline-flex items-center gap-2 font-mono text-xs text-muted">
                  <span
                    className={`h-2 w-2 rounded-full ${
                      githubLive ? 'bg-accent' : 'bg-amber-400'
                    }`}
                  />
                  <span>{githubLoading ? 'Syncing…' : githubLive ? 'Live GitHub' : 'Snapshot'}</span>
                </span>
                <div className="inline-flex rounded-xl border border-line bg-surface p-1">
                  <button
                    type="button"
                    onClick={() => {
                      setCuratedOnly(true);
                      setLimit(6);
                    }}
                    className={`min-h-[36px] whitespace-nowrap rounded-lg px-3.5 py-1.5 text-xs font-medium transition sm:min-h-0 sm:px-3 ${
                      curatedOnly ? 'bg-accent text-white dark:text-zinc-950' : 'text-muted hover:text-ink'
                    }`}
                  >
                    Curated
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setCuratedOnly(false);
                      setLimit(15);
                    }}
                    className={`min-h-[36px] whitespace-nowrap rounded-lg px-3.5 py-1.5 text-xs font-medium transition sm:min-h-0 sm:px-3 ${
                      !curatedOnly ? 'bg-accent text-white dark:text-zinc-950' : 'text-muted hover:text-ink'
                    }`}
                  >
                    All ({nonForkRepos.length})
                  </button>
                </div>
              </div>
            }
          />
        </Reveal>

        <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap gap-1.5">
            {languages.slice(0, 6).map((lang) => (
              <button
                key={lang}
                type="button"
                onClick={() => setLanguage(lang)}
                className={`min-h-[40px] rounded-lg px-3 py-1.5 font-mono text-[11px] transition sm:min-h-0 sm:px-2.5 sm:py-1 ${
                  language === lang
                    ? 'bg-accent/15 text-accent ring-1 ring-accent/35'
                    : 'border border-line bg-surface text-muted hover:text-ink'
                }`}
              >
                {lang}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="relative min-w-0 flex-1 sm:w-56">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted" />
              <input
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search repos..."
                className="min-h-[40px] w-full rounded-xl border border-line bg-surface py-2 pl-8 pr-3 text-xs text-ink placeholder:text-muted focus:border-accent/55 focus:outline-none sm:min-h-0 sm:py-1.5"
              />
            </div>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortKey)}
              aria-label="Sort repositories"
              className="min-h-[40px] rounded-xl border border-line bg-surface px-3 py-2 font-mono text-[11px] text-ink focus:border-accent/55 focus:outline-none sm:min-h-0 sm:px-2.5 sm:py-1.5"
            >
              <option value="pushed">Recent</option>
              <option value="stars">Stars</option>
              <option value="name">A–Z</option>
            </select>
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {visible.map((repo) => (
            <SpotlightCard
              key={repo.id}
              className="group flex h-full flex-col justify-between p-5 hover:-translate-y-0.5"
            >
              <div>
                <div className="flex items-start justify-between gap-2">
                  <a
                    href={repo.html_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex min-h-[36px] min-w-0 items-center gap-2 rounded focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                  >
                    <Github className="h-4 w-4 shrink-0 text-accent" />
                    <h3 className="truncate font-display text-base font-semibold text-ink transition-colors group-hover:text-accent">
                      {prettifyRepoName(repo.name)}
                    </h3>
                  </a>
                  <div className="flex shrink-0 items-center gap-1.5">
                    {repo.homepage && /^https?:\/\//i.test(repo.homepage) && (
                      <a
                        href={repo.homepage}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Live demo for ${repo.name}`}
                        className="inline-flex min-h-[36px] items-center rounded-lg border border-accent/35 bg-accent/10 px-2.5 font-mono text-[10px] font-medium text-accent transition hover:bg-accent/20 sm:min-h-0 sm:rounded-md sm:px-2 sm:py-0.5"
                      >
                        Demo
                      </a>
                    )}
                    <a
                      href={repo.html_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`View ${repo.name} on GitHub`}
                      className="flex h-9 w-9 items-center justify-center rounded-lg text-muted transition hover:bg-elevated hover:text-accent sm:h-auto sm:w-auto sm:hover:bg-transparent"
                    >
                      <ArrowUpRight className="h-4 w-4" />
                    </a>
                  </div>
                </div>
                <p className="mt-0.5 truncate font-mono text-[10px] text-muted">{repo.name}</p>
                <p
                  className={`mt-2.5 text-xs leading-relaxed text-muted ${
                    expandedRepoIds.includes(repo.id) ? '' : 'line-clamp-2 min-h-[2.4rem]'
                  }`}
                >
                  {repo.description?.trim() || `Public ${repo.language || 'code'} repository.`}
                </p>
                {repo.description && repo.description.length > 90 && (
                  <button
                    type="button"
                    onClick={() => toggleRepoDesc(repo.id)}
                    className="mt-1 inline-flex min-h-[34px] items-center font-mono text-[11px] text-accent hover:underline sm:min-h-0"
                  >
                    {expandedRepoIds.includes(repo.id) ? 'Show less' : 'Read more'}
                  </button>
                )}
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-line pt-3 font-mono text-[11px] text-muted sm:text-[10px]">
                <span className="inline-flex items-center gap-1.5">
                  <span
                    className="h-2 w-2 rounded-full"
                    style={{
                      backgroundColor:
                        (repo.language && LANGUAGE_COLORS[repo.language]) || '#10b981',
                    }}
                  />
                  {repo.language || 'Code'}
                </span>
                <div className="flex items-center gap-3">
                  <span className="inline-flex items-center gap-1">
                    <Star className="h-3 w-3" />
                    {repo.stargazers_count}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <GitFork className="h-3 w-3" />
                    {repo.forks_count}
                  </span>
                  <span>{formatShortDate(repo.pushed_at)}</span>
                </div>
              </div>
            </SpotlightCard>
          ))}
        </div>

        {filtered.length > limit && (
          <div className="mt-7 text-center">
            <button
              type="button"
              onClick={() => setLimit((prev) => prev + 12)}
              className="min-h-[42px] rounded-xl border border-line bg-surface px-5 py-2 text-xs font-semibold text-ink transition hover:border-accent/45 hover:text-accent sm:min-h-0"
            >
              Show More ({filtered.length - limit} remaining)
            </button>
          </div>
        )}
      </div>
    </section>
  );
};

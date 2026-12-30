import React from 'react';
import { Code2, Crown, Server, Wrench } from 'lucide-react';
import { usePortfolio } from '../../context/PortfolioContext';
import { Reveal } from '../ui/Reveal';
import { SpotlightCard } from '../ui/SpotlightCard';

export const BeyondCodeSection: React.FC = () => {
  const { data } = usePortfolio();

  const items = [
    {
      icon: Code2,
      title: 'Problem-Solving & DSA',
      detail: `${data.profile.leetcodeSolved} LeetCode problems solved across arrays, trees, graphs, and dynamic programming.`,
    },
    {
      icon: Wrench,
      title: 'Reusable Developer Tools',
      detail: 'Turning repeated forms, input fields, auth/RBAC flows, and header/footer shells into internal reusable NPM libraries.',
    },
    {
      icon: Server,
      title: 'Backend Engineering',
      detail: 'Continuing to deepen hands-on API design, authentication flows, and relational database modeling.',
    },
    {
      icon: Crown,
      title: 'Chess & Analytical Thinking',
      detail: 'Long-range planning, trade-off evaluation, and staying calm under complex constraints.',
    },
  ];

  return (
    <section id="beyond" className="py-12 lg:py-16">
      <div className="shell">
        <Reveal>
          <div className="mb-5 flex flex-wrap items-baseline justify-between gap-2 border-b border-line pb-4">
            <div>
              <p className="font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-accent">
                Beyond the Code
              </p>
              <h2 className="mt-1 font-display text-2xl font-bold tracking-tight text-ink">
                How I think &amp; keep learning
              </h2>
            </div>
          </div>
        </Reveal>

        <div className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((item) => {
            const Icon = item.icon;
            return (
              <SpotlightCard key={item.title} className="p-4 sm:p-5">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-accent/15 text-accent">
                  <Icon className="h-4 w-4" />
                </span>
                <h3 className="mt-3 font-display text-sm font-bold text-ink">{item.title}</h3>
                <p className="mt-1 text-xs leading-relaxed text-muted">{item.detail}</p>
              </SpotlightCard>
            );
          })}
        </div>
      </div>
    </section>
  );
};

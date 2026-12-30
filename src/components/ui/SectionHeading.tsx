import React from 'react';

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  accentWord?: string;
  description?: string;
  action?: React.ReactNode;
}

export const SectionHeading: React.FC<SectionHeadingProps> = ({
  eyebrow,
  title,
  accentWord,
  description,
  action,
}) => {
  return (
    <div className="mb-8 flex flex-col justify-between gap-5 border-b border-line pb-6 lg:flex-row lg:items-end">
      <div className="min-w-0 max-w-3xl flex-1">
        <p className="font-mono text-xs font-medium uppercase tracking-[0.18em] text-accent">
          {eyebrow}
        </p>
        <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl lg:text-[2.65rem] lg:leading-[1.08]">
          {title}{' '}
          {accentWord && (
            <span className="font-serif text-[1.12em] font-normal italic text-accent">
              {accentWord}
            </span>
          )}
        </h2>
        {description && (
          <p className="mt-2.5 max-w-2xl text-sm leading-relaxed text-muted sm:text-[15px]">
            {description}
          </p>
        )}
      </div>
      {action && <div className="min-w-0 max-w-full lg:shrink-0">{action}</div>}
    </div>
  );
};

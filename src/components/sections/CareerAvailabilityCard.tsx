import React from 'react';
import { ArrowRight, Briefcase, MapPin, Monitor, Calendar } from 'lucide-react';
import { getCareerAvailability, getStatusMeta } from '../../constants/availability';
import { usePortfolio } from '../../context/PortfolioContext';
import { Button } from '../ui/Button';
import { SpotlightCard } from '../ui/SpotlightCard';

interface CareerAvailabilityCardProps {
  onConnectClick?: () => void;
  compactPreview?: boolean;
}

export const CareerAvailabilityCard: React.FC<CareerAvailabilityCardProps> = ({
  onConnectClick,
  compactPreview = false,
}) => {
  const { data } = usePortfolio();
  const availability = getCareerAvailability(data.profile);

  if (!availability.visible && !compactPreview) {
    return null;
  }

  const meta = getStatusMeta(availability.status);

  const handleConnect = () => {
    if (onConnectClick) {
      onConnectClick();
      return;
    }
    const input = document.getElementById('c-name');
    if (input) {
      input.scrollIntoView({ behavior: 'smooth', block: 'center' });
      window.setTimeout(() => input.focus(), 350);
    } else {
      window.location.href = `mailto:${data.profile.email}`;
    }
  };

  return (
    <SpotlightCard
      className={`${meta.cardBorderClass} ${compactPreview ? 'p-4' : 'p-5 sm:p-6'}`}
    >
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <span
              className={`inline-flex items-center gap-2 rounded-full border px-3 py-1 font-mono text-[11px] font-medium ${meta.pillClass}`}
            >
              <span className={`h-2 w-2 rounded-full ${meta.dotClass}`} />
              {meta.label}
            </span>
            {compactPreview && !availability.visible && (
              <span className="rounded-full border border-line bg-elevated px-2 py-0.5 font-mono text-[10px] text-muted">
                Hidden publicly
              </span>
            )}
          </div>

          <h3 className={`mt-3 font-display font-bold text-ink ${compactPreview ? 'text-sm' : 'text-lg'}`}>
            {availability.status === 'not_looking'
              ? 'Current Career Focus'
              : availability.status === 'hiring'
              ? 'Open to Talent & Collaboration'
              : 'Career Availability'}
          </h3>
          <p className={`mt-1 leading-relaxed text-muted ${compactPreview ? 'text-[11px]' : 'text-xs sm:text-sm'}`}>
            {availability.description}
          </p>
        </div>

        <span className="inline-flex shrink-0 items-center gap-1 font-mono text-[10px] text-muted">
          <Calendar className="h-3 w-3" />
          Updated {availability.updatedAt}
        </span>
      </div>

      {availability.status !== 'not_looking' && (
        <div className={`mt-4 grid gap-3 border-t border-line pt-4 ${compactPreview ? 'grid-cols-1' : 'grid-cols-2'}`}>
          <div>
            <p className="font-mono text-[10px] uppercase tracking-wider text-muted">
              Preferred Roles
            </p>
            <p className="mt-1 text-xs font-medium text-ink">
              {availability.preferredRoles.join(' · ')}
            </p>
          </div>

          <div>
            <p className="inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-wider text-muted">
              <Briefcase className="h-3 w-3" />
              Engagement
            </p>
            <p className="mt-1 text-xs font-medium text-ink">
              {availability.employmentTypes.join(', ')}
            </p>
          </div>

          <div>
            <p className="inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-wider text-muted">
              <Monitor className="h-3 w-3" />
              Work Mode
            </p>
            <p className="mt-1 text-xs font-medium text-ink">
              {availability.workModes.join(' · ')}
            </p>
          </div>

          <div>
            <p className="inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-wider text-muted">
              <MapPin className="h-3 w-3" />
              Locations
            </p>
            <p className="mt-1 text-xs font-medium text-ink">
              {availability.preferredLocations.join(', ')}
            </p>
          </div>
        </div>
      )}

      {availability.recruiterNote && (
        <p className="mt-3 rounded-xl border border-line bg-canvas px-3 py-2 text-xs leading-relaxed text-muted">
          {availability.recruiterNote}
        </p>
      )}

      {meta.ctaLabel && !compactPreview && (
        <div className="mt-4 flex flex-wrap items-center gap-3 border-t border-line pt-4">
          <Button variant="accent-outline" onClick={handleConnect} className="min-h-[42px] text-xs sm:min-h-0">
            {meta.ctaLabel}
            <ArrowRight className="h-3.5 w-3.5" />
          </Button>
          <a
            href={`mailto:${data.profile.email}`}
            className="inline-flex min-h-[36px] items-center font-mono text-[11px] text-muted transition hover:text-accent sm:min-h-0"
          >
            {data.profile.email}
          </a>
        </div>
      )}
    </SpotlightCard>
  );
};

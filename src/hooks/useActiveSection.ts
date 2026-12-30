import { useEffect, useState } from 'react';
import { NAV_LINKS } from '../constants/navigation';

export function useActiveSection(): string {
  const [activeId, setActiveId] = useState('hero');

  useEffect(() => {
    const onScroll = () => {
      if (window.scrollY < 260) {
        setActiveId('hero');
        return;
      }
      let closestId = NAV_LINKS[0].id;
      let minDistance = Number.POSITIVE_INFINITY;
      for (const link of NAV_LINKS) {
        const el = document.getElementById(link.id);
        if (!el) continue;
        const dist = Math.abs(el.getBoundingClientRect().top - 150);
        if (dist < minDistance) {
          minDistance = dist;
          closestId = link.id;
        }
      }
      setActiveId(closestId);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return activeId;
}

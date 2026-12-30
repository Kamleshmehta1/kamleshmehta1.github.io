import React, { useEffect, useState } from 'react';

export const ScrollProgress: React.FC = () => {
  const [ratio, setRatio] = useState(0);

  useEffect(() => {
    const update = () => {
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      if (scrollable <= 0) {
        setRatio(0);
        return;
      }
      setRatio(Math.min(1, Math.max(0, window.scrollY / scrollable)));
    };
    window.addEventListener('scroll', update, { passive: true });
    update();
    return () => window.removeEventListener('scroll', update);
  }, []);

  return (
    <div className="no-print pointer-events-none fixed left-0 right-0 top-0 z-50 h-[2px] bg-transparent">
      <div
        className="h-full bg-accent transition-[width] duration-75"
        style={{ width: `${(ratio * 100).toFixed(2)}%` }}
      />
    </div>
  );
};

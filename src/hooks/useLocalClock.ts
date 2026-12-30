import { useEffect, useState } from 'react';

export function useLocalClock(timezone: string): string {
  const [label, setLabel] = useState('');

  useEffect(() => {
    const update = () => {
      try {
        const value = new Intl.DateTimeFormat('en-IN', {
          timeZone: timezone || 'Asia/Kolkata',
          hour: '2-digit',
          minute: '2-digit',
          hour12: true,
        }).format(new Date());
        setLabel(`${value} IST`);
      } catch {
        setLabel('IST');
      }
    };
    update();
    const id = window.setInterval(update, 30000);
    return () => window.clearInterval(id);
  }, [timezone]);

  return label;
}

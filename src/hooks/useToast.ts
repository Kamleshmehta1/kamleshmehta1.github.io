import { useCallback, useState } from 'react';
import type { ToastMessage } from '../types/portfolio';

export function useToast() {
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  const dismissToast = useCallback((id: number) => {
    setToasts((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const showToast = useCallback(
    (text: string, variant: ToastMessage['variant'] = 'success') => {
      const id = Date.now() + Math.floor(Math.random() * 1000);
      setToasts((prev) => [...prev.slice(-2), { id, text, variant }]);
      window.setTimeout(() => dismissToast(id), 3200);
    },
    [dismissToast]
  );

  return { toasts, showToast, dismissToast };
}

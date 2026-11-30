import { useEffect, useRef } from 'react';

/**
 * Calls `save` once `payload` (a string describing what would be saved) has
 * stopped changing for `delay` ms. The same payload is never saved twice.
 */
export const useDebouncedSave = (payload, save, delay = 2000) => {
  const lastPayload = useRef(null);

  useEffect(() => {
    if (!payload || payload === lastPayload.current) return undefined;
    const timer = setTimeout(() => {
      lastPayload.current = payload;
      save();
    }, delay);
    return () => clearTimeout(timer);
  }, [payload, save, delay]);
};

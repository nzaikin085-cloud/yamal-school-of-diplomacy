import { useEffect, useState } from 'react';
import { DEADLINE_MS } from '../data/siteContent';

export interface LaunchStatus {
  mounted: boolean;
  isExpired: boolean;
  nowMs: number;
}

/**
 * Shared SSR-safe launch status hook used across Blocks 1, 2, 3, 7, and 8.
 * Returns identical initial values during SSR and initial client hydration
 * to prevent React hydration mismatch warnings.
 */
export function useLaunchStatus(reducedMotion = false): LaunchStatus {
  const [mounted, setMounted] = useState(false);
  const [nowMs, setNowMs] = useState(0);

  useEffect(() => {
    setMounted(true);
    const update = () => setNowMs(Date.now());
    update();

    const intervalMs = reducedMotion ? 60_000 : 1_000;
    const timer = window.setInterval(() => {
      if (document.visibilityState === 'visible') {
        update();
      }
    }, intervalMs);

    const onVisibility = () => {
      if (document.visibilityState === 'visible') {
        update();
      }
    };
    document.addEventListener('visibilitychange', onVisibility);

    return () => {
      window.clearInterval(timer);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, [reducedMotion]);

  const isExpired = mounted && nowMs >= DEADLINE_MS;

  return { mounted, isExpired, nowMs };
}

import { useEffect, useMemo, useState } from 'react';

export function useActiveSection(sectionIds: readonly string[]): string {
  const idsKey = sectionIds.join('|');
  const stableIds = useMemo(
    () => (idsKey ? idsKey.split('|') : []),
    [idsKey],
  );

  const [activeId, setActiveId] = useState<string>(() => stableIds[0] ?? '');

  useEffect(() => {
    if (
      typeof window === 'undefined' ||
      typeof document === 'undefined' ||
      stableIds.length === 0
    ) {
      return;
    }

    const elements = stableIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) {
      return;
    }

    if (typeof IntersectionObserver === 'undefined') {
      setActiveId(stableIds[0] ?? '');
      return;
    }

    const visibilityMap = new Map<string, number>();

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          visibilityMap.set(
            entry.target.id,
            entry.isIntersecting ? entry.intersectionRatio : 0,
          );
        }

        let bestId = '';
        let bestRatio = 0;

        for (const id of stableIds) {
          const ratio = visibilityMap.get(id) ?? 0;
          if (ratio > bestRatio) {
            bestRatio = ratio;
            bestId = id;
          }
        }

        if (bestId) {
          setActiveId(bestId);
        }
      },
      {
        rootMargin: '-25% 0px -45% 0px',
        threshold: [0, 0.15, 0.35, 0.6, 0.85],
      },
    );

    for (const element of elements) {
      observer.observe(element);
    }

    return () => {
      observer.disconnect();
    };
  }, [stableIds]);

  return activeId;
}

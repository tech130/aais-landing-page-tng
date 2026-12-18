import { useEffect, useState } from 'react';

/**
 * Highlights the navigation item whose section currently sits under the
 * sticky header. Uses a thin observation band near the top of the viewport.
 */
export function useScrollSpy(ids, { offset = 120 } = {}) {
  const [activeId, setActiveId] = useState(ids[0]);
  const key = ids.join('|');

  useEffect(() => {
    const sectionIds = key.split('|');
    const sections = sectionIds.map((id) => document.getElementById(id)).filter(Boolean);
    if (!sections.length || typeof IntersectionObserver === 'undefined') return undefined;

    const visible = new Map();
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => visible.set(entry.target.id, entry.isIntersecting));
        const current = sectionIds.find((id) => visible.get(id));
        if (current) setActiveId(current);
      },
      { rootMargin: `-${offset}px 0px -55% 0px`, threshold: 0 },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [key, offset]);

  return activeId;
}

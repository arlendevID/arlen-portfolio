import { useEffect, useState } from 'react';

export function useActiveSection(sections) {
  const [activeId, setActiveId] = useState(sections[0]?.id || 'beranda');

  useEffect(() => {
    if (!sections.length) return undefined;

    const intersectingIds = new Set();

    const resolveCurrentSection = () => {
      if (window.scrollY < 48) {
        setActiveId(sections[0].id);
        return;
      }

      const atBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 24;

      if (atBottom) {
        setActiveId(sections[sections.length - 1].id);
        return;
      }

      const headerTriggerY = 88;
      let fallbackId = sections[0].id;
      let matchedObservedId = null;

      for (const section of sections) {
        const element = document.getElementById(section.id);
        if (!element) continue;
        const rect = element.getBoundingClientRect();

        if (rect.top <= headerTriggerY) {
          fallbackId = section.id;
        }
        if (intersectingIds.has(section.id) && rect.top <= headerTriggerY + 48) {
          matchedObservedId = section.id;
        }
      }

      setActiveId(matchedObservedId || fallbackId);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            intersectingIds.add(entry.target.id);
          } else {
            intersectingIds.delete(entry.target.id);
          }
        }
        resolveCurrentSection();
      },
      {
        rootMargin: '-64px 0px -55% 0px',
        threshold: [0, 0.1, 0.25],
      }
    );

    for (const section of sections) {
      const element = document.getElementById(section.id);
      if (element) {
        observer.observe(element);
      }
    }

    resolveCurrentSection();
    window.addEventListener('scroll', resolveCurrentSection, { passive: true });
    window.addEventListener('resize', resolveCurrentSection, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', resolveCurrentSection);
      window.removeEventListener('resize', resolveCurrentSection);
    };
  }, [sections]);

  const activeSection =
    sections.find((item) => item.id === activeId) || sections[0];

  return {
    activeId,
    activeTheme: activeSection?.theme || 'dark',
  };
}

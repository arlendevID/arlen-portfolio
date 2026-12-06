import { useEffect, useState } from 'react';

export function useActiveSection(sections) {
  const [activeId, setActiveId] = useState(sections[0]?.id || 'beranda');

  useEffect(() => {
    const updateActiveState = () => {
      const atBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 24;

      if (atBottom && sections.length > 0) {
        setActiveId(sections[sections.length - 1].id);
        return;
      }

      const headerTriggerY = 88;
      let currentId = sections[0]?.id || 'beranda';

      for (const section of sections) {
        const element = document.getElementById(section.id);
        if (!element) continue;
        const rect = element.getBoundingClientRect();
        if (rect.top <= headerTriggerY) {
          currentId = section.id;
        }
      }

      setActiveId(currentId);
    };

    updateActiveState();
    window.addEventListener('scroll', updateActiveState, { passive: true });
    window.addEventListener('resize', updateActiveState, { passive: true });

    return () => {
      window.removeEventListener('scroll', updateActiveState);
      window.removeEventListener('resize', updateActiveState);
    };
  }, [sections]);

  const activeSection =
    sections.find((item) => item.id === activeId) || sections[0];

  return {
    activeId,
    activeTheme: activeSection?.theme || 'dark',
  };
}

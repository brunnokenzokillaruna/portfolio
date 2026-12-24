import { useEffect, useState } from 'react';

// Id of the section crossing the middle of the screen, or null when it is none of them.
// Pass a constant array: a new one on each render would recreate the observer.
const useActiveSection = (sectionIds) => {
  const [activeId, setActiveId] = useState(null);

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(({ target, isIntersecting }) => {
        setActiveId((current) => {
          if (isIntersecting) return target.id;
          return current === target.id ? null : current;
        });
      });
    }, { rootMargin: '-50% 0px -50% 0px' });

    sectionIds.forEach((id) => {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    });

    return () => observer.disconnect();
  }, [sectionIds]);

  return activeId;
};

export default useActiveSection;

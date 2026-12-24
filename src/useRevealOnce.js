import { useEffect, useRef, useState } from 'react';

// Turns true the first time the element enters the viewport, and stays true.
// Use it for entrances; useIntersectionObserver keeps tracking visibility both ways.
const useRevealOnce = (threshold = 0.1) => {
  const elementRef = useRef(null);
  const [isRevealed, setIsRevealed] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setIsRevealed(true);
        observer.disconnect();
      }
    }, { threshold });

    if (elementRef.current) {
      observer.observe(elementRef.current);
    }

    return () => observer.disconnect();
  }, [threshold]);

  return { elementRef, isRevealed };
};

export default useRevealOnce;

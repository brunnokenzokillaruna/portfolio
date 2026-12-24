import { useEffect } from 'react';

// Drives a stack of sticky panels: each one slides over the one before it.
// Sets on every panel:
//   --stick-top  where it sticks; negative when it is taller than the screen, so its end stays reachable
//   --enter      0 while it is below the screen, 1 once it has arrived
//   --covered    0 while it is in full view, 1 once the next panel hides it
const usePanelStack = (stackRef) => {
  useEffect(() => {
    const stack = stackRef.current;
    if (!stack) return undefined;

    const panels = Array.from(stack.children);
    const clamp = (value) => Math.min(1, Math.max(0, value));
    let offsets = [];
    let heights = [];
    let frame = 0;

    const update = () => {
      frame = 0;
      const screen = window.innerHeight;
      const stackTop = stack.getBoundingClientRect().top;
      const enter = offsets.map((offset) => clamp(1 - (stackTop + offset) / screen));

      panels.forEach((panel, index) => {
        const covered = index + 1 < panels.length ? enter[index + 1] : 0;
        panel.style.setProperty('--enter', enter[index].toFixed(4));
        panel.style.setProperty('--covered', covered.toFixed(4));
      });
    };

    const requestUpdate = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    const measure = () => {
      let offset = 0;
      heights = panels.map((panel) => panel.offsetHeight);
      offsets = heights.map((height) => {
        const start = offset;
        offset += height;
        return start;
      });
      panels.forEach((panel, index) => {
        panel.style.setProperty('--stick-top', `${Math.min(0, window.innerHeight - heights[index])}px`);
      });
      requestUpdate();
    };

    // A covered panel still counts as on screen for the browser, so bring it back for keyboard users
    const handleFocus = (event) => {
      const index = panels.findIndex((panel) => panel.contains(event.target));
      if (index < 0 || !event.target.matches(':focus-visible')) return;
      const stackTop = stack.getBoundingClientRect().top + window.scrollY;
      const end = Math.max(0, heights[index] - window.innerHeight);
      window.scrollTo({ top: stackTop + offsets[index] + end });
    };

    const resizeObserver = new ResizeObserver(measure);
    panels.forEach((panel) => resizeObserver.observe(panel));
    window.addEventListener('resize', measure);
    window.addEventListener('scroll', requestUpdate, { passive: true });
    stack.addEventListener('focusin', handleFocus);
    measure();

    return () => {
      cancelAnimationFrame(frame);
      resizeObserver.disconnect();
      window.removeEventListener('resize', measure);
      window.removeEventListener('scroll', requestUpdate);
      stack.removeEventListener('focusin', handleFocus);
    };
  }, [stackRef]);
};

export default usePanelStack;

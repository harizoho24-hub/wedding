import { useEffect, useRef } from 'react';

// Add `.is-visible` to an element the first time it scrolls into view.
// Pair with the global `.reveal` class for a fade-up effect.
//
// Also handles the "already visible at mount" case: if the element is
// in the viewport on first observe, IntersectionObserver normally fires
// a callback right away — but if the browser fires it before our
// transition starts, we sometimes miss the visible state. We belt-and-
// brace with a tiny rAF fallback.
export default function useReveal(threshold = 0.15) {
  const ref = useRef(null);
  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const markVisible = () => node.classList.add('is-visible');

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            markVisible();
            io.unobserve(e.target);
          }
        });
      },
      { threshold, rootMargin: '0px 0px -40px 0px' }
    );
    io.observe(node);

    // Fallback: if the element is already on screen at mount, ensure we
    // fade it in even if the IO callback gets delayed.
    const rafId = requestAnimationFrame(() => {
      const r = node.getBoundingClientRect();
      const vh = window.innerHeight || document.documentElement.clientHeight;
      if (r.top < vh && r.bottom > 0) {
        markVisible();
        io.unobserve(node);
      }
    });

    return () => {
      io.disconnect();
      cancelAnimationFrame(rafId);
    };
  }, [threshold]);
  return ref;
}

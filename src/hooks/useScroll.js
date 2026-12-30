import { useEffect, useRef, useState } from 'react';

/**
 * useRevealOnScroll
 * -----------------
 * Reveal-on-scroll hook — replays animations on both scroll down AND scroll up.
 *
 * @param {Object|number} opts - Options object or numeric threshold (legacy)
 * @param {number}  opts.threshold - Intersection ratio (0-1). Default 0.15
 * @param {string}  opts.rootMargin - Observer margin. Default '0px 0px -60px 0px'
 * @param {boolean} opts.once - true = animate only once (default: false)
 * @param {boolean} opts.respectReducedMotion - respect prefers-reduced-motion (default: true)
 *
 * @returns {[React.RefObject, boolean]} [ref, isVisible]
 */
export function useRevealOnScroll(opts = {}) {
  const {
    threshold = 0.15,
    rootMargin = '0px 0px -60px 0px',
    once = false,
    respectReducedMotion = true,
  } = typeof opts === 'number' ? { threshold: opts } : opts;

  const ref = useRef(null);
  const [isVisible, setIsVisible] = useState(false);
  const hasAnimatedOnce = useRef(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    if (typeof IntersectionObserver === 'undefined') {
      setIsVisible(true);
      return;
    }

    const prefersReduced =
      respectReducedMotion &&
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      setIsVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          hasAnimatedOnce.current = true;
        } else if (!once || !hasAnimatedOnce.current) {
          setIsVisible(false);
        }
      },
      { threshold, rootMargin }
    );

    observer.observe(node);

    return () => observer.disconnect();
  }, [threshold, rootMargin, once, respectReducedMotion]);

  return [ref, isVisible];
}

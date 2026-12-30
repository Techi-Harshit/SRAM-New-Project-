import { useEffect, useRef } from 'react';
import '../styles/viewportReveal.css';

export function useViewportReveal({ contentKey, enabled = true } = {}) {
  const sectionRef = useRef(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!enabled || !section || typeof IntersectionObserver === 'undefined') return;

    const headerHeight = document.querySelector('.sram-header')?.offsetHeight ?? 0;
    const threshold = 0.2;
    const targets = section.querySelectorAll('[data-viewport-reveal]');
    const observer = new IntersectionObserver((entries) => {
      for (const { target, isIntersecting, intersectionRatio } of entries) {
        if (!isIntersecting) {
          delete target.dataset.revealPhase;
          continue;
        }

        if (intersectionRatio < threshold || target.dataset.revealPhase) continue;

        const elements = target.dataset.viewportReveal === 'group'
          ? target.querySelectorAll('[data-viewport-reveal-part]')
          : [target];

        // Resolve the start styles in the same frame so content is visible
        // by default and each entry can replay after the target leaves view.
        target.dataset.revealPhase = 'start';
        try {
          for (const element of elements) {
            window.getComputedStyle(element).getPropertyValue('opacity');
          }
        } finally {
          target.dataset.revealPhase = 'complete';
        }
      }
    }, { rootMargin: `-${headerHeight}px 0px -24px 0px`, threshold });

    for (const target of targets) {
      const scope = target.closest('[data-viewport-reveal-scope]');
      if (!scope || scope === section) observer.observe(target);
    }

    return () => observer.disconnect();
  }, [contentKey, enabled]);

  return sectionRef;
}

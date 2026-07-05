import { useEffect } from 'react';

// Fade/slide elements in as they enter the viewport — same targets and timing
// as the original reveal-on-scroll script.
export function useReveals() {
  useEffect(() => {
    if (!('IntersectionObserver' in window)) return;

    const targets = document.querySelectorAll(
      '.section-head, .tool-card, .about-copy, .about-visual, .cta-inner'
    );

    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry, i) => {
          if (entry.isIntersecting) {
            entry.target.style.transitionDelay = `${(i % 3) * 60}ms`;
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'none';
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );

    targets.forEach((el) => {
      el.style.opacity = '0';
      el.style.transform = 'translateY(18px)';
      el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
      obs.observe(el);
    });

    return () => obs.disconnect();
  }, []);
}

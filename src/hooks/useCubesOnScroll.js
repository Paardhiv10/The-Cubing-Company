import { useEffect } from 'react';

// Cubes fly in from the sides on the first scroll, then gradually edge toward
// center. Same constants and easing as the original vanilla implementation.
export function useCubesOnScroll(stageRef) {
  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    const cubes = Array.from(stage.querySelectorAll('.floaty-cube'));
    if (!cubes.length) return;

    const ENTER_FROM = 55; // vw each cube starts off-screen
    const CLOSE_BY = 4; // vw each cube drifts toward center
    const ENTER_SPAN = 0.3; // fraction of a viewport's scroll to fully arrive (bigger = slower)
    const CLOSE_SPAN = 1.1; // fraction of a viewport over which they gradually edge closer
    const clamp = (v, a, b) => Math.min(Math.max(v, a), b);
    const smooth = (t) => 1 - Math.pow(1 - t, 3); // ease-out: moves immediately, then settles

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      cubes.forEach((c) => {
        c.style.opacity = '1';
        c.style.transform = `rotate(${c.dataset.rot || 0}deg)`;
      });
      return;
    }

    let ticking = false;
    const update = () => {
      const vh = window.innerHeight;
      const enter = smooth(clamp(window.scrollY / (vh * ENTER_SPAN), 0, 1));
      const close = clamp(window.scrollY / (vh * CLOSE_SPAN), 0, 1);

      cubes.forEach((c) => {
        const dir = c.dataset.side === 'left' ? -1 : 1;
        const x = dir * ENTER_FROM * (1 - enter) - dir * CLOSE_BY * close;
        c.style.opacity = String(enter);
        c.style.transform = `translateX(${x}vw) rotate(${c.dataset.rot || 0}deg)`;
      });
      ticking = false;
    };

    const onScroll = () => {
      if (!ticking) {
        requestAnimationFrame(update);
        ticking = true;
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', update, { passive: true });
    update();

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', update);
    };
  }, [stageRef]);
}

// Reveal each registration step once as it enters the viewport.
// Content stays visible when JavaScript or animation APIs are unavailable.
(() => {
  const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
  if (!('IntersectionObserver' in window) || !Element.prototype.animate) return;

  const animations = new Set();
  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      observer.unobserve(entry.target);
      if (motionPreference.matches) continue;

      const animation = entry.target.animate(
        [
          { opacity: 0.35, transform: 'translateY(18px)', filter: 'blur(2px)' },
          { opacity: 1, transform: 'translateY(0)', filter: 'blur(0)' },
        ],
        { duration: 600, easing: 'cubic-bezier(0.22, 1, 0.36, 1)' },
      );
      animations.add(animation);
      animation.finished.catch(() => {}).finally(() => animations.delete(animation));
    }
  }, { threshold: 0.15 });

  document.querySelectorAll('.flow-list li').forEach((step) => observer.observe(step));
  motionPreference.addEventListener('change', () => {
    if (motionPreference.matches) animations.forEach((animation) => animation.cancel());
  });
})();

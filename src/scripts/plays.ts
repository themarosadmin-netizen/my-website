/**
 * Plays each [data-plays] element's CSS animation once, when it scrolls into
 * view. See src/styles/motion.css.
 */
const observer = new IntersectionObserver(
  (entries) => {
    for (const { isIntersecting, target } of entries) {
      if (!isIntersecting) continue;
      target.classList.replace('waits', 'plays');
      observer.unobserve(target);
    }
  },
  // Starts once the element is a fifth of the way up the screen.
  { rootMargin: '0px 0px -20% 0px' },
);

for (const element of document.querySelectorAll('[data-plays]')) {
  element.classList.add('waits');
  observer.observe(element);
}

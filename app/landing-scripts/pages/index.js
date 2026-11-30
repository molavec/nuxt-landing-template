/**
 * Route-specific script for `app/pages/index.vue`.
 * Loaded automatically in `nuxt dev` and bundled by `nuxt-landing-export` into
 * `compiled/index/script.js` and `compiled/index/all.html`.
 */
function registerIndexComponents() {
  if (typeof Alpine === 'undefined' || typeof Alpine.data !== 'function') return;

  Alpine.data('faqAccordion', (initialIndex = 0) => ({
    openIndex: initialIndex,
    toggle(index) {
      this.openIndex = this.openIndex === index ? -1 : index;
    },
    isOpen(index) {
      return this.openIndex === index;
    },
  }));
}

document.addEventListener('alpine:init', registerIndexComponents);
if (typeof Alpine !== 'undefined') {
  registerIndexComponents();
}

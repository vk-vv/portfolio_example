/**
 * Minimal Portfolio Controller
 * Enhances keyboard focus management for skip links.
 */
document.addEventListener('DOMContentLoaded', () => {
  const skipLink = document.querySelector('.skip-link');
  const mainContent = document.getElementById('main-content');

  if (skipLink && mainContent) {
    skipLink.addEventListener('click', () => {
      mainContent.focus();
    });
  }
});

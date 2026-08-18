(function () {
  'use strict';

  function initProjectFlipCards() {
    document.querySelectorAll('[data-flip-card]').forEach(function (card) {
      function toggleFlip() {
        var flipped = card.classList.toggle('is-flipped');
        card.setAttribute('aria-pressed', flipped ? 'true' : 'false');
        card.setAttribute('aria-label', flipped
          ? 'Hide preview for ' + (card.dataset.projectTitle || 'project')
          : 'View preview for ' + (card.dataset.projectTitle || 'project'));
      }

      card.addEventListener('click', function (event) {
        if (event.target.closest('a, button')) return;
        toggleFlip();
      });

      card.addEventListener('keydown', function (event) {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault();
          toggleFlip();
        }
        if (event.key === 'Escape' && card.classList.contains('is-flipped')) {
          card.classList.remove('is-flipped');
          card.setAttribute('aria-pressed', 'false');
        }
      });
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initProjectFlipCards);
  } else {
    initProjectFlipCards();
  }
})();

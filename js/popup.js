/**
 * Gaming Hub — 5-Second Popup Enquiry Form Controller
 * Strictly appears after 5 seconds (5000ms) on EVERY page load, refresh, or navigation.
 * Never persists dismissal flags across page loads.
 */

(function () {
  'use strict';

  const backdrop = document.getElementById('enquiryPopupBackdrop');
  const closeBtn = document.getElementById('popupCloseBtn');
  const popupForm = document.getElementById('popupEnquiryForm');

  if (!backdrop || !popupForm) return;

  const POPUP_DELAY_MS = 5000;
  let lastFocusedEl = null;

  function openPopup() {
    lastFocusedEl = document.activeElement;
    backdrop.hidden = false;
    window.requestAnimationFrame(function () {
      backdrop.classList.add('is-visible');
      const nameInput = document.getElementById('popupFullName');
      if (nameInput) nameInput.focus();
    });
  }

  function closePopup() {
    backdrop.classList.remove('is-visible');
    window.setTimeout(function () {
      backdrop.hidden = true;
      if (lastFocusedEl && typeof lastFocusedEl.focus === 'function') {
        lastFocusedEl.focus();
      }
    }, 240);
  }

  // Trigger automatically after exactly 5 seconds on every page load/refresh
  window.setTimeout(openPopup, POPUP_DELAY_MS);

  if (closeBtn) {
    closeBtn.addEventListener('click', closePopup);
  }

  backdrop.addEventListener('click', function (e) {
    if (e.target === backdrop) {
      closePopup();
    }
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && !backdrop.hidden) {
      closePopup();
    }
  });

  popupForm.addEventListener('submit', function (e) {
    e.preventDefault();
    if (window.GamingHubForms && typeof window.GamingHubForms.validateAndSubmitForm === 'function') {
      window.GamingHubForms.validateAndSubmitForm(popupForm);
    }
  });
})();

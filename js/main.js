/**
 * Gaming Hub — Core Interactive Behaviors (Vanilla JS)
 * Handles navigation, dropdowns, mobile drawer, FAQ accordions,
 * search/category filtering, prefill triggers, scroll reveal, and floating buttons.
 */

(function () {
  'use strict';

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ------------------------------------------------------------------------
     Sticky Navbar & Floating Controls
     ------------------------------------------------------------------------ */
  const navbar = document.getElementById('siteNavbar');
  const goToTopBtn = document.getElementById('goToTopBtn');

  function updateScrollState() {
    const y = window.scrollY || window.pageYOffset;
    if (navbar) {
      navbar.classList.toggle('is-scrolled', y > 24);
    }
    if (goToTopBtn) {
      goToTopBtn.hidden = y < 320;
    }
  }

  window.addEventListener('scroll', updateScrollState, { passive: true });
  updateScrollState();

  if (goToTopBtn) {
    goToTopBtn.addEventListener('click', function () {
      window.scrollTo({
        top: 0,
        behavior: prefersReducedMotion ? 'auto' : 'smooth'
      });
    });
  }

  /* ------------------------------------------------------------------------
     Mobile Hamburger & Dropdown Navigation (Hover + Click + Keyboard)
     ------------------------------------------------------------------------ */
  const hamburger = document.getElementById('navHamburger');
  const primaryNav = document.getElementById('primaryNav');
  const dropdownItems = Array.from(document.querySelectorAll('[data-dropdown]'));

  function closeAllDropdowns(exceptItem) {
    dropdownItems.forEach(function (item) {
      if (item !== exceptItem) {
        item.classList.remove('is-open');
        const toggle = item.querySelector('.dropdown-toggle');
        if (toggle) toggle.setAttribute('aria-expanded', 'false');
      }
    });
  }

  if (hamburger && primaryNav) {
    hamburger.addEventListener('click', function () {
      const isOpen = primaryNav.classList.toggle('is-mobile-open');
      hamburger.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
      document.body.style.overflow = isOpen ? 'hidden' : '';
    });
  }

  dropdownItems.forEach(function (item) {
    const toggle = item.querySelector('.dropdown-toggle');
    const menuLinks = item.querySelectorAll('.dropdown-menu a');

    if (toggle) {
      toggle.addEventListener('click', function (e) {
        e.preventDefault();
        e.stopPropagation();
        const willOpen = !item.classList.contains('is-open');
        closeAllDropdowns(item);
        item.classList.toggle('is-open', willOpen);
        toggle.setAttribute('aria-expanded', willOpen ? 'true' : 'false');
      });

      toggle.addEventListener('keydown', function (e) {
        if (e.key === 'ArrowDown') {
          e.preventDefault();
          closeAllDropdowns(item);
          item.classList.add('is-open');
          toggle.setAttribute('aria-expanded', 'true');
          if (menuLinks[0]) menuLinks[0].focus();
        } else if (e.key === 'Escape') {
          closeAllDropdowns(null);
          toggle.focus();
        }
      });
    }

    item.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') {
        closeAllDropdowns(null);
        if (toggle) toggle.focus();
      }
    });
  });

  document.addEventListener('click', function (e) {
    if (!e.target.closest('[data-dropdown]')) {
      closeAllDropdowns(null);
    }
  });

  if (primaryNav) {
    primaryNav.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        if (window.innerWidth <= 1024 && primaryNav.classList.contains('is-mobile-open')) {
          primaryNav.classList.remove('is-mobile-open');
          if (hamburger) hamburger.setAttribute('aria-expanded', 'false');
          document.body.style.overflow = '';
        }
      });
    });
  }

  /* ------------------------------------------------------------------------
     FAQ Interactive Accordions
     ------------------------------------------------------------------------ */
  document.querySelectorAll('.faq-trigger').forEach(function (trigger) {
    trigger.addEventListener('click', function () {
      const item = trigger.closest('.faq-item');
      if (!item) return;
      const isOpen = item.classList.toggle('is-open');
      trigger.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    });
  });

  /* ------------------------------------------------------------------------
     Search & Category Filtering (.js-filter-scope)
     ------------------------------------------------------------------------ */
  document.querySelectorAll('.js-filter-scope').forEach(function (scope) {
    const tabButtons = Array.from(scope.querySelectorAll('[data-filter-category]'));
    const searchInput = scope.querySelector('[data-filter-search]');
    const items = Array.from(scope.querySelectorAll('[data-item-category]'));
    const emptyState = scope.querySelector('[data-filter-empty]');
    let activeCategory = 'all';

    function applyFilter() {
      const query = searchInput ? searchInput.value.trim().toLowerCase() : '';
      let visibleCount = 0;

      items.forEach(function (item) {
        const cat = (item.getAttribute('data-item-category') || '').toLowerCase();
        const searchBlob = (item.getAttribute('data-item-search') || item.textContent || '').toLowerCase();
        const matchesCategory = activeCategory === 'all' || cat === activeCategory;
        const matchesQuery = query === '' || searchBlob.indexOf(query) !== -1;
        const show = matchesCategory && matchesQuery;

        item.hidden = !show;
        if (show) visibleCount += 1;
      });

      if (emptyState) {
        emptyState.hidden = visibleCount > 0;
      }
    }

    tabButtons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        activeCategory = (btn.getAttribute('data-filter-category') || 'all').toLowerCase();
        tabButtons.forEach(function (b) {
          b.classList.toggle('is-active', b === btn);
        });
        applyFilter();
      });
    });

    if (searchInput) {
      searchInput.addEventListener('input', applyFilter);
    }

    // Apply URL ?category= parameter if present
    const params = new URLSearchParams(window.location.search);
    const urlCat = (params.get('category') || '').toLowerCase();
    if (urlCat) {
      const matchingBtn = tabButtons.find(function (btn) {
        return (btn.getAttribute('data-filter-category') || '').toLowerCase() === urlCat;
      });
      if (matchingBtn) {
        matchingBtn.click();
      }
    }
  });

  /* ------------------------------------------------------------------------
     Prefill Triggers (Join Community / Join Tournament Buttons)
     ------------------------------------------------------------------------ */
  document.querySelectorAll('[data-prefill-target]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      const targetSelector = btn.getAttribute('data-prefill-target');
      const targetValue = btn.getAttribute('data-prefill-value') || '';
      const secondarySelector = btn.getAttribute('data-prefill-secondary-target');
      const secondaryValue = btn.getAttribute('data-prefill-secondary-value') || '';

      const el = targetSelector ? document.querySelector(targetSelector) : null;
      if (el) {
        el.value = targetValue;
      }
      if (secondarySelector) {
        const el2 = document.querySelector(secondarySelector);
        if (el2) el2.value = secondaryValue;
      }
    });
  });

  /* ------------------------------------------------------------------------
     Configurable Social Links Notice
     ------------------------------------------------------------------------ */
  const toastEl = document.getElementById('ghToast');
  let toastTimer = null;

  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      toastEl.hidden = true;
    }, 3800);
  }

  document.querySelectorAll('[data-configured="false"]').forEach(function (link) {
    link.addEventListener('click', function (e) {
      e.preventDefault();
      const platform = link.getAttribute('data-social-platform') || 'Social';
      showToast(platform.toUpperCase() + ' link can be configured directly in the HTML social links.');
    });
  });

  /* ------------------------------------------------------------------------
     Scroll Reveal Observer
     ------------------------------------------------------------------------ */
  const revealNodes = Array.from(document.querySelectorAll('[data-reveal]'));
  if (!prefersReducedMotion && 'IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-revealed');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );
    revealNodes.forEach(function (node) {
      observer.observe(node);
    });
  } else {
    revealNodes.forEach(function (node) {
      node.classList.add('is-revealed');
    });
  }
})();

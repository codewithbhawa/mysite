/**
 * Gaming Hub — Hero Image Slider
 * Supports automatic transitions, previous/next arrows, indicator bars,
 * keyboard arrows, and reduced-motion preferences.
 */

(function () {
  'use strict';

  const slider = document.getElementById('heroSlider');
  if (!slider) return;

  const slides = Array.from(slider.querySelectorAll('.hero-slide'));
  const dots = Array.from(slider.querySelectorAll('.hero-dot'));
  const prevBtn = slider.querySelector('[data-slider-prev]');
  const nextBtn = slider.querySelector('[data-slider-next]');
  const counterEl = slider.querySelector('[data-slider-counter]');
  const captionEl = slider.querySelector('[data-slider-caption]');

  if (slides.length === 0) return;

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const AUTOPLAY_MS = 5500;
  let currentIndex = 0;
  let timerId = null;

  function renderSlide(index) {
    const safeIndex = (index + slides.length) % slides.length;
    currentIndex = safeIndex;

    slides.forEach(function (slide, idx) {
      const active = idx === safeIndex;
      slide.classList.toggle('is-active', active);
      slide.setAttribute('aria-hidden', active ? 'false' : 'true');
    });

    dots.forEach(function (dot, idx) {
      const active = idx === safeIndex;
      dot.classList.toggle('is-active', active);
      dot.setAttribute('aria-selected', active ? 'true' : 'false');
    });

    if (counterEl) {
      const num = String(safeIndex + 1).padStart(2, '0');
      const total = String(slides.length).padStart(2, '0');
      counterEl.textContent = num + ' / ' + total;
    }

    if (captionEl) {
      captionEl.textContent = slides[safeIndex].getAttribute('data-slide-caption') || '';
    }
  }

  function startAutoplay() {
    if (prefersReducedMotion || slides.length < 2) return;
    stopAutoplay();
    timerId = window.setInterval(function () {
      renderSlide(currentIndex + 1);
    }, AUTOPLAY_MS);
  }

  function stopAutoplay() {
    if (timerId !== null) {
      window.clearInterval(timerId);
      timerId = null;
    }
  }

  if (prevBtn) {
    prevBtn.addEventListener('click', function () {
      renderSlide(currentIndex - 1);
      startAutoplay();
    });
  }

  if (nextBtn) {
    nextBtn.addEventListener('click', function () {
      renderSlide(currentIndex + 1);
      startAutoplay();
    });
  }

  dots.forEach(function (dot, idx) {
    dot.addEventListener('click', function () {
      renderSlide(idx);
      startAutoplay();
    });
  });

  slider.addEventListener('mouseenter', stopAutoplay);
  slider.addEventListener('mouseleave', startAutoplay);
  slider.addEventListener('focusin', stopAutoplay);
  slider.addEventListener('focusout', startAutoplay);

  slider.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowLeft') {
      renderSlide(currentIndex - 1);
      startAutoplay();
    } else if (e.key === 'ArrowRight') {
      renderSlide(currentIndex + 1);
      startAutoplay();
    }
  });

  renderSlide(0);
  startAutoplay();
})();

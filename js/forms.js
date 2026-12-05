/**
 * Gaming Hub — Frontend Form Validation & Demo Submission Handler (Vanilla JS)
 * Validates all forms client-side (Popup Enquiry, Contact, Community Joining,
 * and Tournament Registration) without backend requests or browser storage.
 */

(function () {
  'use strict';

  var DEMO_SUCCESS_MESSAGES = {
    popup: 'Thank you! Your enquiry has been submitted successfully in this demo.',
    contact: 'Thank you! Your message has been submitted successfully in this demo.',
    community: 'Thank you! Your community request has been submitted successfully in this demo.',
    tournament: 'Thank you! Your tournament registration has been submitted successfully in this demo.',
    default: 'Thank you! Your information has been submitted successfully in this demo.'
  };

  function validateFieldValue(name, value, isRequired) {
    var trimmed = (value || '').trim();

    if (isRequired && trimmed === '') {
      var labelMap = {
        full_name: 'Full Name is required.',
        player_name: 'Player Name is required.',
        contact_number: 'Contact Number is required.',
        email: 'Email Address is required.',
        subject: 'Subject is required.',
        message: 'Message is required.',
        preferred_category: 'Please select a preferred gaming category.',
        tournament_name: 'Please select a tournament.',
        game_category: 'Please select a game category.',
        gamer_tag: 'Gamer Tag / ID is required.'
      };
      return labelMap[name] || 'This field is required.';
    }

    if (trimmed === '') {
      return '';
    }

    if (name === 'full_name' || name === 'player_name') {
      if (trimmed.length < 2) {
        return 'Please enter at least 2 characters.';
      }
    }

    if (name === 'contact_number') {
      var digits = trimmed.replace(/[^\d]/g, '');
      if (!/^[+\d\s().-]{7,25}$/.test(trimmed) || digits.length < 7 || digits.length > 15) {
        return 'Enter a valid contact number (7 to 15 digits).';
      }
    }

    if (name === 'email') {
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(trimmed)) {
        return 'Enter a valid email address.';
      }
    }

    if (name === 'subject' && isRequired && trimmed.length < 2) {
      return 'Subject must be at least 2 characters.';
    }

    if (name === 'gamer_tag' && isRequired && trimmed.length < 2) {
      return 'Gamer Tag / ID must be at least 2 characters.';
    }

    if (name === 'message' && isRequired && trimmed.length < 5) {
      return 'Please enter at least 5 characters.';
    }

    return '';
  }

  function showFormFeedback(form, isSuccess, message) {
    var box = form.querySelector('.form-feedback');
    if (!box) return;
    box.textContent = message;
    box.classList.remove('is-success', 'is-error');
    box.classList.add('is-visible', isSuccess ? 'is-success' : 'is-error');
  }

  function clearFormErrors(form) {
    form.querySelectorAll('.form-field').forEach(function (field) {
      field.classList.remove('has-error');
    });
    form.querySelectorAll('.field-error').forEach(function (errEl) {
      errEl.textContent = '';
    });
    var box = form.querySelector('.form-feedback');
    if (box) {
      box.classList.remove('is-visible', 'is-success', 'is-error');
      box.textContent = '';
    }
  }

  function clearSingleFieldError(form, fieldName) {
    var input = form.querySelector('[name="' + fieldName + '"]');
    if (input) {
      var wrapper = input.closest('.form-field');
      if (wrapper) wrapper.classList.remove('has-error');
    }
    var errEl = form.querySelector('[data-error-for="' + fieldName + '"]');
    if (errEl) {
      errEl.textContent = '';
    }
  }

  function setFieldError(form, fieldName, message) {
    var input = form.querySelector('[name="' + fieldName + '"]');
    if (!input) return;
    var wrapper = input.closest('.form-field');
    if (wrapper) {
      wrapper.classList.add('has-error');
    }
    var errEl = form.querySelector('[data-error-for="' + fieldName + '"]');
    if (errEl) {
      errEl.textContent = message;
    }
  }

  function validateAndSubmitForm(form) {
    clearFormErrors(form);

    var inputs = Array.from(form.querySelectorAll('input, select, textarea')).filter(function (el) {
      return el.type !== 'hidden' && el.name;
    });

    var hasError = false;
    inputs.forEach(function (el) {
      var errorMsg = validateFieldValue(el.name, el.value, el.hasAttribute('required'));
      if (errorMsg) {
        hasError = true;
        setFieldError(form, el.name, errorMsg);
      }
    });

    if (hasError) {
      showFormFeedback(form, false, 'Please fix the highlighted fields before submitting.');
      var firstErr = form.querySelector('.has-error input, .has-error select, .has-error textarea');
      if (firstErr) firstErr.focus();
      return false;
    }

    var formType = (form.getAttribute('data-form-type') || 'default').toLowerCase();
    var successMessage = DEMO_SUCCESS_MESSAGES[formType] || DEMO_SUCCESS_MESSAGES.default;

    form.reset();
    showFormFeedback(form, true, successMessage);
    return true;
  }

  function attachFieldListeners(form) {
    form.querySelectorAll('input, select, textarea').forEach(function (el) {
      if (el.type === 'hidden' || !el.name) return;
      var eventName = el.tagName === 'SELECT' ? 'change' : 'input';
      el.addEventListener(eventName, function () {
        var wrapper = el.closest('.form-field');
        if (wrapper && wrapper.classList.contains('has-error')) {
          var err = validateFieldValue(el.name, el.value, el.hasAttribute('required'));
          if (!err) {
            clearSingleFieldError(form, el.name);
          }
        }
      });
    });
  }

  document.querySelectorAll('.js-demo-form, .js-ajax-form').forEach(function (form) {
    attachFieldListeners(form);
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      validateAndSubmitForm(form);
    });
  });

  var popupForm = document.getElementById('popupEnquiryForm');
  if (popupForm) {
    attachFieldListeners(popupForm);
  }

  window.GamingHubForms = {
    validateAndSubmitForm: validateAndSubmitForm,
    clearFormErrors: clearFormErrors
  };
})();

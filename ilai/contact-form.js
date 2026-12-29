/**
 * ILAI — Contact form handler.
 *
 * Intercepts any form with class "contact-form" and POSTs every named field
 * as JSON to the intake API (endpoint from the form's data-api attribute,
 * default /api/contact on ilai.ippocra.com). Used by:
 *   - the homepage contact form (/api/contact — name/email/message)
 *   - the ILAI Cloud interest form (/api/cloud-interest — name/email required,
 *     company/intent/workflow/phone optional)
 *
 * Usage: include after script.js, before </body>.
 *   <script src="/ilai/contact-form.js"></script>
 * Cross-site pages may pass the endpoint via data-api on the form.
 */
(function () {
  'use strict';

  var DEFAULT_ENDPOINT = '/api/contact';
  var EMAIL_RE = /^\w[\w.+-]*@[\w.-]+\.\w{2,}$/;

  function showSuccess(form) {
    var ok = form.querySelector('.contact-form-success');
    var err = form.querySelector('.contact-form-error');
    if (err) err.style.display = 'none';
    if (ok) {
      ok.style.display = 'block';
      ok.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  }

  function showError(form, message) {
    var el = form.querySelector('.contact-form-error');
    if (el) {
      el.style.display = 'block';
      el.textContent = message;
    } else {
      window.alert(message);
    }
  }

  function isItalian() {
    return (document.documentElement.lang || '').toLowerCase().indexOf('it') === 0;
  }

  function initForm(form) {
    var endpoint = form.getAttribute('data-api') || DEFAULT_ENDPOINT;
    var formStartTs = Date.now();

    form.addEventListener('submit', function (e) {
      e.preventDefault();

      var payload = {
        page: window.location.origin + window.location.pathname,
        form_start_ts: formStartTs
      };
      var missing = false;
      var badEmail = false;

      for (var i = 0; i < form.elements.length; i++) {
        var el = form.elements[i];
        if (!el.name || el.type === 'submit' || el.type === 'button') continue;
        if (el.type === 'checkbox') {
          payload[el.name] = el.checked ? 'on' : '';
        } else if (el.type === 'radio') {
          if (el.checked) payload[el.name] = el.value;
        } else {
          payload[el.name] = el.value.trim();
        }
        if (el.required) {
          if (el.type === 'checkbox' ? !el.checked : !payload[el.name]) missing = true;
        }
        if ((el.type === 'email' || el.name === 'email') && payload[el.name] && !EMAIL_RE.test(payload[el.name])) {
          badEmail = true;
        }
      }

      if (missing) {
        showError(form, isItalian() ? 'Per favore compila tutti i campi obbligatori.' : 'Please fill in all required fields.');
        return;
      }
      if (badEmail) {
        showError(form, isItalian() ? 'Per favore inserisci un indirizzo email valido.' : 'Please enter a valid email address.');
        return;
      }

      var btn = form.querySelector('button[type="submit"]');
      var originalLabel = btn ? btn.textContent : '';
      if (btn) {
        btn.disabled = true;
        btn.textContent = isItalian() ? 'Invio…' : 'Sending…';
      }

      fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      })
        .then(function (res) { return res.json().catch(function () { return {}; }); })
        .then(function (data) {
          if (data && data.ok) {
            form.reset();
            showSuccess(form);
          } else {
            showError(form, isItalian() ? 'Si è verificato un errore. Per favore riprova o scrivi a info@ippocra.com.' : 'Something went wrong. Please try again or email info@ippocra.com.');
            if (btn) { btn.disabled = false; btn.textContent = originalLabel; }
          }
        })
        .catch(function () {
          showError(form, isItalian() ? 'Si è verificato un errore di rete. Per favore riprova o scrivi a info@ippocra.com.' : 'Network error. Please try again or email info@ippocra.com.');
          if (btn) { btn.disabled = false; btn.textContent = originalLabel; }
        });
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    var forms = document.querySelectorAll('form.contact-form');
    for (var i = 0; i < forms.length; i++) {
      initForm(forms[i]);
    }
  });
})();

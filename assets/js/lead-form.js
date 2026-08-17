(function () {
  var UTM_KEYS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content'];
  var STORAGE_KEY = 'hjc_utm';

  function captureUtm() {
    var params = new URLSearchParams(window.location.search);
    var hasUtm = UTM_KEYS.some(function (key) { return params.has(key); });
    if (!hasUtm) return;

    var stored = {};
    UTM_KEYS.forEach(function (key) {
      if (params.has(key)) stored[key] = params.get(key).slice(0, 255);
    });
    stored.landing_page = window.location.pathname;
    stored.captured_at = new Date().toISOString();

    try {
      sessionStorage.setItem(STORAGE_KEY, JSON.stringify(stored));
    } catch (e) {
      /* storage unavailable, continue silently */
    }
  }

  function getStoredUtm() {
    try {
      var raw = sessionStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : {};
    } catch (e) {
      return {};
    }
  }

  function buildUtmSourceValue() {
    var stored = getStoredUtm();
    if (stored.utm_source) return stored.utm_source;
    if (stored.utm_campaign) return stored.utm_campaign;
    return 'website';
  }

  function setStatus(form, message, isError) {
    var status = form.querySelector('.form-status');
    if (!status) {
      status = document.createElement('p');
      status.className = 'form-status';
      form.appendChild(status);
    }
    status.textContent = message;
    status.classList.toggle('form-status-error', !!isError);
    status.classList.toggle('form-status-success', !isError);
  }

  function handleSubmit(form) {
    form.addEventListener('submit', function (event) {
      event.preventDefault();

      var submitButton = form.querySelector('button[type="submit"]');
      var originalLabel = submitButton ? submitButton.textContent : '';
      if (submitButton) {
        submitButton.disabled = true;
        submitButton.textContent = 'Sending...';
      }

      var data = {};
      new FormData(form).forEach(function (value, key) {
        data[key] = value;
      });
      data.utm_source = buildUtmSourceValue();

      fetch('/api/lead', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })
        .then(function (response) {
          return response.json().then(function (json) {
            return { ok: response.ok, json: json };
          });
        })
        .then(function (result) {
          if (result.ok && result.json.success) {
            form.reset();
            setStatus(form, 'Thanks! We received your request and will call you back next business day.', false);
          } else {
            setStatus(form, 'Something went wrong. Please call (866) 958-8773 or try again.', true);
          }
        })
        .catch(function () {
          setStatus(form, 'Something went wrong. Please call (866) 958-8773 or try again.', true);
        })
        .finally(function () {
          if (submitButton) {
            submitButton.disabled = false;
            submitButton.textContent = originalLabel;
          }
        });
    });
  }

  function init() {
    captureUtm();
    document.querySelectorAll('form[data-lead-form]').forEach(handleSubmit);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();

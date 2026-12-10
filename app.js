// Shalom Connect — Maintenance & Marriage Connect Redirect Script
(function () {
  const TARGET_URL = 'https://marriage.shalomconnect.in/';

  const yearEl = document.getElementById('current-year');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  if ('serviceWorker' in navigator && window.location.protocol === 'https:') {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./sw.js').catch(() => {
        // Non-blocking PWA registration
      });
    });
  }

  const params = new URLSearchParams(window.location.search);
  const statusEl = document.getElementById('redirect-status');
  if (params.get('preview') === 'maintenance') {
    if (statusEl) {
      statusEl.textContent = 'Maintenance preview mode — visitors are automatically redirected to marriage.shalomconnect.in.';
    }
    return;
  }

  let secondsLeft = 2;
  const timer = window.setInterval(() => {
    secondsLeft -= 1;
    if (secondsLeft > 0 && statusEl) {
      statusEl.textContent = `Redirecting you to Shalom Marriage Connect (marriage.shalomconnect.in) in ${secondsLeft} second${secondsLeft === 1 ? '' : 's'}...`;
    }
    if (secondsLeft <= 0) {
      window.clearInterval(timer);
      window.location.replace(TARGET_URL);
    }
  }, 900);
})();

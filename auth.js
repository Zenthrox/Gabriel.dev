(() => {
  const button = document.getElementById('logoutButton');
  if (!button) return;

  const IDLE_LIMIT = 30 * 60 * 1000;
  const ACTIVITY_KEY = 'salary-tracker-last-activity';
  let timer;
  let lastWrite = 0;
  let signingOut = false;

  const readLastActivity = () => {
    try {
      const value = Number(localStorage.getItem(ACTIVITY_KEY));
      return Number.isFinite(value) && value > 0 ? value : 0;
    } catch {
      return 0;
    }
  };

  const signOut = async (reason) => {
    if (signingOut) return;
    signingOut = true;
    clearTimeout(timer);
    button.disabled = true;
    button.textContent = reason === 'idle' || reason === 'expired' ? 'Session expired…' : 'Signing out…';
    try {
      await fetch('/api/auth/logout', { method: 'POST', credentials: 'same-origin', keepalive: true });
    } catch (_) {
      // The protected route will still reject an expired or cleared session.
    } finally {
      try { localStorage.removeItem(ACTIVITY_KEY); } catch (_) {}
      location.replace('/admin-login.html?reason=' + (reason === 'idle' ? 'timeout' : reason === 'expired' ? 'expired' : 'logout'));
    }
  };

  const checkIdle = () => {
    const last = readLastActivity();
    if (last && Date.now() - last >= IDLE_LIMIT) {
      signOut('idle');
      return;
    }
    clearTimeout(timer);
    const elapsed = last ? Date.now() - last : 0;
    timer = setTimeout(checkIdle, Math.max(1000, IDLE_LIMIT - elapsed));
  };

  const recordActivity = () => {
    const now = Date.now();
    if (now - lastWrite < 15000) return;
    lastWrite = now;
    try { localStorage.setItem(ACTIVITY_KEY, String(now)); } catch (_) {}
    checkIdle();
  };

  const initialActivity = readLastActivity();
  if (initialActivity && Date.now() - initialActivity >= IDLE_LIMIT) {
    signOut('idle');
    return;
  }
  if (!initialActivity) {
    try { localStorage.setItem(ACTIVITY_KEY, String(Date.now())); } catch (_) {}
  }

  ['pointerdown', 'keydown', 'touchstart', 'scroll', 'click'].forEach(type => {
    document.addEventListener(type, recordActivity, { passive: true });
  });
  const verifySession = async () => {
    if (signingOut) return;
    try {
      const response = await fetch('/api/auth/session', { method: 'GET', credentials: 'same-origin', cache: 'no-store' });
      const session = response.ok ? await response.json() : null;
      if (!session || session.authenticated !== true) signOut('expired');
    } catch (_) {
      // Retry on the next interval; transient network errors do not immediately end the session.
    }
  };

  verifySession();
  setInterval(verifySession, 5 * 60 * 1000);

  document.addEventListener('visibilitychange', () => {
    if (!document.hidden) {
      checkIdle();
      verifySession();
    }
  });
  window.addEventListener('storage', event => {
    if (event.key === ACTIVITY_KEY) checkIdle();
  });

  button.addEventListener('click', () => signOut('manual'));
  checkIdle();
})();
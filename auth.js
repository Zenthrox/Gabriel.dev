(() => {
  const button = document.getElementById('logoutButton');
  if (!button) return;
  button.addEventListener('click', async () => {
    button.disabled = true;
    button.textContent = 'Signing out…';
    try { await fetch('/api/auth/logout', { method: 'POST' }); } finally { location.replace('/admin-login.html'); }
  });
})();
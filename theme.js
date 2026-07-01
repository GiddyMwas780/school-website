(function () {
  const root = document.documentElement;
  const storedTheme = localStorage.getItem('redapple-theme');
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  const initialTheme = storedTheme || (prefersDark ? 'dark' : 'light');

  function applyTheme(theme) {
    root.setAttribute('data-theme', theme);
    localStorage.setItem('redapple-theme', theme);

    const toggle = document.querySelector('[data-theme-toggle]');
    if (!toggle) return;

    const icon = toggle.querySelector('.theme-toggle-icon');
    const text = toggle.querySelector('.theme-toggle-text');

    if (theme === 'dark') {
      if (icon) icon.textContent = '☀️';
      if (text) text.textContent = 'Light mode';
    } else {
      if (icon) icon.textContent = '🌙';
      if (text) text.textContent = 'Dark mode';
    }
  }

  root.setAttribute('data-theme', initialTheme);

  document.addEventListener('DOMContentLoaded', () => {
    const toggle = document.querySelector('[data-theme-toggle]');
    if (toggle) {
      toggle.addEventListener('click', () => {
        const nextTheme = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
        applyTheme(nextTheme);
      });
    }

    const navToggle = document.querySelector('[data-nav-toggle]');
    const navbar = document.querySelector('.navbar');
    if (navToggle && navbar) {
      navToggle.addEventListener('click', () => {
        const isOpen = navbar.classList.toggle('nav-open');
        navToggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
      });

      navbar.querySelectorAll('.nav-links a').forEach((link) => {
        link.addEventListener('click', () => {
          navbar.classList.remove('nav-open');
          navToggle.setAttribute('aria-expanded', 'false');
        });
      });
    }

    applyTheme(root.getAttribute('data-theme') || initialTheme);
  });
})();

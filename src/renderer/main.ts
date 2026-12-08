import 'boodoo/css';
import 'boodoo';

const toggleBtn = document.getElementById('themeToggle');
if (toggleBtn) {
  toggleBtn.addEventListener('click', () => {
    const root = document.documentElement;
    const isDark = root.getAttribute('data-boodoo-theme') === 'dark';
    root.setAttribute('data-boodoo-theme', isDark ? 'light' : 'dark');
    const label = toggleBtn.querySelector('span');
    if (label) {
      label.textContent = isDark ? 'Dark Mode' : 'Light Mode';
    }
  });
}

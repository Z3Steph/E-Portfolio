const root = document.documentElement;
const toggle = document.getElementById('theme');

function displayTheme(dark) {
  root.classList.toggle('dark', dark);
  toggle.setAttribute('aria-pressed', String(dark));
  toggle.title = dark ? 'Switch to light mode' : 'Switch to dark mode';
}

displayTheme(root.classList.contains('dark'));
toggle.addEventListener('click', () => {
  const dark = !root.classList.contains('dark');
  displayTheme(dark);
  try {
    localStorage.setItem('theme', dark ? 'dark' : 'light');
  } catch { /* The control still works for this page. */ }
});

function restoreTheme() {
  try {
    displayTheme(localStorage.getItem('theme') === 'dark');
  } catch { /* Keep the current page preference. */ }
}
window.addEventListener('storage', restoreTheme);
window.addEventListener('pageshow', event => {
  if (event.persisted) restoreTheme();
});

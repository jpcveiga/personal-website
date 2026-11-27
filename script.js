// Get the elements we need from the page.
const menuButton = document.getElementById('menuButton');
const siteNav = document.getElementById('siteNav');
const yearSpan = document.getElementById('year');

// Show or hide the menu when the button is clicked.
menuButton.addEventListener('click', function () {
  const isOpen = siteNav.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', isOpen);
});

// Close the menu after a navigation link is clicked (useful on small screens).
siteNav.addEventListener('click', function (event) {
  if (event.target.tagName === 'A') {
    siteNav.classList.remove('open');
    menuButton.setAttribute('aria-expanded', 'false');
  }
});

// Switch between light and dark mode.
const themeButton = document.getElementById('themeButton');
themeButton.addEventListener('click', function () {
  const isDark = document.body.classList.toggle('dark-mode');
  themeButton.setAttribute('aria-pressed', isDark);
  themeButton.textContent = isDark ? '☀️ Light mode' : '🌙 Dark mode';
});

// Put the current year in the footer automatically.
yearSpan.textContent = new Date().getFullYear();

// Scroll back to the top when the button is clicked.
const backToTop = document.getElementById('backToTop');
backToTop.addEventListener('click', function () {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

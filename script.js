// ==========================================================
// Mobile nav toggle
// ==========================================================
const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');

navToggle.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('open');
  navToggle.setAttribute('aria-expanded', String(isOpen));
});

navLinks.querySelectorAll('.nav-link').forEach((link) => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    navToggle.setAttribute('aria-expanded', 'false');
  });
});

// ==========================================================
// Footer year
// ==========================================================
document.getElementById('year').textContent = new Date().getFullYear();

// ==========================================================
// Build a Google Maps search link from the address text
// ==========================================================
const address = 'خیابان فدائیان اسلام، بین کوچه ۱۹ و ۲۱، کنار مسجد حقیقی';
const mapLink = document.getElementById('mapLink');
mapLink.href = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`;

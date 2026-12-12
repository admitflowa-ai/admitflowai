const menuToggle = document.getElementById('menuToggle');
const mainNav = document.getElementById('mainNav');

if (menuToggle && mainNav) {
  menuToggle.addEventListener('click', () => {
    mainNav.classList.toggle('open');
  });

  mainNav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      mainNav.classList.remove('open');
    });
  });
}/* Official AdmitFlow AI WhatsApp number (same as configured in index.html).
   Ensures any bare wa.me link picks up the correct number WITHOUT
   discarding its pre-filled ?text= message. */
document.querySelectorAll('a[href*="wa.me"]').forEach((btn) => {
  try {
    const url = new URL(btn.getAttribute('href'), window.location.href);
    if (!url.pathname || url.pathname === '/') {
      url.pathname = '/' + '9196438' + '90962';
      btn.href = url.toString();
    }
  } catch (e) { /* leave link untouched */ }
});
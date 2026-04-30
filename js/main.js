  // Mostra la sticky nav solo dopo aver scrollato oltre l'header
  const nav = document.getElementById('nav');
  const header = document.getElementById('header');

  window.addEventListener('scroll', function() {
    const headerBottom = header.getBoundingClientRect().bottom;
    if (headerBottom < 0) {
      nav.style.transform = 'translateY(0)';
    } else {
      nav.style.transform = 'translateY(-100%)';
    }
  });

// mostra la finestra quando clicchi l'icona con 3 righe
const menuBtn = document.getElementById('menu-btn');
const menuBtnSticky = document.getElementById('menu-btn-sticky');
const menuOverlay = document.getElementById('menu-overlay');
const menuClose = document.getElementById('menu-close');

function openMenu() {
  menuOverlay.classList.add('open');
  document.body.style.overflow = 'hidden';
}
function closeMenu() {
  menuOverlay.classList.remove('open');
  document.body.style.overflow = '';
}

if (menuBtn) menuBtn.addEventListener('click', openMenu);
if (menuBtnSticky) menuBtnSticky.addEventListener('click', openMenu);
if (menuClose) menuClose.addEventListener('click', closeMenu);

menuOverlay.addEventListener('click', function(e) {
  if (e.target === menuOverlay) closeMenu();
});

document.addEventListener('keydown', function(e) {
  if (e.key === 'Escape') closeMenu();
});

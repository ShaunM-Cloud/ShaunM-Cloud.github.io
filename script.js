// Shared portfolio navigation and footer.
(() => {
  document.documentElement.classList.add('js-ready');
  const button = document.querySelector('.menu-toggle');
  const menu = document.getElementById('primary-nav');
  function closeMenu(restoreFocus = false) {
    if (!button || !menu) return;
    button.setAttribute('aria-expanded', 'false');
    menu.classList.remove('open');
    if (restoreFocus) button.focus();
  }
  if (button && menu) {
    button.addEventListener('click', () => {
      const open = button.getAttribute('aria-expanded') !== 'true';
      button.setAttribute('aria-expanded', String(open));
      menu.classList.toggle('open', open);
    });
    menu.addEventListener('click', event => {
      if (event.target.closest('a')) closeMenu();
    });
    document.addEventListener('keydown', event => {
      if (event.key === 'Escape' && button.getAttribute('aria-expanded') === 'true') closeMenu(true);
    });
    const query = window.matchMedia('(max-width: 860px)');
    query.addEventListener('change', () => closeMenu());
  }
  const year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();
  document.querySelectorAll('.badge-img').forEach(img => {
    const hide = () => { img.hidden = true; };
    img.addEventListener('error', hide);
    if (img.complete && !img.naturalWidth) hide();
  });
})();

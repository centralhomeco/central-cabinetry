'use strict';
(() => {
  const nav = document.querySelector('.navbar');
  const links = nav.querySelector('#navLinks'), toggle = nav.querySelector('.nav-toggle');
  const setOpen = open => {
    links.classList.toggle('open', open);
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close navigation menu' : 'Open navigation menu');
  };
  toggle.addEventListener('click', () => setOpen(!links.classList.contains('open')));
  links.querySelectorAll('a').forEach(link => link.addEventListener('click', () => setOpen(false)));
  document.addEventListener('click', event => { if (!nav.contains(event.target)) setOpen(false); });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && links.classList.contains('open')) { setOpen(false); toggle.focus(); }
  });
  window.matchMedia('(max-width: 600px)').addEventListener('change', () => setOpen(false));
})();
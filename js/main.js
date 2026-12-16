const toggle = document.querySelector('.nav__toggle');
const menu = document.querySelector('#nav-menu');

function setMenu(open) {
  menu.classList.toggle('is-open', open);
  toggle.setAttribute('aria-expanded', String(open));
  toggle.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
}

if (toggle && menu) {
  toggle.addEventListener('click', () => {
    const isOpen = toggle.getAttribute('aria-expanded') === 'true';
    setMenu(!isOpen);
  });


  menu.addEventListener('click', (event) => {
    if (event.target.closest('a')) setMenu(false);
  });

 
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && menu.classList.contains('is-open')) {
      setMenu(false);
      toggle.focus();
    }
  });
}

const header = document.querySelector('.header');
const hero = document.querySelector('.hero');

if (header && hero) {
  const observer = new IntersectionObserver(
    ([entry]) => header.classList.toggle('is-scrolled', !entry.isIntersecting),
    { rootMargin: '-64px 0px 0px 0px' }  
  );
  observer.observe(hero);
}
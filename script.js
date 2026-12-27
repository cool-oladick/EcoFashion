const menu = document.querySelector('menu');
const burger = document.querySelector('.burger');

burger.addEventListener('click', () => {
  const open = menu.classList.toggle('open');
  burger.textContent = open ? '✕' : '☰';
  burger.setAttribute('aria-expanded', open);
});
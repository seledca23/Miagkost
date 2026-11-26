const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');

menuButton.addEventListener('click', () => {
  const isOpen = nav.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(isOpen));
});

nav.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    nav.classList.remove('open');
    menuButton.setAttribute('aria-expanded', 'false');
  });
});

document.querySelectorAll('.heart-button').forEach(button => {
  button.addEventListener('click', () => {
    button.classList.toggle('active');
    button.textContent = button.classList.contains('active') ? '♥' : '♡';
  });
});

const orderForm = document.querySelector('#order-form');
const toySelect = document.querySelector('#toy');

document.querySelectorAll('.product-order').forEach(button => {
  button.addEventListener('click', () => {
    toySelect.value = button.dataset.product;
    document.querySelector('#contacts').scrollIntoView({ behavior: 'smooth' });
    window.setTimeout(() => toySelect.focus({ preventScroll: true }), 450);
  });
});

orderForm.addEventListener('submit', (event) => {
  event.preventDefault();
  if (!orderForm.reportValidity()) return;

  const success = orderForm.querySelector('.order-success');
  success.textContent = summary;
  success.hidden = false;
});

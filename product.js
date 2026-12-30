// 1. Список товаров лежит в products.js

// 2. Берём id из адреса: product.html?id=cap
const id = new URLSearchParams(location.search).get('id');
const product = products.find(item => item.id === id) || products[0];

// 3. Подставляем данные на страницу
document.querySelector('#name').textContent = product.name;
document.querySelector('#price').textContent = '€' + product.price;
document.querySelector('#description').textContent = product.description;
document.querySelector('#photo').src = product.photo;
document.querySelector('#photo').alt = product.name;
document.title = product.name + ' | EcoFashion';

// 4. Выбор размера
const sizes = document.querySelectorAll('.sizes button');
sizes.forEach(button => {
  button.addEventListener('click', () => {
    sizes.forEach(b => b.classList.remove('active'));
    button.classList.add('active');
  });
});

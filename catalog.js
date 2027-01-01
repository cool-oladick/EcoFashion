const list = document.querySelector('#list');

// Создаём по карточке на каждый товар
function card(p) {
  return `
  <article class="item glass">
    <img src="${p.photo}" alt="${p.name}">
    <div class="item-body">
      <h3>${p.name}</h3>
      <p>${p.description}</p>
      <div class="item-bottom">
        <span>Ціна<br><b>€${p.price}</b></span>
        <a href="product.html?id=${p.id}" class="glass">Дивитись</a>
        <img src="images/Shopping-cart.png" alt="">
      </div>
    </div>
  </article>`;
}

function show(id, items) {
  document.querySelector('#' + id).innerHTML = items.map(card).join('');
}

show('popular', products.slice(0, 6));
show('new', products.slice(6, 12));
show('cheap', products.slice(12));

// Поиск: прячем карточки, где нет введённого текста
document.querySelector('#search').addEventListener('input', event => {
  const text = event.target.value.toLowerCase();
  document.querySelectorAll('.item').forEach(item => {
    item.hidden = !item.querySelector('h3').textContent.toLowerCase().includes(text);
  });
});
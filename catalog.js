const list = document.querySelector('#list');

// Создаём по карточке на каждый товар
list.innerHTML = products.map(p => `
  <article class="item">
    <img src="${p.photo}" alt="${p.name}">
    <div class="item-body">
      <h3>${p.name}</h3>
      <p>${p.description}</p>
      <div class="item-bottom">
        <span>Ціна<br><b>€${p.price}</b></span>
        <a href="product.html?id=${p.id}">Дивитись</a>
        <img src="images/Shopping-cart.png" alt="">
      </div>
    </div>
  </article>`).join('');

// Поиск: прячем карточки, где нет введённого текста
document.querySelector('#search').addEventListener('input', event => {
  const text = event.target.value.toLowerCase();
  list.querySelectorAll('.item').forEach((card, i) => {
    card.hidden = !products[i].name.toLowerCase().includes(text);
  });
});

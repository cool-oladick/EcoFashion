// 1. Все товары лежат в одном списке
const products = [
  { id: 'hoodie', name: 'Organic Cotton Hoodie', price: €49, photo: 'images/Organic-Cotton-Hoodie.png',
    description: 'М’яке худі з органічної бавовни для щоденного комфорту.' },
  { id: 'tshirt', name: 'Relaxed Fit T-Shirt', price: €25, photo: 'images/Relaxed Fit T-Shirt.png',
    description: 'Базова футболка вільного крою з дихаючої тканини' },
  { id: 'jacket', name: 'Minimal Zip Jacket', price: €42, photo: 'images/Minimal-Zip-Jacket.png',
    description: 'Легка куртка на блискавці з чистим дизайном' },
  { id: 'cap', name: 'Eco Cotton Cap', price: €14, photo: 'images/Eco-Cotton-Cap.png',
    description: 'Кепка з натуральної тканини для повсякденного стилю' },
  { id: 'shirt', name: 'Linen Summer Shirt', price: €39, photo: 'images/Linen Summer Shirt.png',
    description: 'Легка лляна сорочка для теплої погоди'},
  {id: 'pants', name: 'Eco Jogger Pants', price: €45, photo: 'images/Eco Jogger Pants.png', 
    description: 'Зручні штани з перероблених матеріалів'},
  {id: 'sweatshirt', name: 'Minimal Oversize Sweatshirt', price: €42, photo: 'images/Minimal Oversize Sweatshirt.png',
    description: 'Сучасний oversize крій у стриманому стилі'},
  {id: 'bag', name: 'Recycled Fabric Tote Bag', price: €19, photo: 'images/Recycled Fabric Tote Bag.png'
    description: 'Еко-сумка для щоденного використання'},
  {id: 'hoodie2', name: 'Washed Black Oversize Hoodie', price: €55, photo: 'images/Washed Black Oversize Hoodie.png'
    description: 'Худі з ефектом вінтажного прання та сучасним oversize силуетом'},
  {id: 'tshirt2', name: 'Boxy Fit Cropped T-Shirt', price: €29, photo: 'images/Boxy Fit Cropped T-Shirt.png'
    description: 'Футболка укороченого крою з чіткою формою та легкою тканиною'},
  {id: 'pants2', name: 'Wide Leg Eco Pants', price: €52, photo: 'images/Wide Leg Eco Pants.png'
    description: 'Широкі штани з м’якого еко-матеріалу для свободи рухів'},
    {id: 'longsleeve', name: 'Layered Organic Longsleeve', price: €34, photo: 'images/Layered Organic Longsleeve.png'
    description: 'Лонгслів з ефектом багатошаровості та натуральної тканини'},
    {id: 'neutraltoneset', name: 'Neutral Tone Set', price: €75, photo: 'images/Neutral Tone Set.png'
    description: 'Комплект у природних відтінках для цілісного і сучасного образу'},
    {id: 'tshirt3', name: 'Basic Organic T-Shirt', price: €19, photo: 'images/Basic Organic T-Shirt.png'
    description: 'Проста футболка з органічної бавовни'},
    {id: 'lightweightecotanktop', name: 'Lightweight Eco Tank Top', price: €15, photo: 'images/Lightweight Eco Tank Top.png'
    description: 'Легка майка з дихаючої тканини для теплої погоди'},
    {id: 'shorts', name: 'Soft Cotton Shorts', price: €22, photo: 'images/Soft Cotton Shorts.png'
    description: 'Зручні шорти з м’якої бавовни для дому та прогулянок'},
    {id: 'simplelongsleevetee', name: 'Simple Longsleeve Tee', price: €24, photo: 'images/Simple Longsleeve Tee.png'
    description: 'Базовий лонгслів без зайвих деталей'},
    {id: 'reusablefabrictote', name: 'Reusable Fabric Tote', price: €12, photo: 'images/Reusable Fabric Tote.png'
    description: 'Мінімалістична еко-сумка для покупок і щоденних справ'}
];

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

const orderPage = document.getElementById("orderPage");
const MyOrdersButtons = document.querySelectorAll("#MyOrders, .show-orders");
const Products = document.querySelector(".Products");
const Cart = document.querySelector(".myCart");

const ProductsArray = [
  {id:"p1", name:"Apple Crumble", price:5, image:"applePie.png"},
  {id:"p2", name:"Blueberry Dome", price:6, image:"blueberry-cake.png"},
  {id:"p3", name:"Choco Cherry Cake", price:4, image:"Choclatecake.png"},
  {id:"p4", name:"Berry Slice", price:5, image:"rosberryCake.png"},
  {id:"p5", name:"Strawberry Popcake", price:3, image:"strawberrycake.png"},
];


orderPage.addEventListener('click', () => { 
  document.getElementById("FirstPage").style.display="none";
  document.querySelector(".Orders").style.display = "none"; 
  document.querySelector(".mainPage").style.display = "block"; 
});


MyOrdersButtons.forEach(btn => btn.addEventListener('click', () => { 
  document.getElementById("FirstPage").style.display="none";
  document.querySelector(".Orders").style.display = "block"; 
  document.querySelector(".mainPage").style.display = "none"; 
}));


ProductsArray.forEach(product => {
  Products.innerHTML += `
    <div class="product-card">
      <img src="${product.image}" alt="${product.name}">
      <strong class="product-name">${product.name}</strong>
      <p class="product-price">Price: $${product.price}</p>
      <button class="add-to-cart" data-id="${product.id}">Order</button>
    </div>
  `;
});


let cart = [];
const savedCart = localStorage.getItem('cart');
if(savedCart) cart = JSON.parse(savedCart);
renderCart();


Products.addEventListener('click', e => {
  if(!e.target.classList.contains('add-to-cart')) return;
  const productId = e.target.dataset.id;
  const found = ProductsArray.find(p => p.id === productId);
  const existing = cart.find(item => item.id === productId);

  if(existing) existing.quantity++;
  else cart.push({...found, quantity:1});

  localStorage.setItem('cart', JSON.stringify(cart));
  renderCart();
  alert(`${found.name} added to cart!`);
});


Cart.addEventListener('click', e => {
  const productId = e.target.dataset.id;
  if(!productId) return;
  const found = cart.find(item => item.id === productId);
  if(!found) return;

  if(e.target.classList.contains('add-item')) found.quantity++;
  if(e.target.classList.contains('remove-item')) {
    if(found.quantity > 1) found.quantity--;
    else cart = cart.filter(i => i.id !== productId);
  }

  localStorage.setItem('cart', JSON.stringify(cart));
  renderCart();
});


function renderCart() {
  Cart.innerHTML = "";

  if(cart.length === 0){
    Cart.innerHTML = `<div class="empty-cart">Your cart is empty!</div>`;
    document.getElementById('clear-cart').style.display = "none"; // hide clear button
    return;
  }

  let total = 0;
  cart.forEach(item => {
    total += item.price * item.quantity;
    Cart.innerHTML += `
      <div class="cart-card">
        <img src="${item.image}" alt="${item.name}">
        <strong class="cart-name">${item.name}</strong>
        <p class="cart-price">Price: $${item.price}</p>
        <p class="cart-quantity">Quantity: ${item.quantity}</p>
        <div class="cart-buttons">
          <button class="add-item" data-id="${item.id}">+</button>
          <button class="remove-item" data-id="${item.id}">-</button>
        </div>
      </div>
    `;
  });

  Cart.innerHTML += `<h3 style="text-align:center;">Total: $${total.toFixed(2)}</h3>`;
  document.getElementById('clear-cart').style.display = "inline-block"; // show clear button
}


document.getElementById('clear-cart').addEventListener('click', () => {
  cart = [];
  localStorage.removeItem('cart');
  renderCart();
});
const goToShop = document.getElementById("goToShop");
goToShop.addEventListener('click', () => {
  document.querySelector(".Orders").style.display = "none";
  document.querySelector(".mainPage").style.display = "block";
});

// Product data lives in one simple list, making store updates easy.
const products = [
  { id: 1, name: "Casio F-91W-1", price: 499, category: "Classic", image: "https://th.bing.com/th?id=OPHS.qIHC06GGMzxiIg474C474&o=5&pid=21.1&w=884&h=884", description: "Iconic black digital watch with alarm, stopwatch and classic resin strap." },
  { id: 2, name: "Casio F-91WS-2CF", price: 699, category: "Classic", image: "https://th.bing.com/th?id=OPHS.2AW9LR0pR%2fYzzw474C474&o=5&pid=21.1&w=882&h=882", description: "A translucent blue version of Casio's lightweight everyday digital watch." },
  { id: 3, name: "Casio F-91W-3HDG", price: 599, category: "Classic", image: "https://th.bing.com/th?id=OPHS.QoExo2btxRNCww474C474&o=5&pid=21.1&w=835&h=835", description: "Classic black resin styling matched with a distinctive green digital dial." },
  { id: 4, name: "Casio A159WGEA-1MV", price: 1299, category: "Vintage", image: "https://th.bing.com/th?id=OPHS.%2bPoXdu%2fE9gqNVg474C474&o=5&pid=21.1&w=860&h=860", description: "Gold-tone stainless-steel vintage watch with a practical digital display." },
  { id: 5, name: "Casio A158WETG-9AVT", price: 1499, category: "Vintage", image: "https://th.bing.com/th?id=OPHS.GOBP3P9H9Y9D7A474C474&o=5&pid=21.1&w=561&h=561", description: "Retro gold digital styling with stopwatch, alarm and date display." },
  { id: 6, name: "Casio A158WEGV-9A", price: 1699, category: "Vintage", image: "https://th.bing.com/th?id=OPHS.JhFMeDeim25EiQ474C474&o=5&pid=21.1&w=474&h=474", description: "A gold-tone vintage digital watch finished with elegant green accents." },
  { id: 7, name: "Casio G-Shock GA-2100-1A1", price: 2699, category: "G-Shock", image: "https://th.bing.com/th?id=OPHS.i%2fvAJRs0OLLGkA474C474&o=5&pid=21.1&w=718&h=718", description: "Tough all-black analog-digital G-Shock with 200-metre water resistance." },
  { id: 8, name: "Casio G-Shock GA-B2100-1A", price: 3499, category: "G-Shock", image: "https://th.bing.com/th?id=OPHS.y8amLGASGUxDFg474C474&o=5&pid=21.1&w=474&h=474", description: "Solar-powered G-Shock with Bluetooth connectivity and a black resin case." }
];
let cart = JSON.parse(localStorage.getItem("novacart-cart")) || [];
const money = value => new Intl.NumberFormat("en-ZA", { style: "currency", currency: "ZAR" }).format(value);
const grid = document.querySelector("#productGrid");

function renderProducts(category = "all") {
  const visible = category === "all" ? products : products.filter(p => p.category === category);
  grid.innerHTML = visible.map(product => `
    <article class="product-card">
      <div class="product-art"><img src="${product.image}" alt="${product.name}" loading="lazy"></div>
      <div class="product-info"><span class="tag">${product.category}</span><h3>${product.name}</h3><p>${product.description}</p>
        <div class="product-bottom"><strong>${money(product.price)}</strong><button class="add-button" data-id="${product.id}" type="button">Add to cart</button></div>
      </div>
    </article>`).join("");
}
function saveAndRenderCart() { localStorage.setItem("novacart-cart", JSON.stringify(cart)); renderCart(); }
function addToCart(id) { const item = cart.find(i => i.id === id); item ? item.quantity++ : cart.push({ id, quantity: 1 }); saveAndRenderCart(); openCart(); }
function changeQuantity(id, amount) { const item = cart.find(i => i.id === id); if (!item) return; item.quantity += amount; if (item.quantity <= 0) cart = cart.filter(i => i.id !== id); saveAndRenderCart(); }
function removeItem(id) { cart = cart.filter(i => i.id !== id); saveAndRenderCart(); }
function renderCart() {
  const container = document.querySelector("#cartItems");
  const count = cart.reduce((sum, item) => sum + item.quantity, 0);
  document.querySelector("#cartCount").textContent = count;
  if (!cart.length) container.innerHTML = '<p class="empty-cart">Your cart is empty. Add something you like.</p>';
  else container.innerHTML = cart.map(item => { const p = products.find(product => product.id === item.id); return `<div class="cart-item"><div><strong>${p.name}</strong><br><small>${money(p.price)} each</small></div><button class="remove" data-remove="${p.id}" type="button">Remove</button><div class="quantity"><button data-change="-1" data-id="${p.id}" type="button">−</button><span>${item.quantity}</span><button data-change="1" data-id="${p.id}" type="button">+</button></div><strong>${money(p.price * item.quantity)}</strong></div>`; }).join("");
  const total = cart.reduce((sum, item) => sum + products.find(p => p.id === item.id).price * item.quantity, 0);
  document.querySelector("#cartTotal").textContent = money(total);
}
function openCart(){ document.querySelector("#cartPanel").classList.add("open"); document.querySelector("#overlay").classList.add("show"); document.querySelector("#cartPanel").setAttribute("aria-hidden","false"); }
function closeCart(){ document.querySelector("#cartPanel").classList.remove("open"); document.querySelector("#overlay").classList.remove("show"); document.querySelector("#cartPanel").setAttribute("aria-hidden","true"); }
document.addEventListener("click", e => { if (e.target.matches(".add-button")) addToCart(Number(e.target.dataset.id)); if (e.target.dataset.change) changeQuantity(Number(e.target.dataset.id), Number(e.target.dataset.change)); if (e.target.dataset.remove) removeItem(Number(e.target.dataset.remove)); });
document.querySelector("#categoryFilter").addEventListener("change", e => renderProducts(e.target.value));
document.querySelector("#openCart").addEventListener("click", openCart); document.querySelector("#closeCart").addEventListener("click", closeCart); document.querySelector("#overlay").addEventListener("click", closeCart);
const dialog = document.querySelector("#checkoutDialog");
document.querySelector("#checkoutButton").addEventListener("click", () => { if (!cart.length) return alert("Your cart is empty."); closeCart(); dialog.showModal(); });
document.querySelector("#closeCheckout").addEventListener("click", () => dialog.close());
document.querySelector("#checkoutForm").addEventListener("submit", e => { e.preventDefault(); const name = new FormData(e.target).get("name").trim(); document.querySelector("#checkoutMessage").textContent = `Thanks, ${name}! Your demo order has been placed.`; cart = []; saveAndRenderCart(); e.target.reset(); setTimeout(() => dialog.close(), 2200); });
document.querySelector("#year").textContent = new Date().getFullYear(); renderProducts(); renderCart();

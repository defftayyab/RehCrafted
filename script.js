const WHATSAPP_NUMBER = "+91 77384 97338";
const products = [
  {
    id: 1,
    name: "The Blush Lily",
    category: "bouquet",
    price: 899,
    image: "assets/demo-2.jpg",
    tag: "CUSTOM FAVOURITE",
    description: "A dreamy arrangement of handmade lilies in soft, romantic shades."
  },
  {
    id: 2,
    name: "Pretty in Pink",
    category: "bouquet",
    price: 749,
    image: "assets/demo-3.jpg",
    tag: "HANDMADE WITH LOVE",
    description: "A little bundle of pink blooms for someone special."
  },
  {
    id: 3,
    name: "Sunny Side Up",
    category: "single",
    price: 299,
    image: "assets/demo-1.jpg",
    tag: "LITTLE SUNSHINE",
    description: "A cheerful handmade flower to brighten up your day."
  },
  {
    id: 4,
    name: "The Bluebell Bloom",
    category: "single",
    price: 349,
    image: "assets/demo-1.jpg",
    tag: "SOMETHING BLUE",
    description: "A pretty little bloom with a playful pop of colour."
  },
  {
    id: 5,
    name: "Petal Party",
    category: "bouquet",
    price: 999,
    image: "assets/demo-2.jpg",
    tag: "BEST FOR GIFTING",
    description: "A colourful arrangement made for happy occasions."
  },
  {
    id: 6,
    name: "Little Love Charm",
    category: "gifts",
    price: 199,
    image: "assets/demo-3.jpg",
    tag: "A TINY SURPRISE",
    description: "A sweet handmade keepsake for your favourite person."
  }
];

let cart = [];
let activeFilter = "all";

const productGrid = document.getElementById("productGrid");
const cartDrawer = document.getElementById("cartDrawer");
const cartBackdrop = document.getElementById("cartBackdrop");
const cartItems = document.getElementById("cartItems");
const cartCount = document.getElementById("cartCount");
const cartTotal = document.getElementById("cartTotal");
const toast = document.getElementById("toast");

const money = amount => new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0
}).format(amount);

function renderProducts() {
  const visibleProducts = products.filter(product =>
    activeFilter === "all" || product.category === activeFilter
  );

  productGrid.innerHTML = visibleProducts.map(product => `
    <article class="product-card">
      <div class="product-image">
        <img src="${product.image}" alt="${product.name}" loading="lazy">
        <span class="product-tag">${product.tag}</span>
      </div>
      <div class="product-info">
        <h3>${product.name}</h3>
        <p>${product.description}</p>
        <div class="product-bottom">
          <span class="product-price">${money(product.price)}</span>
          <button class="add-button" data-add="${product.id}">Add to bag +</button>
        </div>
      </div>
    </article>
  `).join("");
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(showToast.timeout);
  showToast.timeout = setTimeout(() => toast.classList.remove("show"), 2500);
}

function addToCart(id) {
  const product = products.find(item => item.id === id);
  const existing = cart.find(item => item.id === id);

  if (existing) {
    existing.quantity++;
  } else {
    cart.push({ ...product, quantity: 1 });
  }

  renderCart();
  showToast(`${product.name} added to your little bag ♡`);
}

function updateQuantity(id, change) {
  const item = cart.find(product => product.id === id);

  if (!item) return;

  item.quantity += change;

  if (item.quantity <= 0) {
    cart = cart.filter(product => product.id !== id);
  }

  renderCart();
}

function removeFromCart(id) {
  cart = cart.filter(item => item.id !== id);
  renderCart();
}

function renderCart() {
  const count = cart.reduce((sum, item) => sum + item.quantity, 0);
  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  cartCount.textContent = count;
  cartTotal.textContent = money(total);

  if (cart.length === 0) {
    cartItems.innerHTML = `
      <div class="empty-cart">
        <div style="font-size:45px">🌷</div>
        Your bag is feeling a little empty.<br>
        Let's find it something lovely!
      </div>
    `;
    return;
  }

  cartItems.innerHTML = cart.map(item => `
    <div class="cart-item">
      <img src="${item.image}" alt="${item.name}">
      <div>
        <h4>${item.name}</h4>
        <p>${money(item.price)}</p>
        <div class="quantity">
          <button data-decrease="${item.id}" aria-label="Decrease quantity">−</button>
          <span>${item.quantity}</span>
          <button data-increase="${item.id}" aria-label="Increase quantity">+</button>
        </div>
      </div>
      <button class="remove-item" data-remove="${item.id}" aria-label="Remove item">✕</button>
    </div>
  `).join("");
}

function openCart() {
  cartDrawer.classList.add("open");
  cartBackdrop.classList.add("open");
  document.body.style.overflow = "hidden";
}

function closeCart() {
  cartDrawer.classList.remove("open");
  cartBackdrop.classList.remove("open");
  document.body.style.overflow = "";
}

function checkout() {
  if (cart.length === 0) {
    showToast("Your little bag is empty ♡");
    return;
  }

  if (!/^91\d{10}$/.test(WHATSAPP_NUMBER)) {
    showToast("Please configure the shop's WhatsApp number first.");
    return;
  }

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const orderDetails = cart.map(item =>
    `• ${item.name} × ${item.quantity} — ${money(item.price * item.quantity)}`
  ).join("\n");

  const message = [
    "Hello Rehcrafted! ♡",
    "",
    "I'd love to place an order:",
    "",
    orderDetails,
    "",
    `Subtotal: ${money(total)}`,
    "",
    "Please confirm availability, customisation options and shipping charges.",
    "Thank you!"
  ].join("\n");

  window.open(
    `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`,
    "_blank",
    "noopener"
  );
}

productGrid.addEventListener("click", event => {
  const button = event.target.closest("[data-add]");
  if (button) addToCart(Number(button.dataset.add));
});

cartItems.addEventListener("click", event => {
  const decrease = event.target.closest("[data-decrease]");
  const increase = event.target.closest("[data-increase]");
  const remove = event.target.closest("[data-remove]");

  if (decrease) updateQuantity(Number(decrease.dataset.decrease), -1);
  if (increase) updateQuantity(Number(increase.dataset.increase), 1);
  if (remove) removeFromCart(Number(remove.dataset.remove));
});

document.getElementById("filters").addEventListener("click", event => {
  const button = event.target.closest("[data-filter]");
  if (!button) return;

  activeFilter = button.dataset.filter;

  document.querySelectorAll(".filter").forEach(filter =>
    filter.classList.toggle("active", filter === button)
  );

  renderProducts();
});

document.querySelectorAll("[data-collection]").forEach(card => {
  card.addEventListener("click", () => {
    activeFilter = card.dataset.collection;

    document.querySelectorAll(".filter").forEach(filter =>
      filter.classList.toggle("active", filter.dataset.filter === activeFilter)
    );

    renderProducts();
  });
});

document.getElementById("cartToggle").addEventListener("click", openCart);
document.getElementById("cartClose").addEventListener("click", closeCart);
document.getElementById("continueShopping").addEventListener("click", closeCart);
cartBackdrop.addEventListener("click", closeCart);
document.getElementById("checkoutButton").addEventListener("click", checkout);

document.getElementById("menuToggle").addEventListener("click", () => {
  document.getElementById("navLinks").classList.toggle("show");
});

document.querySelectorAll("#navLinks a").forEach(link => {
  link.addEventListener("click", () => {
    document.getElementById("navLinks").classList.remove("show");
  });
});

document.getElementById("contactForm").addEventListener("submit", event => {
  event.preventDefault();

  const name = document.getElementById("contactName").value.trim();
  const email = document.getElementById("contactEmail").value.trim();
  const subject = document.getElementById("contactSubject").value;
  const message = document.getElementById("contactMessage").value.trim();

  const whatsappMessage = [
    "Hello Rehcrafted! ♡",
    "",
    `Name: ${name}`,
    `Email: ${email}`,
    `Enquiry: ${subject}`,
    "",
    message
  ].join("\n");

  if (!/^91\d{10}$/.test(WHATSAPP_NUMBER)) {
    showToast("Please configure the shop's WhatsApp number first.");
    return;
  }

  window.open(
    `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(whatsappMessage)}`,
    "_blank",
    "noopener"
  );
});

document.getElementById("customWhatsapp").addEventListener("click", event => {
  event.preventDefault();

  if (!/^91\d{10}$/.test(WHATSAPP_NUMBER)) {
    showToast("Please configure the shop's WhatsApp number first.");
    return;
  }

  window.open(
    `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Hello Rehcrafted! I'd love to discuss a custom creation. ♡")}`,
    "_blank",
    "noopener"
  );
});

renderProducts();
renderCart();

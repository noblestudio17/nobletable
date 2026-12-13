const menuItems = [
  {
    id: 1,
    name: "Noble Jollof",
    price: 85,
    category: ["popular", "mains"],
    tag: "Bestseller",
    description: "Smoky jollof rice, grilled chicken, fried plantain and house slaw.",
    image: "https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?auto=format&fit=crop&w=800&q=85"
  },
  {
    id: 2,
    name: "Banku & Tilapia",
    price: 110,
    category: ["popular", "grill"],
    tag: "Chef's pick",
    description: "Chargrilled tilapia, banku, pepper sauce and fresh vegetables.",
    image: "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&w=800&q=85"
  },
  {
    id: 3,
    name: "Coconut Curry",
    price: 78,
    category: ["popular", "mains"],
    tag: "Vegan",
    description: "Coconut curry, seasonal vegetables, herbs and fragrant basmati rice.",
    image: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=800&q=85"
  },
  {
    id: 4,
    name: "Pepper Steak",
    price: 125,
    category: ["mains", "grill"],
    tag: "Bold flavor",
    description: "Tender steak, pepper sauce, hand-cut fries and roasted tomatoes.",
    image: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=800&q=85"
  },
  {
    id: 5,
    name: "Spiced Chicken Wings",
    price: 65,
    category: ["grill", "popular"],
    tag: "Shareable",
    description: "Six flame-grilled wings with house spice and cooling yogurt dip.",
    image: "https://images.unsplash.com/photo-1527477396000-e27163b481c2?auto=format&fit=crop&w=800&q=85"
  },
  {
    id: 6,
    name: "Tropical Cooler",
    price: 32,
    category: ["drinks"],
    tag: "Fresh",
    description: "Pineapple, ginger, lime and mint, served over ice.",
    image: "https://images.unsplash.com/photo-1544145945-f90425340c7e?auto=format&fit=crop&w=800&q=85"
  },
  {
    id: 7,
    name: "Hibiscus Iced Tea",
    price: 28,
    category: ["drinks"],
    tag: "House blend",
    description: "Chilled hibiscus tea with citrus, ginger and raw honey.",
    image: "https://images.unsplash.com/photo-1499638309848-187458202001?auto=format&fit=crop&w=800&q=85"
  }
];

const menuGrid = document.getElementById("featured");
const cart = new Map();

function formatPrice(price) {
  return `GH₵ ${price}`;
}

function renderMenu(category = "popular") {
  const items = menuItems.filter((item) => item.category.includes(category)).slice(0, 6);
  menuGrid.innerHTML = items.map((item) => `
    <article class="menu-card">
      <div class="menu-card-image">
        <img src="${item.image}" alt="${item.name}" loading="lazy" />
        <span class="menu-card-tag">${item.tag}</span>
      </div>
      <div class="menu-card-body">
        <div class="menu-card-title">
          <h3>${item.name}</h3>
          <span class="menu-card-price">${formatPrice(item.price)}</span>
        </div>
        <p>${item.description}</p>
        <button class="add-button" type="button" data-id="${item.id}">Add to order</button>
      </div>
    </article>
  `).join("");
}

function updateCart() {
  const cartItems = document.getElementById("cartItems");
  const cartCount = document.getElementById("cartCount");
  const cartTotal = document.getElementById("cartTotal");
  const checkoutButton = document.getElementById("checkoutButton");
  const entries = [...cart.entries()];
  const count = entries.reduce((sum, [, quantity]) => sum + quantity, 0);
  const total = entries.reduce((sum, [id, quantity]) => {
    const item = menuItems.find((menuItem) => menuItem.id === id);
    return sum + item.price * quantity;
  }, 0);

  cartCount.textContent = count;
  cartTotal.textContent = formatPrice(total);
  checkoutButton.disabled = count === 0;

  if (!entries.length) {
    cartItems.innerHTML = `<div class="empty-cart"><p>Your order is empty.<br />Add a dish to get started.</p></div>`;
    return;
  }

  cartItems.innerHTML = entries.map(([id, quantity]) => {
    const item = menuItems.find((menuItem) => menuItem.id === id);
    return `
      <div class="cart-item">
        <img src="${item.image}" alt="" />
        <div>
          <h3>${item.name}</h3>
          <small>${formatPrice(item.price)}</small>
        </div>
        <div class="quantity" aria-label="Quantity for ${item.name}">
          <button type="button" data-action="decrease" data-id="${id}" aria-label="Decrease quantity">−</button>
          <span>${quantity}</span>
          <button type="button" data-action="increase" data-id="${id}" aria-label="Increase quantity">+</button>
        </div>
      </div>
    `;
  }).join("");
}

function openCart() {
  document.getElementById("cartDrawer").classList.add("open");
  document.getElementById("cartOverlay").classList.add("open");
  document.getElementById("cartDrawer").setAttribute("aria-hidden", "false");
  document.getElementById("cartOverlay").setAttribute("aria-hidden", "false");
  document.body.classList.add("locked");
}

function closeCart() {
  document.getElementById("cartDrawer").classList.remove("open");
  document.getElementById("cartOverlay").classList.remove("open");
  document.getElementById("cartDrawer").setAttribute("aria-hidden", "true");
  document.getElementById("cartOverlay").setAttribute("aria-hidden", "true");
  document.body.classList.remove("locked");
}

document.querySelectorAll(".menu-tab").forEach((tab) => {
  tab.addEventListener("click", () => {
    document.querySelectorAll(".menu-tab").forEach((item) => {
      item.classList.remove("active");
      item.setAttribute("aria-selected", "false");
    });
    tab.classList.add("active");
    tab.setAttribute("aria-selected", "true");
    renderMenu(tab.dataset.category);
  });
});

menuGrid.addEventListener("click", (event) => {
  const button = event.target.closest(".add-button");
  if (!button) return;
  const id = Number(button.dataset.id);
  cart.set(id, (cart.get(id) || 0) + 1);
  updateCart();
  openCart();
});

document.getElementById("cartButton").addEventListener("click", openCart);
document.getElementById("cartClose").addEventListener("click", closeCart);
document.getElementById("cartOverlay").addEventListener("click", closeCart);

document.getElementById("cartItems").addEventListener("click", (event) => {
  const button = event.target.closest("button[data-action]");
  if (!button) return;
  const id = Number(button.dataset.id);
  const quantity = cart.get(id) || 0;
  if (button.dataset.action === "increase") cart.set(id, quantity + 1);
  if (button.dataset.action === "decrease") {
    if (quantity <= 1) cart.delete(id);
    else cart.set(id, quantity - 1);
  }
  updateCart();
});

document.getElementById("checkoutButton").addEventListener("click", () => {
  if (!cart.size) return;
  const lines = [...cart.entries()].map(([id, quantity]) => {
    const item = menuItems.find((menuItem) => menuItem.id === id);
    return `- ${item.name} x${quantity} (${formatPrice(item.price * quantity)})`;
  });
  const total = [...cart.entries()].reduce((sum, [id, quantity]) => {
    const item = menuItems.find((menuItem) => menuItem.id === id);
    return sum + item.price * quantity;
  }, 0);
  const message = `Hello Noble Table! I would like to place an order:\n\n${lines.join("\n")}\n\nTotal: ${formatPrice(total)}\n\nName:\nPickup/Delivery:`;
  window.open(`https://wa.me/233538493230?text=${encodeURIComponent(message)}`, "_blank", "noopener");
});

const menuToggle = document.getElementById("menuToggle");
const mobileNav = document.getElementById("mobileNav");
menuToggle.addEventListener("click", () => {
  const open = menuToggle.classList.toggle("open");
  mobileNav.classList.toggle("open", open);
  menuToggle.setAttribute("aria-expanded", String(open));
});
mobileNav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    menuToggle.classList.remove("open");
    mobileNav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

document.getElementById("bookingForm").addEventListener("submit", (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  const data = new FormData(form);
  const message = [
    "Hello Noble Table! I would like to request a table booking.",
    "",
    `Name: ${data.get("name")}`,
    `Phone: ${data.get("phone")}`,
    `Date: ${data.get("date")}`,
    `Guests: ${data.get("guests")}`
  ].join("\n");
  window.open(`https://wa.me/233538493230?text=${encodeURIComponent(message)}`, "_blank", "noopener");
});

const dateInput = document.querySelector('input[name="date"]');
const today = new Date();
const localToday = new Date(today.getTime() - today.getTimezoneOffset() * 60000)
  .toISOString()
  .split("T")[0];
dateInput.min = localToday;

const sections = document.querySelectorAll("main section[id]");
const desktopLinks = document.querySelectorAll(".desktop-nav a");
if ("IntersectionObserver" in window) {
  const sectionObserver = new IntersectionObserver((entries) => {
    const visible = entries
      .filter((entry) => entry.isIntersecting)
      .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
    if (!visible) return;
    desktopLinks.forEach((link) => {
      link.classList.toggle("active", link.getAttribute("href") === `#${visible.target.id}`);
    });
  }, { rootMargin: "-20% 0px -55%", threshold: [0.1, 0.3, 0.6] });
  sections.forEach((section) => sectionObserver.observe(section));
}

renderMenu("popular");
updateCart();

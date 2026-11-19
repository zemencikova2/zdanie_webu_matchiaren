const menuToggle = document.querySelector(".menu-toggle");
const mainNav = document.querySelector(".main-nav");
const pages = [...document.querySelectorAll("[data-page]")];
const cart = new Map();

const products = [
  { id: "chasen", category: "prislusenstvo", name: "Chasen – bambusová metlička", price: 12.9 },
  { id: "chashaku", category: "prislusenstvo", name: "Chashaku – bambusová lyžička", price: 4.9 },
  { id: "chawan", category: "prislusenstvo", name: "Chawan – miska na matchu", price: 18.9 },
  { id: "sito", category: "prislusenstvo", name: "Sito na matchu", price: 5.9 },
  { id: "kyusu", category: "prislusenstvo", name: "Kyusu – čajová kanvička", price: 8.9 },
  { id: "sada-pomocok", category: "prislusenstvo", name: "Sada – set príslušenstva", price: 39.9 },
  { id: "ceremonial", category: "prasky", name: "Ceremonial Grade", price: 24.9, caption: "Jemná a najvyššej kvality" },
  { id: "premium", category: "prasky", name: "Premium Grade", price: 18.9, caption: "Vyvážená chuť" },
  { id: "culinary", category: "prasky", name: "Culinary Grade", price: 12.9, caption: "Na varenie a pečenie" },
  { id: "latte-grade", category: "prasky", name: "Latte Grade", price: 15.9, caption: "Ideálna do matcha latté" },
  { id: "latte-mix", category: "napoje", name: "Matcha latte", price: 6.9, caption: "Na prípravu krémového latté" },
  { id: "iced-matcha", category: "napoje", name: "Matcha na ľad", price: 7.9, caption: "Osviežujúca aj za studena" },
  { id: "energy", category: "produkty-z-matci", name: "Matcha energy 100 g", price: 5.9 },
  { id: "snack-bar", category: "produkty-z-matci", name: "Matcha snack bar", price: 6.9 },
  { id: "protein-bites", category: "produkty-z-matci", name: "Matcha protein bites", price: 8.9 },
  { id: "protective", category: "produkty-z-matci", name: "Matcha proteínové tyčinky", price: 2.9 },
  { id: "granola", category: "produkty-z-matci", name: "Matcha granola 250 g", price: 7.9 },
  { id: "chocolate", category: "produkty-z-matci", name: "Horúca čokoláda s matchou", price: 4.9 },
  { id: "cookies", category: "produkty-z-matci", name: "Sušienky s matchou", price: 6.9 },
  { id: "gift-prislusenstvo", category: "darceky", name: "Darčeková sada – Príslušenstvo", price: 44.9, colors: true },
  { id: "gift-matcha", category: "darceky", name: "Darčeková sada – Matcha párty", price: 59.9, colors: true },
  { id: "gift-classic", category: "darceky", name: "Darčeková sada – Klasik set", price: 29.9 },
];

const categories = [
  { id: "prislusenstvo", name: "Príslušenstvo" },
  { id: "prasky", name: "Matcha prášky" },
  { id: "napoje", name: "Matcha nápoje" },
  { id: "produkty-z-matci", name: "Produkty z matche" },
  { id: "darceky", name: "Darčekové balenia" },
];

const formatPrice = (price) =>
  `${price.toLocaleString("sk-SK", { minimumFractionDigits: 2, maximumFractionDigits: 2 })} €`;

const photoMarkup = (label, className = "product-photo") => `
  <span class="mock-photo ${className}" role="img" aria-label="${label}">
    <span class="photo-sun"></span><span class="photo-mountains"></span>
  </span>`;

function renderCatalog(target, includePrices, includeCategoryIds) {
  target.innerHTML = categories
    .map((category) => {
      const groupProducts = products.filter((product) => product.category === category.id);
      return `
        <section class="product-group" ${includeCategoryIds ? `id="${category.id}"` : ""} aria-labelledby="${target.id}-${category.id}">
          <h2 id="${target.id}-${category.id}">${category.name}</h2>
          <div class="product-grid">
            ${groupProducts
              .map(
                (product) => `
                  <article class="product-card">
                    <button class="product-image-button" type="button" data-product-id="${product.id}" aria-label="Zväčšiť obrázok: ${product.name}">
                      ${photoMarkup(`Ilustračný obrázok produktu ${product.name}`)}
                    </button>
                    <span class="product-name">${product.name}</span>
                    ${product.caption ? `<span class="product-caption">${product.caption}</span>` : ""}
                    ${includePrices
                      ? `<div class="product-meta"><span class="product-price">${formatPrice(product.price)}</span><button class="add-to-cart" type="button" data-add-to-cart="${product.id}" aria-label="Pridať ${product.name} do košíka">+</button></div><div class="color-options" aria-label="Dostupné farebné varianty"><span></span><span></span><span></span><span></span><span></span></div>`
                      : `<div class="color-options" aria-label="Dostupné farebné varianty"><span></span><span></span><span></span><span></span><span></span></div>`}
                  </article>`,
              )
              .join("")}
          </div>
        </section>`;
    })
    .join("");
}

const productCatalog = document.querySelector("#product-catalog");
renderCatalog(productCatalog, true, true);

function showPage() {
  const [pageName = "domov", targetId] = window.location.hash.slice(1).split("#");
  const validPage = pages.some((page) => page.dataset.page === pageName);
  const pageToShow = validPage ? pageName : "domov";

  pages.forEach((page) => {
    page.hidden = page.dataset.page !== pageToShow;
  });

  document.querySelectorAll(".main-nav a, .footer-nav a").forEach((link) => {
    const linkPage = link.getAttribute("href")?.slice(1).split("#")[0];
    const isActive = linkPage === pageToShow;
    link.classList.toggle("is-active", isActive);
    if (isActive) {
      link.setAttribute("aria-current", "page");
    } else {
      link.removeAttribute("aria-current");
    }
  });

  if (targetId) {
    requestAnimationFrame(() => document.getElementById(targetId)?.scrollIntoView({ behavior: "smooth" }));
  } else {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  mainNav.classList.remove("is-open");
  menuToggle?.setAttribute("aria-expanded", "false");
}

function renderCart() {
  const cartItems = document.querySelector("#cart-items");
  const cartEmpty = document.querySelector(".cart-empty");
  const count = [...cart.values()].reduce((total, quantity) => total + quantity, 0);
  const total = [...cart.entries()].reduce((sum, [id, quantity]) => {
    const product = products.find((item) => item.id === id);
    return sum + product.price * quantity;
  }, 0);

  document.querySelector(".cart-count").textContent = count;
  document.querySelector("#cart-total").textContent = formatPrice(total);
  cartEmpty.hidden = count > 0;
  cartItems.innerHTML = [...cart.entries()]
    .map(([id, quantity]) => {
      const product = products.find((item) => item.id === id);
      return `
        <article class="cart-row">
          ${photoMarkup(`Ilustračný obrázok produktu ${product.name}`, "")}
          <div><h3>${product.name}</h3><p>${formatPrice(product.price)} / ks</p></div>
          <div class="quantity-controls" aria-label="Množstvo ${product.name}">
            <button type="button" data-cart-action="decrease" data-product-id="${id}" aria-label="Znížiť množstvo">−</button>
            <span>${quantity}</span>
            <button type="button" data-cart-action="increase" data-product-id="${id}" aria-label="Zvýšiť množstvo">+</button>
          </div>
          <button type="button" class="remove-item" data-cart-action="remove" data-product-id="${id}">Odstrániť</button>
        </article>`;
    })
    .join("");
}

function addToCart(productId) {
  cart.set(productId, (cart.get(productId) || 0) + 1);
  renderCart();
}

window.addEventListener("hashchange", showPage);
showPage();
renderCart();

menuToggle?.addEventListener("click", () => {
  const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isExpanded));
  mainNav.classList.toggle("is-open", !isExpanded);
});

document.addEventListener("click", (event) => {
  const link = event.target.closest('a[href^="#"]');
  if (link && mainNav.contains(link)) {
    mainNav.classList.remove("is-open");
    menuToggle?.setAttribute("aria-expanded", "false");
  }

  const addButton = event.target.closest("[data-add-to-cart]");
  if (addButton) {
    addToCart(addButton.dataset.addToCart);
  }

  const cartButton = event.target.closest("[data-cart-action]");
  if (cartButton) {
    const { productId, cartAction } = cartButton.dataset;
    const quantity = cart.get(productId) || 0;
    if (cartAction === "increase") cart.set(productId, quantity + 1);
    if (cartAction === "decrease" && quantity > 1) cart.set(productId, quantity - 1);
    if (cartAction === "decrease" || cartAction === "remove") {
      if (quantity <= 1 || cartAction === "remove") cart.delete(productId);
    }
    renderCart();
  }

  const playButton = event.target.closest(".play-button");
  if (playButton) {
    document.querySelector(".video-notice").hidden = false;
  }

  const accountTab = event.target.closest("[data-account-tab]");
  if (accountTab) {
    const selectedTab = accountTab.dataset.accountTab;
    document.querySelectorAll("[data-account-tab]").forEach((tab) => {
      tab.setAttribute("aria-selected", String(tab === accountTab));
    });
    document.querySelectorAll("[data-account-form]").forEach((form) => {
      form.hidden = form.dataset.accountForm !== selectedTab;
    });
    document.querySelector(".account-feedback").hidden = true;
  }
});

const accountDialog = document.querySelector(".account-dialog");
document.querySelector("[data-open-account]").addEventListener("click", () => accountDialog.showModal());
document.querySelector("[data-close-account]").addEventListener("click", () => accountDialog.close());
accountDialog.addEventListener("click", (event) => {
  if (event.target === accountDialog) accountDialog.close();
});

document.querySelectorAll(".product-catalog").forEach((catalog) => {
  catalog.addEventListener("click", (event) => {
    const imageButton = event.target.closest(".product-image-button");
    if (!imageButton) return;
    const product = products.find((item) => item.id === imageButton.dataset.productId);
    const dialog = document.querySelector(".product-dialog");
    dialog.querySelector("h2").textContent = product.name;
    dialog.querySelector(".product-dialog-photo").setAttribute("aria-label", `Ilustračný obrázok produktu ${product.name}`);
    dialog.querySelector(".product-dialog-price").textContent = formatPrice(product.price);
    dialog.showModal();
  });
});

document.querySelector(".product-dialog-close").addEventListener("click", () => {
  document.querySelector(".product-dialog").close();
});

document.querySelectorAll(".checkout-form, .contact-form, .account-form").forEach((form) => {
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const feedback = form.querySelector(".form-feedback") || document.querySelector(".account-feedback");
    feedback.textContent = form.classList.contains("checkout-form")
      ? "Toto je ukážková verzia. Objednávka nebola odoslaná."
      : form.classList.contains("contact-form")
        ? "Ďakujeme za správu. Kontaktný formulár v ukážkovej verzii správu neodosiela."
        : "Táto ukážková verzia neukladá používateľské údaje.";
    feedback.hidden = false;
  });
});

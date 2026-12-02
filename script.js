const menuToggle = document.querySelector(".menu-toggle");
const mainNav = document.querySelector(".main-nav");
const pages = [...document.querySelectorAll("[data-page]")];
const cart = new Map();
const cartNotification = document.querySelector("#cart-notification");
const clearCartButton = document.querySelector("[data-open-clear-cart]");
const clearCartDialog = document.querySelector(".clear-cart-dialog");
let cartNotificationTimeout;

const products = [
  { id: "chasen", category: "prislusenstvo", name: "Chasen – bambusová metlička", price: 12.9, image: "img/chasen.png", showCatalogImage: true },
  { id: "chashaku", category: "prislusenstvo", name: "Chashaku – bambusová lyžička", price: 4.9, image: "img/chashaku.png", showCatalogImage: true },
  {
    id: "chawan",
    category: "prislusenstvo",
    name: "Chawan – miska na matchu",
    price: 18.9,
    image: "img/zeleny chawan.png",
    showCatalogImage: true,
    colorImages: {
      "Modrá": "img/modry chawan.png",
      "Ružová": "img/ružovy chawan.png",
      "Žltá": "img/žlty chawan.png",
      "Hnedá": "img/hnedy chawan.png",
      "Zelená": "img/zeleny chawan.png",
    },
  },
  { id: "sito", category: "prislusenstvo", name: "Sito na matchu", price: 5.9, image: "img/sito.png", showCatalogImage: true },
  {
    id: "kyusu",
    category: "prislusenstvo",
    name: "Kyusu – čajová kanvička",
    price: 8.9,
    image: "img/zeleny kyusu.png",
    showCatalogImage: true,
    colorImages: {
      "Modrá": "img/modry kyusu.png",
      "Ružová": "img/ružovy kyusu.png",
      "Žltá": "img/žlty kyusu.png",
      "Hnedá": "img/hnedy kyusu.png",
      "Zelená": "img/zeleny kyusu.png",
    },
  },
  {
    id: "sada-pomocok",
    category: "prislusenstvo",
    name: "Sada – set príslušenstva",
    price: 39.9,
    image: "img/zelena sada.png",
    showCatalogImage: true,
    colorImages: {
      "Modrá": "img/modra sada.png",
      "Ružová": "img/ružova sada.png",
      "Žltá": "img/žlta sada.png",
      "Hnedá": "img/hneda sada.png",
      "Zelená": "img/zelena sada.png",
    },
  },
  { id: "ceremonial", category: "prasky", name: "Ceremonial Grade", price: 24.9, caption: "Jemná a najvyššej kvality", image: "img/ceremonial.png", showCatalogImage: true },
  { id: "premium", category: "prasky", name: "Premium Grade", price: 18.9, caption: "Vyvážená chuť", image: "img/premium.png", showCatalogImage: true },
  { id: "culinary", category: "prasky", name: "Culinary Grade", price: 12.9, caption: "Na varenie a pečenie", image: "img/culinary.png", showCatalogImage: true },
  { id: "latte-grade", category: "prasky", name: "Latte Grade", price: 15.9, caption: "Ideálna do matcha latté", image: "img/late.png", showCatalogImage: true },
  { id: "energy", category: "produkty-z-matci", name: "Matcha energy 100 g", price: 5.9, image: "img/menegry.png", showCatalogImage: true },
  { id: "snack-bar", category: "produkty-z-matci", name: "Matcha snack bar", price: 6.9, image: "img/snackbar.png", showCatalogImage: true },
  { id: "protein-bites", category: "produkty-z-matci", name: "Matcha protein bites", price: 8.9, image: "img/bites.png", showCatalogImage: true },
  { id: "protective", category: "produkty-z-matci", name: "Matcha proteínové tyčinky", price: 2.9, image: "img/ticinka.png", showCatalogImage: true },
  { id: "granola", category: "produkty-z-matci", name: "Matcha granola 250 g", price: 7.9, image: "img/granola.png", showCatalogImage: true },
  { id: "chocolate", category: "produkty-z-matci", name: "Horúca čokoláda s matchou", price: 4.9, image: "img/cokolada.png", showCatalogImage: true },
  { id: "cookies", category: "produkty-z-matci", name: "Sušienky s matchou", price: 6.9, image: "img/susienky.png", showCatalogImage: true },
  {
    id: "gift-prislusenstvo",
    category: "darceky",
    name: "Darčeková sada – Príslušenstvo",
    price: 44.9,
    image: "img/zelena darčekova sada.png",
    showCatalogImage: true,
    colorImages: {
      "Modrá": "img/modra darčekova sada.png",
      "Ružová": "img/ružova darčekova sada.png",
      "Žltá": "img/žlta darčekova sada.png",
      "Hnedá": "img/hneda darčekova sada.png",
      "Zelená": "img/zelena darčekova sada.png",
    },
  },
  { id: "gift-matcha", category: "darceky", name: "Darčeková sada – Matcha prášky", price: 59.9, image: "img/darčekova sada prašky.png", showCatalogImage: true, colors: true },
  { id: "gift-classic", category: "darceky", name: "Darčeková sada – Sladkosti", price: 29.9, image: "img/darčekova sada sladkosti.png", showCatalogImage: true },
];

const categories = [
  { id: "prislusenstvo", name: "Príslušenstvo" },
  { id: "prasky", name: "Matcha prášky" },
  { id: "produkty-z-matci", name: "Produkty z matche" },
  { id: "darceky", name: "Darčekové balenia" },
];

const categoryIcons = {
  prislusenstvo: `<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M7 18h18l-2 8H9l-2-8Z"/><path d="M7 18c1 2.4 4.3 4 9 4s8-1.6 9-4M12 4l9 10M10 5l-3 8m7-6-4 7m9-2 3-4"/></svg>`,
  prasky: `<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M8 10h16l-2 16H10L8 10Z"/><path d="M10 10c0-4 2.5-7 6-7s6 3 6 7M11 14h10M13 17l2 2 4-4"/></svg>`,
  "produkty-z-matci": `<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M16 27C9 24 5 18 6 10c7 1 10 5 10 11 1-6 5-10 10-11 1 8-3 14-10 17Z"/><path d="M16 21c-3-4-6-6-10-7M16 21c3-4 6-6 10-7"/></svg>`,
  darceky: `<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M5 13h22v15H5V13Zm-2-6h26v6H3V7Z"/><path d="M16 7v21M16 7C13 7 10 5 10 3c3-2 6 1 6 4Zm0 0c3 0 6-2 6-4-3-2-6 1-6 4Z"/></svg>`,
};

const formatPrice = (price) =>
  `${price.toLocaleString("sk-SK", { minimumFractionDigits: 2, maximumFractionDigits: 2 })} €`;

const photoMarkup = (label, image = "", className = "") => `
  <span class="mock-photo${className ? ` ${className}` : ""}" role="img" aria-label="${label}">
    ${image
      ? `<img class="mock-photo-real" src="${image}" alt="${label}" />`
      : `<span class="photo-sun"></span><span class="photo-mountains"></span>`}
  </span>`;

function renderCatalog(target, includePrices, includeCategoryIds) {
  target.innerHTML = categories
    .map((category) => {
      const groupProducts = products.filter((product) => product.category === category.id);
      return `
        <section class="product-group" ${includeCategoryIds ? `id="${category.id}"` : ""} aria-labelledby="${target.id}-${category.id}">
          <h2 id="${target.id}-${category.id}"><span class="category-heading-icon">${categoryIcons[category.id]}</span><span>${category.name}</span></h2>
          <div class="product-grid">
            ${groupProducts
              .map(
                (product) => `
                  <article class="product-card">
                    ${product.showCatalogImage && product.image
                      ? photoMarkup(`Ilustračný obrázok produktu ${product.name}`, product.image, "product-photo product-photo-featured")
                      : `<span class="mock-photo product-photo" aria-hidden="true"></span>`}
                    <span class="product-name">${product.name}</span>
                    ${product.caption ? `<span class="product-caption">${product.caption}</span>` : ""}
                    ${includePrices
                      ? `<div class="product-meta"><span class="product-price">${formatPrice(product.price)}</span><button class="add-to-cart" type="button" data-add-to-cart="${product.id}" aria-label="Pridať ${product.name} do košíka"><span aria-hidden="true">+</span><span class="add-to-cart-label">do košíka</span></button></div>`
                      : ""}
                    ${(category.id === "prislusenstvo" && !["chasen", "chashaku", "sito"].includes(product.id)) || product.colors || product.colorImages
                      ? `<div class="color-options${["kyusu", "chawan", "sada-pomocok", "gift-prislusenstvo"].includes(product.id) ? ` ${product.id}-color-options` : ""}" role="radiogroup" aria-label="Dostupné farebné varianty">
                          ${product.colorImages
                            ? Object.entries(product.colorImages)
                                .map(([colorName, image]) => `<button type="button" role="radio" aria-checked="false" aria-label="${colorName}" data-color-name="${colorName}" data-image="${image}"></button>`)
                                .join("")
                            : `<button type="button" role="radio" aria-checked="false" aria-label="Ružová" data-color-name="Ružová"></button>
                          <button type="button" role="radio" aria-checked="false" aria-label="Žltá" data-color-name="Žltá"></button>
                          <button type="button" role="radio" aria-checked="false" aria-label="Zelená" data-color-name="Zelená"></button>
                          <button type="button" role="radio" aria-checked="false" aria-label="Modrá" data-color-name="Modrá"></button>
                          <button type="button" role="radio" aria-checked="false" aria-label="Oranžovo-hnedá" data-color-name="Oranžovo-hnedá"></button>`}
                        </div>`
                      : ""}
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
  const total = [...cart.entries()].reduce((sum, [key, quantity]) => {
    const [id] = key.split("::");
    const product = products.find((item) => item.id === id);
    return sum + product.price * quantity;
  }, 0);

  document.querySelector(".cart-count").textContent = count;
  document.querySelector("#cart-total").textContent = formatPrice(total);
  cartEmpty.hidden = count > 0;
  clearCartButton.hidden = count === 0;
  cartItems.innerHTML = [...cart.entries()]
    .map(([key, quantity]) => {
      const [id, colorName] = key.split("::");
      const product = products.find((item) => item.id === id);
      return `
        <article class="cart-row">
          ${photoMarkup(`Ilustračný obrázok produktu ${product.name}`, product.colorImages?.[colorName] || product.image)}
          <div>
            <h3>${product.name}</h3>
            ${colorName ? `<p class="cart-color"><span class="cart-color-dot" data-cart-color="${colorName}"></span>Farba: ${colorName}</p>` : ""}
            <p>${formatPrice(product.price)} / ks</p>
          </div>
          <div class="quantity-controls" aria-label="Množstvo ${product.name}">
            <button type="button" data-cart-action="decrease" data-cart-key="${key}" aria-label="Znížiť množstvo">−</button>
            <span>${quantity}</span>
            <button type="button" data-cart-action="increase" data-cart-key="${key}" aria-label="Zvýšiť množstvo">+</button>
          </div>
          <button type="button" class="remove-item" data-cart-action="remove" data-cart-key="${key}">Odstrániť</button>
        </article>`;
    })
    .join("");
}

function displayCartNotification(message, type) {
  cartNotification.classList.toggle("is-warning", type === "warning");
  cartNotification.textContent = message;
  cartNotification.hidden = false;
  clearTimeout(cartNotificationTimeout);
  cartNotificationTimeout = setTimeout(() => {
    cartNotification.hidden = true;
    cartNotification.classList.remove("is-warning");
  }, 3000);
}

function showCartNotification(product, colorName) {
  const count = [...cart.values()].reduce((total, quantity) => total + quantity, 0);
  const selectedColor = colorName ? ` – ${colorName}` : "";
  const itemLabel = count === 1 ? "produkt" : count >= 2 && count <= 4 ? "produkty" : "produktov";
  displayCartNotification(
    `Produkt bol úspešne pridaný do košíka: ${product.name}${selectedColor}. V košíku je ${count} ${itemLabel}.`,
    "success",
  );
}

function addToCart(productId, colorName = "") {
  const key = colorName ? `${productId}::${colorName}` : productId;
  cart.set(key, (cart.get(key) || 0) + 1);
  renderCart();
  showCartNotification(products.find((product) => product.id === productId), colorName);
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

  const colorOption = event.target.closest(".color-options button");
  if (colorOption) {
    const options = colorOption.closest(".color-options");
    options.classList.remove("needs-color");
    if (cartNotification.classList.contains("is-warning")) {
      cartNotification.hidden = true;
      cartNotification.classList.remove("is-warning");
      clearTimeout(cartNotificationTimeout);
    }

    options.querySelectorAll("button").forEach((option) => {
      const isSelected = option === colorOption;
      option.setAttribute("aria-checked", String(isSelected));
      option.classList.toggle("is-selected", isSelected);
    });

    if (colorOption.dataset.image) {
      const productName = colorOption.closest(".product-card").querySelector(".product-name").textContent;
      const productImage = colorOption.closest(".product-card").querySelector(".product-photo-featured img");
      productImage.src = colorOption.dataset.image;
      productImage.alt = `Ilustračný obrázok produktu ${productName} – ${colorOption.dataset.colorName}`;
    }
  }

  const addButton = event.target.closest("[data-add-to-cart]");
  if (addButton) {
    const productCard = addButton.closest(".product-card");
    const selectedColor = productCard?.querySelector('.color-options button[aria-checked="true"]');
    const colorOptions = productCard?.querySelector(".color-options");
    if (colorOptions && !selectedColor) {
      colorOptions.classList.add("needs-color");
      colorOptions.querySelector("button")?.focus();
      displayCartNotification("Najskôr si, prosím, vyberte farbu produktu.", "warning");
      return;
    }

    addToCart(addButton.dataset.addToCart, selectedColor?.dataset.colorName || "");
  }

  const cartButton = event.target.closest("[data-cart-action]");
  if (cartButton) {
    const { cartKey, cartAction } = cartButton.dataset;
    const quantity = cart.get(cartKey) || 0;
    if (cartAction === "increase") cart.set(cartKey, quantity + 1);
    if (cartAction === "decrease" && quantity > 1) cart.set(cartKey, quantity - 1);
    if (cartAction === "decrease" && quantity <= 1) cart.delete(cartKey);
    if (cartAction === "remove") cart.delete(cartKey);
    renderCart();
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
  }
});

clearCartButton.addEventListener("click", () => {
  if (cart.size > 0) clearCartDialog.showModal();
});
document.querySelector("[data-cancel-clear-cart]").addEventListener("click", () => {
  clearCartDialog.close();
});
document.querySelector("[data-confirm-clear-cart]").addEventListener("click", () => {
  cart.clear();
  renderCart();
  clearCartDialog.close();
});

document.addEventListener("keydown", (event) => {
  if (event.key !== "Enter" || event.isComposing) return;

  const currentField = event.target;
  if (!(currentField instanceof HTMLInputElement) || ["button", "checkbox", "file", "hidden", "image", "radio", "reset", "submit"].includes(currentField.type)) {
    return;
  }

  const form = currentField.form;
  if (!form) return;

  const fields = [...form.querySelectorAll(
    'input:not([type="button"]):not([type="checkbox"]):not([type="file"]):not([type="hidden"]):not([type="image"]):not([type="radio"]):not([type="reset"]):not([type="submit"]), textarea, select',
  )].filter((field) => !field.disabled && !field.readOnly && field.getClientRects().length > 0);
  const currentIndex = fields.indexOf(currentField);
  if (currentIndex === -1 || currentIndex === fields.length - 1) return;

  event.preventDefault();
  if (currentField.reportValidity()) fields[currentIndex + 1].focus();
});

const accountDialog = document.querySelector(".account-dialog");
const successDialog = document.querySelector(".success-dialog");
const profileIcon = document.querySelector("[data-open-account]");
const accountTabs = document.querySelector(".account-tabs");
const accountSession = document.querySelector("[data-account-session]");
const accountSessionName = document.querySelector("[data-account-name]");
const accountSessionEmail = document.querySelector("[data-account-email]");
let demoAccountSession = null;
let pendingCheckoutReset = false;

function updateAccountView() {
  const isSignedIn = demoAccountSession !== null;
  profileIcon.classList.toggle("is-signed-in", isSignedIn);
  profileIcon.setAttribute(
    "aria-label",
    isSignedIn
      ? `Používateľský účet: ${demoAccountSession.name} (ukážkovo prihlásený)`
      : "Prihlásenie alebo registrácia",
  );
  profileIcon.title = isSignedIn ? demoAccountSession.name : "";
  accountTabs.hidden = isSignedIn;
  accountSession.hidden = !isSignedIn;
  if (!isSignedIn) {
    document.querySelectorAll("[data-account-tab]").forEach((tab) => {
      tab.setAttribute("aria-selected", String(tab.dataset.accountTab === "login"));
    });
  }
  document.querySelectorAll("[data-account-form]").forEach((form) => {
    form.hidden = isSignedIn || form.dataset.accountForm !== "login";
  });

  if (isSignedIn) {
    accountSessionName.textContent = demoAccountSession.name;
    accountSessionEmail.textContent = demoAccountSession.email;
  }
}

updateAccountView();
profileIcon.addEventListener("click", () => accountDialog.showModal());
document.querySelector("[data-close-account]").addEventListener("click", () => accountDialog.close());
document.querySelector("[data-account-logout]").addEventListener("click", () => {
  demoAccountSession = null;
  updateAccountView();
});
accountDialog.addEventListener("click", (event) => {
  if (event.target === accountDialog) accountDialog.close();
});
successDialog.addEventListener("close", () => {
  if (!pendingCheckoutReset) return;

  cart.clear();
  document.querySelector(".checkout-form").reset();
  renderCart();
  pendingCheckoutReset = false;
});

document.querySelectorAll("[data-close-success]").forEach((button) => {
  button.addEventListener("click", () => successDialog.close());
});
successDialog.addEventListener("click", (event) => {
  if (event.target === successDialog) successDialog.close();
});
document.querySelector("[data-success-action]").addEventListener("click", (event) => {
  const destination = event.currentTarget.dataset.destination;
  successDialog.close();
  if (destination) window.location.hash = destination;
});

document.querySelectorAll(".checkout-form, .contact-form, .account-form").forEach((form) => {
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const isAccountForm = form.classList.contains("account-form");
    const isCheckoutForm = form.classList.contains("checkout-form");
    const isContactForm = form.classList.contains("contact-form");
    if (isAccountForm || isCheckoutForm || isContactForm) {
      if (isCheckoutForm) {
        pendingCheckoutReset = true;
      }

      const isRegistration = form.dataset.accountForm === "register";
      if (isAccountForm) {
        const email = form.querySelector('[name="email"]').value.trim();
        const registeredName = form.querySelector('[name="name"]')?.value.trim();
        demoAccountSession = {
          name: registeredName || email.split("@")[0] || "Zákazník",
          email,
        };
        form.reset();
        updateAccountView();
      }

      document.querySelector("#success-title").textContent = isCheckoutForm
        ? "Ďakujeme za objednávku!"
        : isContactForm
          ? "Ďakujeme za vašu otázku!"
          : isRegistration
            ? "Vitaj v Matchiarni!"
            : "Vitaj späť!";
      document.querySelector("#success-message").textContent = isCheckoutForm
        ? "Ďakujeme za tvoju objednávku. Tešíme sa na tvoj ďalší nákup! Toto je ukážková verzia, objednávka sa preto v skutočnosti neodoslala."
        : isContactForm
          ? "Budeme sa jej venovať čo najskôr. Toto je ukážková verzia, preto sa správa v skutočnosti neodoslala."
          : isRegistration
            ? "Registrácia prebehla úspešne. Toto je ukážková verzia, preto sa tvoje údaje neukladajú."
            : "Prihlásenie prebehlo úspešne. Toto je ukážková verzia, preto sa tvoje údaje neoverujú ani neukladajú.";
      const successAction = document.querySelector("[data-success-action]");
      successAction.textContent = isCheckoutForm
        ? "Späť k produktom"
        : isContactForm
          ? "Návrat na domovskú stránku"
          : "Pokračovať";
      successAction.dataset.destination = isCheckoutForm ? "#produkty" : isContactForm ? "#domov" : "";
      if (isAccountForm) accountDialog.close();
      successDialog.showModal();
    }
  });
});

// Shared shopping cart. Cart contents are saved in the browser using localStorage.
document.addEventListener("DOMContentLoaded", () => {
  const STORAGE_KEY = "smartbuild-cart";
  let cart = {};
  try { cart = JSON.parse(localStorage.getItem(STORAGE_KEY)) || {}; }
  catch { cart = {}; }

  const drawer = document.querySelector(".cart");
  const overlay = document.querySelector(".overlay");
  const itemList = document.querySelector("[data-cart-items]");
  const totalEl = document.querySelector("[data-cart-total]");
  const countEls = document.querySelectorAll("[data-cart-count]");
  const toastEl = document.querySelector(".toast");

  function save() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
    render();
  }

  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.classList.add("show");
    window.clearTimeout(showToast.timer);
    showToast.timer = window.setTimeout(() => toastEl.classList.remove("show"), 2200);
  }

  function openCart() {
    document.body.classList.add("cart-open");
    drawer?.setAttribute("aria-hidden", "false");
  }
  function closeCart() {
    document.body.classList.remove("cart-open");
    drawer?.setAttribute("aria-hidden", "true");
  }

  function render() {
    const entries = Object.entries(cart)
      .map(([id, quantity]) => ({product: PRODUCTS.find(p => p.id === Number(id)), quantity}))
      .filter(entry => entry.product && entry.quantity > 0);

    const count = entries.reduce((sum, entry) => sum + entry.quantity, 0);
    countEls.forEach(el => el.textContent = count);

    if (!itemList || !totalEl) return;
    if (!entries.length) {
      itemList.innerHTML = `<li class="cart-empty"><span>▱</span><strong>Your cart is empty</strong><p>Add building materials to get started.</p><button class="btn btn-small" data-cart-close>Browse products</button></li>`;
      totalEl.textContent = formatPrice(0);
      return;
    }

    itemList.innerHTML = entries.map(({product, quantity}) => `
      <li class="cart-item">
        <div class="cart-thumb">${productMedia(product)}</div>
        <div class="cart-info"><strong>${product.name}</strong><span>${formatPrice(product.price)}</span>
          <div class="qty"><button type="button" data-qty="${product.id}" data-delta="-1" aria-label="Decrease ${product.name}">−</button><span>${quantity}</span><button type="button" data-qty="${product.id}" data-delta="1" aria-label="Increase ${product.name}">+</button></div>
        </div>
        <button class="remove-item" type="button" data-remove="${product.id}" aria-label="Remove ${product.name}">✕</button>
      </li>`).join("");

    const total = entries.reduce((sum, entry) => sum + entry.product.price * entry.quantity, 0);
    totalEl.textContent = formatPrice(total);
  }

  document.addEventListener("click", event => {
    const addButton = event.target.closest("[data-add]");
    if (addButton) {
      const id = Number(addButton.dataset.add);
      cart[id] = (cart[id] || 0) + 1;
      save();
      showToast("Added to your cart");
      return;
    }

    if (event.target.closest("[data-cart-open]")) { openCart(); return; }
    if (event.target.closest("[data-cart-close]")) { closeCart(); return; }

    const quantityButton = event.target.closest("[data-qty]");
    if (quantityButton) {
      const id = quantityButton.dataset.qty;
      cart[id] = (cart[id] || 0) + Number(quantityButton.dataset.delta);
      if (cart[id] <= 0) delete cart[id];
      save();
      return;
    }

    const removeButton = event.target.closest("[data-remove]");
    if (removeButton) {
      delete cart[removeButton.dataset.remove];
      save();
      showToast("Item removed");
      return;
    }

    if (event.target.closest("[data-checkout]")) {
      if (!Object.keys(cart).length) { showToast("Your cart is empty"); return; }
      showToast("Demo checkout only — connect a payment provider to accept orders.");
    }
  });

  document.addEventListener("keydown", event => {
    if (event.key === "Escape") closeCart();
  });

  const navToggle = document.querySelector(".nav-toggle");
  const navLinks = document.querySelector(".nav-links");
  navToggle?.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
  });

  render();
});

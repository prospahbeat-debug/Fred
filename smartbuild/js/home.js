document.addEventListener("DOMContentLoaded", () => {
  const featured = document.getElementById("featured-grid");
  const categories = document.getElementById("category-grid");

  if (featured) {
    featured.innerHTML = PRODUCTS.filter(product => product.featured).slice(0, 4).map(productCard).join("");
  }

  if (categories) {
    categories.innerHTML = CATEGORIES.map((category, index) => {
      const sample = PRODUCTS.find(product => product.category === category);
      const count = PRODUCTS.filter(product => product.category === category).length;
      return `<a class="category" href="shop.html?category=${encodeURIComponent(category)}" style="--h:${sample.hue}">
        <span class="category-number">0${index + 1}</span><span class="category-name">${category}</span><span class="category-count">${count} products →</span>
      </a>`;
    }).join("");
  }

  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();
});

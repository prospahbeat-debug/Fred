document.addEventListener("DOMContentLoaded", () => {
  const grid = document.getElementById("product-grid");
  const search = document.getElementById("search");
  const sort = document.getElementById("sort");
  const filters = document.getElementById("filters");
  const resultCount = document.getElementById("result-count");
  if (!grid || !search || !sort || !filters) return;

  const params = new URLSearchParams(window.location.search);
  let activeCategory = CATEGORIES.includes(params.get("category")) ? params.get("category") : "All";

  filters.innerHTML = ["All", ...CATEGORIES].map(category =>
    `<button class="chip" type="button" data-category="${category}">${category}</button>`
  ).join("");

  function render() {
    const term = search.value.trim().toLowerCase();
    let list = PRODUCTS.filter(product =>
      (activeCategory === "All" || product.category === activeCategory) &&
      (product.name.toLowerCase().includes(term) ||
       product.description.toLowerCase().includes(term) ||
       product.category.toLowerCase().includes(term))
    );

    const sorters = {
      featured: (a,b) => Number(b.featured) - Number(a.featured) || a.id - b.id,
      "price-asc": (a,b) => a.price - b.price,
      "price-desc": (a,b) => b.price - a.price,
      name: (a,b) => a.name.localeCompare(b.name)
    };
    list.sort(sorters[sort.value] || sorters.featured);

    filters.querySelectorAll(".chip").forEach(chip =>
      chip.classList.toggle("active", chip.dataset.category === activeCategory)
    );
    resultCount.textContent = `${list.length} ${list.length === 1 ? "product" : "products"} found`;
    grid.innerHTML = list.length
      ? list.map(productCard).join("")
      : `<div class="empty-state"><span>⌕</span><h3>No materials found</h3><p>Try another search term or choose a different category.</p></div>`;
  }

  filters.addEventListener("click", event => {
    const button = event.target.closest("[data-category]");
    if (!button) return;
    activeCategory = button.dataset.category;
    render();
  });
  search.addEventListener("input", render);
  sort.addEventListener("change", render);
  render();

  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();
});

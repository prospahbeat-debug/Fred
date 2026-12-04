// SmartBuild product catalogue. Prices are sample estimates in Ghana cedis (GH₵).
// Update these values with your shop's verified prices before publishing.
const PRODUCTS = [
  {id:1, name:"Portland Cement (50kg)", category:"Cement & Aggregates", price:105, hue:28, featured:true, image: "images/block.jpg", description:"General-purpose cement for common building and concrete work."},
  {id:2, name:"Ready Mix Sand (per load)", category:"Cement & Aggregates", price:950, hue:35, featured:false, description:"Sand for mortar, plastering and construction applications."},
  {id:3, name:"Quarry Stones (per load)", category:"Cement & Aggregates", price:1250, hue:18, featured:true, description:"Crushed stone aggregate for concrete and foundations."},
  {id:4, name:"Iron Rod 12mm", category:"Steel & Roofing", price:115, hue:205, featured:true, description:"Reinforcement bar for suitable reinforced concrete work."},
  {id:5, name:"Iron Rod 16mm", category:"Steel & Roofing", price:195, hue:215, featured:false, description:"Steel reinforcement bar for construction projects."},
  {id:6, name:"Aluzinc Roofing Sheet", category:"Steel & Roofing", price:185, hue:190, featured:true, description:"Roofing sheet option for residential and commercial buildings."},
  {id:7, name:"Roofing Nails (1kg)", category:"Steel & Roofing", price:38, hue:30, featured:false, description:"Nails for fixing roofing materials."},
  {id:8, name:"PVC Pipe ½ inch", category:"Plumbing", price:32, hue:175, featured:true, description:"PVC pipe for compatible plumbing installations."},
  {id:9, name:"PVC Elbow Connector", category:"Plumbing", price:8, hue:165, featured:false, description:"Pipe fitting for changing direction in PVC pipe runs."},
  {id:10, name:"Water Tap", category:"Plumbing", price:65, hue:200, featured:false, description:"Everyday tap fitting for suitable water outlets."},
  {id:11, name:"Electrical Cable (1.5mm)", category:"Electrical", price:420, hue:48, featured:true, description:"Electrical cable sold as a coil; confirm specification before use."},
  {id:12, name:"Wall Switch", category:"Electrical", price:28, hue:55, featured:false, description:"Wall switch fitting for electrical installations."},
  {id:13, name:"Interior Emulsion Paint (4L)", category:"Paint & Finishing", price:145, hue:335, featured:true, description:"Interior wall paint for home finishing projects."},
  {id:14, name:"Wall Putty (20kg)", category:"Paint & Finishing", price:115, hue:265, featured:false, description:"Surface preparation material for suitable wall finishes."},
  {id:15, name:"Ceramic Floor Tiles (per box)", category:"Tiles & Flooring", price:180, hue:12, featured:false, description:"Ceramic floor tiles; coverage depends on tile size and box."},
  {id:16, name:"Tile Adhesive (20kg)", category:"Tiles & Flooring", price:95, hue:85, featured:false, description:"Adhesive for compatible tile installation systems."}
];

const CATEGORIES = [...new Set(PRODUCTS.map(product => product.category))];

function formatPrice(amount) {
  return new Intl.NumberFormat("en-GH", {style:"currency", currency:"GHS", minimumFractionDigits:2}).format(amount);
}

function productMedia(product) {
  if (product.image) return `<img src="${product.image}" alt="${product.name}" loading="lazy">`;
  const symbols = {"Cement & Aggregates":"▧","Steel & Roofing":"▤","Plumbing":"◉","Electrical":"ϟ","Paint & Finishing":"◒","Tiles & Flooring":"▦"};
  return `<div class="placeholder" style="--h:${product.hue}" aria-hidden="true"><span>${symbols[product.category] || "▧"}</span></div>`;
}

function productCard(product) {
  return `<article class="card">
    <div class="card-media">${productMedia(product)}<span class="product-tag">${product.featured ? "POPULAR" : product.category}</span></div>
    <div class="card-body"><p class="card-cat">${product.category}</p><h3 class="card-title">${product.name}</h3><p class="card-desc">${product.description}</p>
      <div class="card-foot"><span class="price">${formatPrice(product.price)}</span><button class="btn btn-small" data-add="${product.id}">Add to cart</button></div>
    </div>
  </article>`;
}

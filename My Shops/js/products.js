

const PRODUCTS = [

  {
    id: 1,
    name: "18V Brushless Cordless Drill",
    category: "Power Tools",
    price: 129,
    hue: 24,
    featured: true,
    image: "images/drills.jpg", 
    description: "2-speed gearbox, 13mm metal chuck, includes two 4.0Ah batteries."
  },
  {
    id: 2,
    name: "7-1/4\" Circular Saw",
    category: "Power Tools",
    price: 145,
    hue: 210,
    featured: false,
    image: "images/saw.jpg", 
    description: "15-amp motor with electric brake and 24-tooth carbide framing blade."
  },
  {
    id: 3,
    name: "4-1/2\" Angle Grinder",
    category: "Power Tools",
    price: 79,
    hue: 15,
    featured: false,
    image: "images/grinder.jpg",  
    description: "Paddle switch design with tool-free guard adjustment for metal & masonry."
  },
  {
    id: 4,
    name: "SDS-Plus Rotary Hammer",
    category: "Power Tools",
    price: 189,
    hue: 200,
    featured: true,
    image: "images/rotary.jpg", 
    description: "3-mode operation (drill, hammer drill, chisel) for heavy concrete work."
  },

 
  {
    id: 5,
    name: "20oz Forged Claw Hammer",
    category: "Hand Tools",
    price: 34,
    hue: 28,
    featured: true,
    image: "images/hammer.jpg", 
    description: "One-piece solid steel construction with shock-reduction grip."
  },
  {
    id: 6,
    name: "10-Piece Cr-V Wrench Set",
    category: "Hand Tools",
    price: 48,
    hue: 215,
    featured: false,
    image: "images/wrench.jpg", 
    description: "Metric combination wrenches (8mm–19mm) in a heavy-duty roll pouch."
  },
  {
    id: 7,
    name: "15\" Induction Hand Saw",
    category: "Hand Tools",
    price: 26,
    hue: 35,
    featured: false,
    image: "images/handsaw.jpg", 
    description: "Triple-ground teeth for fast, clean cuts through framing lumber."
  },
  {
    id: 8,
    name: "Heavy-Duty Locking Pliers",
    category: "Hand Tools",
    price: 22,
    hue: 195,
    featured: false,
    image: "images/plier.jpg", 
    description: "Curved jaw with built-in wire cutter and guarded release trigger."
  },


  {
    id: 9,
    name: "25ft Magnetic Tape Measure",
    category: "Measuring",
    price: 24,
    hue: 42,
    featured: true,
    image: "images/tape.jpg", 
    description: "Double-sided nylon-coated blade with 14ft standout and magnetic hook."
  },
  {
    id: 10,
    name: "48\" Box Beam Spirit Level",
    category: "Measuring",
    price: 68,
    hue: 45,
    featured: false,
    image: "images/level.jpg", 
    description: "Reinforced aluminum frame with shock-absorbing end caps and high-vis vials."
  },
  {
    id: 11,
    name: "Cross-Line Green Laser Level",
    category: "Measuring",
    price: 115,
    hue: 140,
    featured: false,
    image: "images/laser.jpg", 
    description: "Self-leveling horizontal & vertical lines up to 100ft with magnetic bracket."
  },

  // --- SAFETY & GEAR ---
  {
    id: 12,
    name: "Vented ABS Construction Hard Hat",
    category: "Safety Gear",
    price: 32,
    hue: 38,
    featured: false,
    image: "images/hat.jpg", 
    description: "6-point ratchet suspension with ANSI Type I Class C impact protection."
  },
  {
    id: 13,
    name: "Cut-Resistant Work Gloves",
    category: "Safety Gear",
    price: 19,
    hue: 220,
    featured: false,
    image: "images/glove.jpg", 
    description: "ANSI A4 nitrile-dipped palms with touchscreen-compatible fingertips."
  },
  {
    id: 14,
    name: "1680D Ballistic Tool Bag",
    category: "Safety Gear",
    price: 59,
    hue: 25,
    featured: false,
    image: "images/bag.jpg", 
    description: "Waterproof molded bottom with 24 reinforced pockets and padded strap."
  }
];

const CATEGORIES = [...new Set(PRODUCTS.map(p => p.category))];

function formatPrice(n) {
  return "$" + n.toFixed(2);
}

// Renders either the real <img> (if `p.image` is set) or a colored placeholder fallback
function productMedia(p) {
  if (p.image) {
    return `<img src="${p.image}" alt="${p.name}" loading="lazy" onerror="this.outerHTML='<div class=\\'placeholder\\' style=\\'--h:${p.hue}\\'>${p.name.charAt(0)}</div>'">`;
  }
  return `<div class="placeholder" style="--h:${p.hue}" aria-hidden="true">${p.name.charAt(0)}</div>`;
}

function productCard(p) {
  return `
    <article class="card">
      <div class="card-media">${productMedia(p)}</div>
      <div class="card-body">
        <p class="card-cat">${p.category}</p>
        <h3 class="card-title">${p.name}</h3>
        <p class="card-desc">${p.description}</p>
        <div class="card-foot">
          <span class="price">${formatPrice(p.price)}</span>
          <button class="btn btn-small" data-add="${p.id}">Add to cart</button>
        </div>
      </div>
    </article>`;
}
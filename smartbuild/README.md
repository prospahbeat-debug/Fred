# SmartBuild | Modern Digital Building Store

## Project files
- `index.html` — home page
- `shop.html` — catalogue, search, category filters and sorting
- `css/styles.css` — shared responsive styling
- `js/products.js` — sample building-material product catalogue and shared helpers
- `js/cart.js` — shared shopping cart, localStorage persistence and cart drawer
- `js/home.js` — home page featured products and category tiles
- `js/shop.js` — shop page filtering, searching and sorting

## Run the project
1. Open the `smartbuild` folder in Visual Studio Code.
2. Open `index.html` with the Live Server extension, or open it in a browser.
3. Visit Shop Materials, add products to the cart, and refresh to test cart persistence.

## Important notes
- Product prices are sample estimates in Ghana cedis (GH₵). Confirm and replace them with your real supplier/shop prices.
- Product images are placeholders made with CSS. You can add an `images` folder and an `image: "images/your-photo.jpg"` property to a product in `js/products.js`.
- Checkout is a demonstration only. It does not process payments or submit real orders. Connect a trusted payment/order backend before using this as a live store.
- The Google Fonts import requires internet access; system fallback fonts are included.

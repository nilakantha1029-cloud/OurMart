# 🛒 OurMart — Modern Online Store Homepage

A fully functional, visually polished **online store homepage** built with pure HTML, CSS, and vanilla JavaScript. No frameworks, no build tools — just open the file and it works.

---

## 📸 Preview

The homepage features a **dark-themed, modern UI** with:
- Animated hero section with floating product cards
- Live product grid with real product images (via DummyJSON CDN)
- Interactive shopping cart sidebar
- Product detail modal popups
- Full contact form and newsletter signup

---

## 📁 Project Structure

```
Online Store Homepage with Product Categories/
├── index.html      # Main HTML file — all page sections and layout
├── style.css       # All styling, animations, responsive design
└── script.js       # All interactivity — cart, filters, modal, forms
```

No dependencies. No package manager. No build step required.

---

## 🚀 Getting Started

### Run Locally

1. Download or unzip the project folder
2. Open `index.html` in any modern web browser

```bash
# Or via a local server (optional but recommended)
npx serve .
# or
python3 -m http.server 8000
```

That's it — the store loads instantly with all 30 products.

---

## ✨ Features

### 🏪 Product Catalog
- **30 real products** across 4 categories: Beauty, Fragrances, Furniture, and Groceries
- Product images fetched from the [DummyJSON CDN](https://cdn.dummyjson.com) (no API calls — images are hotlinked directly)
- Each product includes: name, brand, price, discount %, rating, review count, stock status, return policy, and warranty

### 🔍 Filtering & Sorting
| Filter | Options |
|--------|---------|
| Category tabs | All, Beauty, Fragrances, Furniture, Groceries |
| Search | By name, brand, or category (real-time) |
| Sort | Default, Price Low→High, Price High→Low, Rating, Biggest Discount |
| Rating filter | All, 3★+, 4★+, 4.5★+ |
| Max price | Slider from $0.50 to $2,500 |
| Stock | All / In Stock only |

All filters work together simultaneously and update the product count in real time.

### 🛒 Shopping Cart
- Slide-in cart sidebar (toggle via navbar button)
- Add products from the card, hover overlay, or product modal
- Increase / decrease quantity or remove items
- Live total price calculation (uses discounted price)
- "Proceed to Checkout" simulates order placement and clears the cart
- Cart item count badge on the navbar button

### 🖼️ Product Detail Modal
Click any product card to open a full-detail popup showing:
- Full-size product image
- Category & brand
- Star rating + review count
- Full description
- Discount badge, stock status, return policy, warranty
- Add to Cart button

### 💌 Newsletter Signup
- Email input with basic validation (`@` check)
- Success toast notification on valid submission

### 📬 Contact Form
- Fields: First Name, Last Name, Email, Phone, Subject (dropdown), Message
- Required field validation with visual red highlight on missing fields
- On success: form hides and a success message appears

### 📢 Marquee Strip
A scrolling ticker below the hero showing trust signals:
- Free Delivery over $49
- Secure Payments
- 30-Day Returns
- 50,000+ Customers
- Weekly Member Deals
- Same-Day Dispatch

---

## 🗂️ Page Sections

| Section | ID | Description |
|---------|----|-------------|
| Navigation | `#navbar` | Sticky top nav with logo, links, cart button, mobile hamburger |
| Hero | `#home` | Full-screen intro with floating product cards and stats |
| Marquee | — | Scrolling trust badge strip |
| Shop | `#shop` | Filter bar + category tabs + product grid |
| Features | `#features` | 6 feature cards (Delivery, Payments, Returns, etc.) |
| Newsletter | — | Email signup section |
| About | `#about` | Brand story, values grid, team cards |
| Contact | `#contact` | Contact info + submission form |
| Footer | — | Site links, social icons, copyright |

---

## 🎨 Design System

### Fonts (Google Fonts)
- **Clash Display** — Headings and logo
- **Syne** — Subheadings and UI labels
- **DM Sans** — Body copy and descriptions

### Color Palette (CSS Variables)
| Variable | Value | Usage |
|----------|-------|-------|
| `--bg` | `#0a0a0f` | Page background (near black) |
| `--surface` | `#111118` | Cards and panels |
| `--border` | `rgba(255,255,255,0.08)` | Subtle borders |
| `--accent` | `#6366f1` | Primary CTA (indigo) |
| `--accent2` | `#f43f5e` | Secondary accent (rose) |
| `--text` | `#f0f0f8` | Primary text |
| `--muted` | `#8b8b9e` | Secondary/muted text |

### Key CSS Techniques
- CSS custom properties for consistent theming
- `backdrop-filter: blur()` for glassmorphism effects on cards and navbar
- `@keyframes` for floating hero cards, marquee scroll, modal entrance, and notification toast
- CSS Grid for product grid, features grid, about section, team grid, and contact layout
- Flexbox for navbar, filter bar, card footer, and cart items
- Fully responsive with media queries for tablet and mobile

---

## ⚙️ JavaScript Architecture

All logic is in `script.js` as plain vanilla JS. Key components:

### Data
```js
const products = [ /* 30 product objects */ ];
```
Each product object shape:
```js
{
  id, name, category, brand, price, discountPercentage,
  rating, reviews, stock, availabilityStatus,
  image, thumbnail, desc, returnPolicy, warranty
}
```

### State Variables
```js
let currentCategory = "all";  // active category tab
let cartItems = [];            // array of cart items (with qty)
let currentModalProduct = null; // product open in modal
```

### Key Functions
| Function | Purpose |
|----------|---------|
| `selectCat(cat)` | Switches active category tab and re-applies filters |
| `applyFilters()` | Reads all filter inputs, filters `products[]`, sorts, and re-renders |
| `renderProducts(list)` | Generates and injects product card HTML into the grid |
| `getStars(rating)` | Converts a numeric rating to a ★/☆ string |
| `addToCart(id)` | Adds a product or increments its quantity in `cartItems` |
| `removeFromCart(id)` | Removes an item from `cartItems` |
| `changeQty(id, delta)` | Adjusts cart item quantity, removes if reaches 0 |
| `updateCartUI()` | Re-renders the cart sidebar and updates badge count |
| `toggleCart()` | Opens/closes the cart sidebar and overlay |
| `checkout()` | Simulates order, shows toast, clears cart |
| `openModal(id)` | Populates and shows the product detail modal |
| `closeModal()` | Hides the modal and restores scroll |
| `addToCartFromModal()` | Adds modal product to cart and closes modal |
| `submitContact()` | Validates and "submits" the contact form |
| `subscribeNewsletter()` | Validates email and shows success toast |
| `showNotif(msg)` | Shows a toast notification for 2.5 seconds |
| `toggleMobileMenu()` | Opens/closes the mobile nav drawer |
| `toggleWishlist(btn)` | Toggles the wishlist heart icon on product cards |
| `updatePriceDisplay()` | Updates the price label next to the range slider |

---

## 📱 Responsive Behavior

| Breakpoint | Behavior |
|------------|----------|
| Desktop (>900px) | Full nav links, 4-column product grid, 2-column layouts |
| Tablet (≤900px) | 2-column product grid, hamburger menu appears |
| Mobile (≤600px) | 1-column product grid, stacked contact/about sections |

---

## 🌐 External Resources Used

| Resource | Purpose |
|----------|---------|
| [Google Fonts](https://fonts.google.com) | Clash Display, Syne, DM Sans |
| [DummyJSON CDN](https://cdn.dummyjson.com) | Product images (webp format, hotlinked) |

No JavaScript libraries or CSS frameworks are used. Everything else is custom-built.

---

## 🧩 Customization Guide

### Add a New Product
Add an object to the `products` array in `script.js`:
```js
{
  id: 31,
  name: "Your Product",
  category: "beauty",        // beauty | fragrances | furniture | groceries
  brand: "Your Brand",
  price: 29.99,
  discountPercentage: 10,
  rating: 4.2,
  reviews: 150,
  stock: 50,
  availabilityStatus: "In Stock",   // "In Stock" | "Low Stock"
  image: "https://your-image-url.jpg",
  thumbnail: "https://your-thumbnail-url.jpg",
  desc: "Product description here.",
  returnPolicy: "30 days return policy",
  warranty: "1 year warranty"
}
```

### Add a New Category
1. Add a new tab button in `index.html` inside `.cat-tabs`:
```html
<button class="cat-tab" data-cat="electronics" onclick="selectCat('electronics')">📱 Electronics</button>
```
2. Tag your new products with `category: "electronics"` in `script.js`

### Change the Brand Name
Search and replace `OurMart` / `OURMART` in `index.html`.

### Change the Color Accent
In `style.css`, update:
```css
--accent: #6366f1;   /* change to any hex color */
```

---

## 🐞 Known Limitations

- **No backend** — cart, orders, contact form, and newsletter are all client-side simulations. No data is persisted or sent anywhere.
- **No local storage** — refreshing the page clears the cart.
- **Images depend on external CDN** — if `cdn.dummyjson.com` is unavailable, images will fail to load (fallback `onerror` tries the alternate URL).
- **No authentication** — there are no login/signup flows.

---

## 📄 License

This project is open for personal and educational use. Product images belong to their respective owners via DummyJSON.

---

*Built with ❤️ using pure HTML, CSS & JavaScript — no frameworks, no fuss.*
const products = [
  { id:1, name:"Essence Mascara Lash Princess", category:"beauty", brand:"Essence", price:9.99, discountPercentage:10.48, rating:2.56, reviews:128, stock:99, availabilityStatus:"In Stock", image:"https://cdn.dummyjson.com/product-images/beauty/essence-mascara-lash-princess/1.webp", thumbnail:"https://cdn.dummyjson.com/product-images/beauty/essence-mascara-lash-princess/thumbnail.webp", desc:"Popular mascara known for its volumizing and lengthening effects. Achieve dramatic lashes with this long-lasting and cruelty-free formula.", returnPolicy:"No return policy", warranty:"1 week warranty" },
  { id:2, name:"Eyeshadow Palette with Mirror", category:"beauty", brand:"Glamour Beauty", price:19.99, discountPercentage:18.19, rating:2.86, reviews:84, stock:34, availabilityStatus:"In Stock", image:"https://cdn.dummyjson.com/product-images/beauty/eyeshadow-palette-with-mirror/1.webp", thumbnail:"https://cdn.dummyjson.com/product-images/beauty/eyeshadow-palette-with-mirror/thumbnail.webp", desc:"Versatile range of eyeshadow shades for stunning eye looks. With a built-in mirror, it's convenient for on-the-go makeup application.", returnPolicy:"7 days return policy", warranty:"1 year warranty" },
  { id:3, name:"Powder Canister", category:"beauty", brand:"Velvet Touch", price:14.99, discountPercentage:9.84, rating:4.64, reviews:210, stock:89, availabilityStatus:"In Stock", image:"https://cdn.dummyjson.com/product-images/beauty/powder-canister/1.webp", thumbnail:"https://cdn.dummyjson.com/product-images/beauty/powder-canister/thumbnail.webp", desc:"Finely milled setting powder designed to set makeup and control shine. Lightweight and translucent formula for a smooth and matte finish.", returnPolicy:"No return policy", warranty:"3 months warranty" },
  { id:4, name:"Red Lipstick", category:"beauty", brand:"Chic Cosmetics", price:12.99, discountPercentage:12.16, rating:4.36, reviews:315, stock:91, availabilityStatus:"In Stock", image:"https://cdn.dummyjson.com/product-images/beauty/red-lipstick/1.webp", thumbnail:"https://cdn.dummyjson.com/product-images/beauty/red-lipstick/thumbnail.webp", desc:"Classic and bold choice for adding a pop of color to your lips. Creamy and pigmented formula provides vibrant and long-lasting finish.", returnPolicy:"7 days return policy", warranty:"3 year warranty" },
  { id:5, name:"Red Nail Polish", category:"beauty", brand:"Nail Couture", price:8.99, discountPercentage:11.44, rating:4.32, reviews:176, stock:79, availabilityStatus:"In Stock", image:"https://cdn.dummyjson.com/product-images/beauty/red-nail-polish/1.webp", thumbnail:"https://cdn.dummyjson.com/product-images/beauty/red-nail-polish/thumbnail.webp", desc:"Rich and glossy red hue for vibrant and polished nails. Quick-drying formula provides a salon-quality finish at home.", returnPolicy:"No return policy", warranty:"1 month warranty" },
  { id:6, name:"Calvin Klein CK One", category:"fragrances", brand:"Calvin Klein", price:49.99, discountPercentage:1.89, rating:4.37, reviews:289, stock:29, availabilityStatus:"In Stock", image:"https://cdn.dummyjson.com/product-images/fragrances/calvin-klein-ck-one/1.webp", thumbnail:"https://cdn.dummyjson.com/product-images/fragrances/calvin-klein-ck-one/thumbnail.webp", desc:"Classic unisex fragrance, known for its fresh and clean scent. A versatile fragrance suitable for everyday wear.", returnPolicy:"90 days return policy", warranty:"1 week warranty" },
  { id:7, name:"Chanel Coco Noir Eau De", category:"fragrances", brand:"Chanel", price:129.99, discountPercentage:16.51, rating:4.26, reviews:412, stock:58, availabilityStatus:"In Stock", image:"https://cdn.dummyjson.com/product-images/fragrances/chanel-coco-noir-eau-de/1.webp", thumbnail:"https://cdn.dummyjson.com/product-images/fragrances/chanel-coco-noir-eau-de/thumbnail.webp", desc:"Elegant and mysterious fragrance featuring notes of grapefruit, rose, and sandalwood. Perfect for evening occasions.", returnPolicy:"No return policy", warranty:"3 year warranty" },
  { id:8, name:"Dior J'adore", category:"fragrances", brand:"Dior", price:89.99, discountPercentage:14.72, rating:3.80, reviews:203, stock:98, availabilityStatus:"In Stock", image:"https://cdn.dummyjson.com/product-images/fragrances/dior-j'adore/1.webp", thumbnail:"https://cdn.dummyjson.com/product-images/fragrances/dior-j'adore/thumbnail.webp", desc:"Luxurious and floral fragrance with blend of ylang-ylang, rose, and jasmine. It embodies femininity and sophistication.", returnPolicy:"7 days return policy", warranty:"1 week warranty" },
  { id:9, name:"Dolce Shine Eau de", category:"fragrances", brand:"Dolce & Gabbana", price:69.99, discountPercentage:0.62, rating:3.96, reviews:97, stock:4, availabilityStatus:"Low Stock", image:"https://cdn.dummyjson.com/product-images/fragrances/dolce-shine-eau-de/1.webp", thumbnail:"https://cdn.dummyjson.com/product-images/fragrances/dolce-shine-eau-de/thumbnail.webp", desc:"Vibrant and fruity fragrance featuring notes of mango, jasmine, and blonde woods. A joyful and youthful scent.", returnPolicy:"7 days return policy", warranty:"3 year warranty" },
  { id:10, name:"Gucci Bloom Eau de", category:"fragrances", brand:"Gucci", price:79.99, discountPercentage:14.39, rating:2.74, reviews:156, stock:91, availabilityStatus:"In Stock", image:"https://cdn.dummyjson.com/product-images/fragrances/gucci-bloom-eau-de/1.webp", thumbnail:"https://cdn.dummyjson.com/product-images/fragrances/gucci-bloom-eau-de/thumbnail.webp", desc:"Floral and captivating fragrance with notes of tuberose, jasmine, and Rangoon creeper. A modern and romantic scent.", returnPolicy:"No return policy", warranty:"6 months warranty" },
  { id:11, name:"Annibale Colombo Bed", category:"furniture", brand:"Annibale Colombo", price:1899.99, discountPercentage:8.57, rating:4.77, reviews:63, stock:88, availabilityStatus:"In Stock", image:"https://cdn.dummyjson.com/product-images/furniture/annibale-colombo-bed/1.webp", thumbnail:"https://cdn.dummyjson.com/product-images/furniture/annibale-colombo-bed/thumbnail.webp", desc:"Luxurious and elegant bed frame, crafted with high-quality materials for a comfortable and stylish bedroom.", returnPolicy:"No return policy", warranty:"1 year warranty" },
  { id:12, name:"Annibale Colombo Sofa", category:"furniture", brand:"Annibale Colombo", price:2499.99, discountPercentage:14.40, rating:3.92, reviews:41, stock:60, availabilityStatus:"In Stock", image:"https://cdn.dummyjson.com/product-images/furniture/annibale-colombo-sofa/1.webp", thumbnail:"https://cdn.dummyjson.com/product-images/furniture/annibale-colombo-sofa/thumbnail.webp", desc:"Sophisticated and comfortable seating option featuring exquisite design and premium upholstery for your living room.", returnPolicy:"7 days return policy", warranty:"Lifetime warranty" },
  { id:13, name:"Bedside Table African Cherry", category:"furniture", brand:"Furniture Co.", price:299.99, discountPercentage:19.09, rating:2.87, reviews:88, stock:64, availabilityStatus:"In Stock", image:"https://cdn.dummyjson.com/product-images/furniture/bedside-table-african-cherry/1.webp", thumbnail:"https://cdn.dummyjson.com/product-images/furniture/bedside-table-african-cherry/thumbnail.webp", desc:"Stylish and functional addition to your bedroom, providing convenient storage space and a touch of elegance.", returnPolicy:"7 days return policy", warranty:"5 year warranty" },
  { id:14, name:"Knoll Saarinen Executive Conference Chair", category:"furniture", brand:"Knoll", price:499.99, discountPercentage:2.01, rating:4.88, reviews:34, stock:26, availabilityStatus:"In Stock", image:"https://cdn.dummyjson.com/product-images/furniture/knoll-saarinen-executive-conference-chair/1.webp", thumbnail:"https://cdn.dummyjson.com/product-images/furniture/knoll-saarinen-executive-conference-chair/thumbnail.webp", desc:"Modern and ergonomic chair, perfect for your office or conference room with its timeless design.", returnPolicy:"60 days return policy", warranty:"2 year warranty" },
  { id:15, name:"Wooden Bathroom Sink With Mirror", category:"furniture", brand:"Bath Trends", price:799.99, discountPercentage:8.80, rating:3.59, reviews:72, stock:7, availabilityStatus:"Low Stock", image:"https://cdn.dummyjson.com/product-images/furniture/wooden-bathroom-sink-with-mirror/1.webp", thumbnail:"https://cdn.dummyjson.com/product-images/furniture/wooden-bathroom-sink-with-mirror/thumbnail.webp", desc:"Unique and stylish addition to your bathroom featuring a wooden sink countertop and a matching mirror.", returnPolicy:"60 days return policy", warranty:"3 year warranty" },
  { id:16, name:"Fresh Apple", category:"groceries", brand:"Organic Farms", price:1.99, discountPercentage:12.62, rating:4.19, reviews:540, stock:8, availabilityStatus:"In Stock", image:"https://cdn.dummyjson.com/product-images/groceries/apple/1.webp", thumbnail:"https://cdn.dummyjson.com/product-images/groceries/apple/thumbnail.webp", desc:"Fresh and crisp apples, perfect for snacking or incorporating into various recipes.", returnPolicy:"90 days return policy", warranty:"N/A" },
  { id:17, name:"Beef Steak", category:"groceries", brand:"Prime Cuts", price:12.99, discountPercentage:9.61, rating:4.47, reviews:382, stock:86, availabilityStatus:"In Stock", image:"https://cdn.dummyjson.com/product-images/groceries/beef-steak/1.webp", thumbnail:"https://cdn.dummyjson.com/product-images/groceries/beef-steak/thumbnail.webp", desc:"High-quality beef steak, great for grilling or cooking to your preferred level of doneness.", returnPolicy:"60 days return policy", warranty:"N/A" },
  { id:18, name:"Cat Food", category:"groceries", brand:"PetCare", price:8.99, discountPercentage:9.58, rating:3.13, reviews:201, stock:46, availabilityStatus:"In Stock", image:"https://cdn.dummyjson.com/product-images/groceries/cat-food/1.webp", thumbnail:"https://cdn.dummyjson.com/product-images/groceries/cat-food/thumbnail.webp", desc:"Nutritious cat food formulated to meet the dietary needs of your feline friend.", returnPolicy:"No return policy", warranty:"1 year warranty" },
  { id:19, name:"Chicken Meat", category:"groceries", brand:"Fresh Farm", price:9.99, discountPercentage:13.70, rating:3.19, reviews:178, stock:97, availabilityStatus:"In Stock", image:"https://cdn.dummyjson.com/product-images/groceries/chicken-meat/1.webp", thumbnail:"https://cdn.dummyjson.com/product-images/groceries/chicken-meat/thumbnail.webp", desc:"Fresh and tender chicken meat, suitable for various culinary preparations.", returnPolicy:"7 days return policy", warranty:"N/A" },
  { id:20, name:"Cooking Oil", category:"groceries", brand:"Sunny Gold", price:4.99, discountPercentage:9.33, rating:4.80, reviews:634, stock:10, availabilityStatus:"In Stock", image:"https://cdn.dummyjson.com/product-images/groceries/cooking-oil/1.webp", thumbnail:"https://cdn.dummyjson.com/product-images/groceries/cooking-oil/thumbnail.webp", desc:"Versatile cooking oil suitable for frying, sautéing, and various culinary applications.", returnPolicy:"30 days return policy", warranty:"Lifetime warranty" },
  { id:21, name:"Fresh Cucumber", category:"groceries", brand:"Green Basket", price:1.49, discountPercentage:0.16, rating:4.07, reviews:298, stock:84, availabilityStatus:"In Stock", image:"https://cdn.dummyjson.com/product-images/groceries/cucumber/1.webp", thumbnail:"https://cdn.dummyjson.com/product-images/groceries/cucumber/thumbnail.webp", desc:"Crisp and hydrating cucumbers, ideal for salads, snacks, or as a refreshing side.", returnPolicy:"7 days return policy", warranty:"N/A" },
  { id:22, name:"Dog Food", category:"groceries", brand:"PetCare", price:10.99, discountPercentage:10.27, rating:4.55, reviews:451, stock:71, availabilityStatus:"In Stock", image:"https://cdn.dummyjson.com/product-images/groceries/dog-food/1.webp", thumbnail:"https://cdn.dummyjson.com/product-images/groceries/dog-food/thumbnail.webp", desc:"Specially formulated dog food designed to provide essential nutrients for your canine companion.", returnPolicy:"60 days return policy", warranty:"No warranty" },
  { id:23, name:"Farm Fresh Eggs", category:"groceries", brand:"Happy Hen", price:2.99, discountPercentage:11.05, rating:2.53, reviews:167, stock:9, availabilityStatus:"In Stock", image:"https://cdn.dummyjson.com/product-images/groceries/eggs/1.webp", thumbnail:"https://cdn.dummyjson.com/product-images/groceries/eggs/thumbnail.webp", desc:"Fresh eggs, a versatile ingredient for baking, cooking, or breakfast.", returnPolicy:"No return policy", warranty:"1 week warranty" },
  { id:24, name:"Fish Steak", category:"groceries", brand:"Ocean Fresh", price:14.99, discountPercentage:4.23, rating:3.78, reviews:134, stock:74, availabilityStatus:"In Stock", image:"https://cdn.dummyjson.com/product-images/groceries/fish-steak/1.webp", thumbnail:"https://cdn.dummyjson.com/product-images/groceries/fish-steak/thumbnail.webp", desc:"Quality fish steak, suitable for grilling, baking, or pan-searing.", returnPolicy:"60 days return policy", warranty:"1 month warranty" },
  { id:25, name:"Green Bell Pepper", category:"groceries", brand:"Green Basket", price:1.29, discountPercentage:0.16, rating:3.25, reviews:211, stock:33, availabilityStatus:"In Stock", image:"https://cdn.dummyjson.com/product-images/groceries/green-bell-pepper/1.webp", thumbnail:"https://cdn.dummyjson.com/product-images/groceries/green-bell-pepper/thumbnail.webp", desc:"Fresh and vibrant green bell pepper, perfect for adding color and flavor to your dishes.", returnPolicy:"30 days return policy", warranty:"1 month warranty" },
  { id:26, name:"Green Chili Pepper", category:"groceries", brand:"Green Basket", price:0.99, discountPercentage:1.00, rating:3.66, reviews:93, stock:3, availabilityStatus:"Low Stock", image:"https://cdn.dummyjson.com/product-images/groceries/green-chili-pepper/1.webp", thumbnail:"https://cdn.dummyjson.com/product-images/groceries/green-chili-pepper/thumbnail.webp", desc:"Spicy green chili pepper, ideal for adding heat to your favorite recipes.", returnPolicy:"30 days return policy", warranty:"2 year warranty" },
  { id:27, name:"Pure Honey Jar", category:"groceries", brand:"Bee Natural", price:6.99, discountPercentage:14.40, rating:3.97, reviews:267, stock:34, availabilityStatus:"In Stock", image:"https://cdn.dummyjson.com/product-images/groceries/honey-jar/1.webp", thumbnail:"https://cdn.dummyjson.com/product-images/groceries/honey-jar/thumbnail.webp", desc:"Pure and natural honey in a convenient jar, perfect for sweetening beverages or drizzling over food.", returnPolicy:"90 days return policy", warranty:"1 month warranty" },
  { id:28, name:"Ice Cream", category:"groceries", brand:"Creamery", price:5.49, discountPercentage:8.69, rating:3.39, reviews:389, stock:27, availabilityStatus:"In Stock", image:"https://cdn.dummyjson.com/product-images/groceries/ice-cream/1.webp", thumbnail:"https://cdn.dummyjson.com/product-images/groceries/ice-cream/thumbnail.webp", desc:"Creamy and delicious ice cream, available in various flavors for a delightful treat.", returnPolicy:"No return policy", warranty:"1 month warranty" },
  { id:29, name:"Fruit Juice", category:"groceries", brand:"Tropika", price:3.99, discountPercentage:12.06, rating:3.94, reviews:312, stock:50, availabilityStatus:"In Stock", image:"https://cdn.dummyjson.com/product-images/groceries/juice/1.webp", thumbnail:"https://cdn.dummyjson.com/product-images/groceries/juice/thumbnail.webp", desc:"Refreshing fruit juice, packed with vitamins and great for staying hydrated.", returnPolicy:"No return policy", warranty:"6 months warranty" },
  { id:30, name:"Fresh Kiwi", category:"groceries", brand:"Tropical Farms", price:2.49, discountPercentage:15.22, rating:4.93, reviews:728, stock:99, availabilityStatus:"In Stock", image:"https://cdn.dummyjson.com/product-images/groceries/kiwi/1.webp", thumbnail:"https://cdn.dummyjson.com/product-images/groceries/kiwi/thumbnail.webp", desc:"Nutrient-rich kiwi, perfect for snacking or adding a tropical twist to your dishes.", returnPolicy:"7 days return policy", warranty:"6 months warranty" }
];

let currentCategory = "all";
let cartItems = [];
let currentModalProduct = null;

window.onload = function() { renderProducts(products); updatePriceDisplay(); };

function selectCat(cat) {
  currentCategory = cat;
  document.querySelectorAll('.cat-tab').forEach(t => t.classList.remove('active'));
  document.querySelector(`[data-cat="${cat}"]`).classList.add('active');
  applyFilters();
}

function applyFilters() {
  const search = document.getElementById('searchInput').value.toLowerCase();
  const sort = document.getElementById('sortSelect').value;
  const minRating = parseFloat(document.getElementById('ratingFilter').value);
  const maxPrice = parseFloat(document.getElementById('priceRange').value);
  const stockFilter = document.getElementById('stockFilter').value;

  let filtered = products.filter(p =>
    (currentCategory === 'all' || p.category === currentCategory) &&
    (p.name.toLowerCase().includes(search) || p.category.toLowerCase().includes(search) || (p.brand && p.brand.toLowerCase().includes(search))) &&
    p.rating >= minRating &&
    p.price <= maxPrice &&
    (stockFilter === 'all' || p.availabilityStatus === 'In Stock')
  );

  if (sort === 'price-low') filtered.sort((a,b) => a.price - b.price);
  else if (sort === 'price-high') filtered.sort((a,b) => b.price - a.price);
  else if (sort === 'rating') filtered.sort((a,b) => b.rating - a.rating);
  else if (sort === 'discount') filtered.sort((a,b) => b.discountPercentage - a.discountPercentage);

  renderProducts(filtered);
}

function updatePriceDisplay() {
  const val = parseFloat(document.getElementById('priceRange').value);
  document.getElementById('priceDisplay').textContent = '$' + val.toLocaleString('en-US', {minimumFractionDigits:2, maximumFractionDigits:2});
}

function getDiscountedPrice(p) {
  return p.price * (1 - p.discountPercentage / 100);
}

function renderProducts(list) {
  const grid = document.getElementById('productGrid');
  document.getElementById('resultCount').innerHTML = `<strong>${list.length}</strong> product${list.length !== 1 ? 's' : ''} found`;
  if (list.length === 0) {
    grid.innerHTML = `<div class="empty-state"><div class="empty-icon">🔍</div><h3>No Products Found</h3><p>Try adjusting your filters or search term.</p></div>`;
    return;
  }
  grid.innerHTML = list.map(p => {
    const discounted = getDiscountedPrice(p);
    const stockClass = p.availabilityStatus === 'Low Stock' ? 'stock-low' : 'stock-ok';
    const stockLabel = p.availabilityStatus === 'Low Stock' ? `⚠️ Only ${p.stock} left` : '✓ In Stock';
    const discPct = Math.round(p.discountPercentage);
    return `<div class="product-card" onclick="openModal(${p.id})">
      <div class="card-img-wrap">
        <img src="${p.thumbnail}" alt="${p.name}" loading="lazy" onerror="this.src='${p.image}'">
        <div class="discount-pct">-${discPct}%</div>
        <div class="wishlist-btn" onclick="event.stopPropagation(); toggleWishlist(this)">🤍</div>
        <div class="stock-badge ${stockClass}">${stockLabel}</div>
        <div class="card-actions">
          <button class="add-cart-overlay" onclick="event.stopPropagation(); addToCart(${p.id})">🛒 Add to Cart</button>
        </div>
      </div>
      <div class="card-body">
        <div class="card-category">${p.category}${p.brand ? ' · ' + p.brand : ''}</div>
        <div class="card-name">${p.name}</div>
        <div class="card-rating">
          <span class="stars">${getStars(p.rating)}</span>
          <span class="rating-count">${p.rating.toFixed(1)} (${p.reviews.toLocaleString()})</span>
        </div>
        <div class="card-footer">
          <div class="card-price">
            <span class="old-price">$${p.price.toFixed(2)}</span>
            $${discounted.toFixed(2)}
          </div>
          <button class="add-cart-btn" onclick="event.stopPropagation(); addToCart(${p.id})">+</button>
        </div>
      </div>
    </div>`;
  }).join('');
}

function getStars(rating) {
  const full = Math.floor(rating);
  const half = rating % 1 >= 0.5 ? 1 : 0;
  return '★'.repeat(full) + (half ? '½' : '') + '☆'.repeat(5 - full - half);
}

function toggleWishlist(btn) {
  btn.classList.toggle('liked');
  btn.textContent = btn.classList.contains('liked') ? '❤️' : '🤍';
}

function addToCart(id) {
  const p = products.find(x => x.id === id);
  const existing = cartItems.find(x => x.id === id);
  if (existing) existing.qty++;
  else cartItems.push({ ...p, qty: 1, finalPrice: getDiscountedPrice(p) });
  updateCartUI();
  showNotif(`✅ ${p.name} added!`);
}

function removeFromCart(id) { cartItems = cartItems.filter(x => x.id !== id); updateCartUI(); }

function changeQty(id, delta) {
  const item = cartItems.find(x => x.id === id);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) removeFromCart(id);
  else updateCartUI();
}

function updateCartUI() {
  const count = cartItems.reduce((s,i) => s + i.qty, 0);
  document.getElementById('cartCount').textContent = count;
  const container = document.getElementById('cartItems');
  const footer = document.getElementById('cartFooter');
  if (cartItems.length === 0) {
    container.innerHTML = `<div class="cart-empty"><div style="font-size:48px">🛒</div><span>Your cart is empty</span></div>`;
    footer.style.display = 'none';
    return;
  }
  footer.style.display = 'block';
  container.innerHTML = cartItems.map(item => `
    <div class="cart-item">
      <div class="ci-img"><img src="${item.thumbnail}" alt="${item.name}" onerror="this.src='${item.image}'"></div>
      <div class="ci-info">
        <div class="ci-name">${item.name}</div>
        <div class="ci-price">$${(item.finalPrice * item.qty).toFixed(2)}</div>
        <div class="ci-qty">
          <button class="ci-qty-btn" onclick="changeQty(${item.id}, -1)">−</button>
          <span class="ci-qty-num">${item.qty}</span>
          <button class="ci-qty-btn" onclick="changeQty(${item.id}, 1)">+</button>
        </div>
      </div>
      <button class="ci-remove" onclick="removeFromCart(${item.id})">🗑</button>
    </div>`).join('');
  const total = cartItems.reduce((s,i) => s + i.finalPrice * i.qty, 0);
  document.getElementById('cartTotal').textContent = '$' + total.toFixed(2);
}

function toggleCart() {
  document.getElementById('cartSidebar').classList.toggle('open');
  document.getElementById('cartOverlay').classList.toggle('open');
}

function checkout() {
  toggleCart();
  showNotif('🎉 Order placed successfully!');
  cartItems = [];
  updateCartUI();
}

let notifTimer;
function showNotif(msg) {
  const el = document.getElementById('cartNotif');
  el.textContent = msg;
  el.classList.add('show');
  clearTimeout(notifTimer);
  notifTimer = setTimeout(() => el.classList.remove('show'), 2500);
}

function openModal(id) {
  const p = products.find(x => x.id === id);
  currentModalProduct = p;
  const discounted = getDiscountedPrice(p);
  document.getElementById('modalImg').innerHTML = `<img src="${p.image}" alt="${p.name}" onerror="this.src='${p.thumbnail}'">`;
  document.getElementById('modalCat').textContent = p.category + (p.brand ? ' · ' + p.brand : '');
  document.getElementById('modalName').textContent = p.name;
  document.getElementById('modalStars').textContent = getStars(p.rating);
  document.getElementById('modalRatingCount').textContent = `${p.rating.toFixed(1)} · ${p.reviews.toLocaleString()} reviews`;
  document.getElementById('modalDesc').textContent = p.desc;
  document.getElementById('modalPrice').innerHTML = `<span class="modal-old-price">$${p.price.toFixed(2)}</span> $${discounted.toFixed(2)}`;
  document.getElementById('modalMeta').innerHTML = `
    <span style="background:rgba(99,102,241,0.15);border:1px solid rgba(99,102,241,0.3);border-radius:8px;padding:6px 12px;font-size:12px;color:var(--accent)">🏷️ -${Math.round(p.discountPercentage)}% OFF</span>
    <span style="background:rgba(16,185,129,0.12);border:1px solid rgba(16,185,129,0.3);border-radius:8px;padding:6px 12px;font-size:12px;color:#10b981">📦 ${p.availabilityStatus} (${p.stock} units)</span>
    <span style="background:rgba(99,102,241,0.08);border:1px solid var(--border);border-radius:8px;padding:6px 12px;font-size:12px;color:var(--muted)">🔄 ${p.returnPolicy}</span>
    <span style="background:rgba(99,102,241,0.08);border:1px solid var(--border);border-radius:8px;padding:6px 12px;font-size:12px;color:var(--muted)">🛡️ ${p.warranty}</span>
  `;
  document.getElementById('productModal').classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  document.getElementById('productModal').classList.remove('open');
  document.body.style.overflow = '';
}

function addToCartFromModal() {
  if (currentModalProduct) addToCart(currentModalProduct.id);
  closeModal();
}

document.getElementById('productModal').addEventListener('click', function(e) {
  if (e.target === this) closeModal();
});

function submitContact() {
  const fields = ['cfFirstName','cfLastName','cfEmail','cfSubject','cfMessage'];
  let valid = true;
  fields.forEach(id => {
    const el = document.getElementById(id);
    if (!el.value.trim()) {
      el.style.borderColor = 'var(--accent2)'; valid = false;
      setTimeout(() => el.style.borderColor = '', 2000);
    }
  });
  if (!valid) { showNotif('⚠️ Please fill required fields'); return; }
  document.getElementById('contactForm').style.display = 'none';
  document.getElementById('formSuccess').style.display = 'block';
  showNotif('✅ Message sent successfully!');
}

function subscribeNewsletter() {
  const email = document.getElementById('nlEmail').value;
  if (!email || !email.includes('@')) { showNotif('⚠️ Enter a valid email'); return; }
  showNotif('🎉 Successfully subscribed!');
  document.getElementById('nlEmail').value = '';
}

window.addEventListener('scroll', () => {
  document.getElementById('navbar').classList.toggle('scrolled', window.scrollY > 50);
  document.getElementById('backTop').classList.toggle('visible', window.scrollY > 400);
});

function toggleMobileMenu() { document.getElementById('mobileMenu').classList.toggle('open'); }

document.querySelectorAll('a[href^="#"]').forEach(a => a.addEventListener('click', function(e) {
  const target = document.querySelector(this.getAttribute('href'));
  if (target) { e.preventDefault(); target.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
}));
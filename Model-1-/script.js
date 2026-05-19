const componentFiles = {
  toast: 'toast.html',
  header: 'header.html',
  nav: 'navigation.html',
  footer: 'footer.html'
};

const pageFiles = [
  'pages/home.html',
  'pages/category.html',
  'pages/products.html',
  'pages/product-detail.html',
  'pages/cart.html',
  'pages/payment.html',
  'pages/order-success.html',
  'pages/login.html',
  'pages/register.html',
  'pages/profile.html',
  'pages/orders.html',
  'pages/about.html',
  'pages/contact.html'
];

async function fetchHtml(path) {
  const response = await fetch(path);
  if (!response.ok) {
    console.error('Failed to load', path, response.status);
    return '';
  }
  return response.text();
}

async function loadComponent(id, path) {
  const container = document.getElementById(id);
  if (!container) return;
  container.innerHTML = await fetchHtml(path);
}

async function loadAllComponents() {
  await Promise.all(Object.entries(componentFiles).map(([id, path]) => loadComponent(`${id}-container`, path)));
}

async function loadAllPages() {
  const pagesContainer = document.getElementById('pages-container');
  if (!pagesContainer) return;
  const pageHtml = await Promise.all(pageFiles.map(path => fetchHtml(path)));
  pagesContainer.innerHTML = pageHtml.join('\n');
}

// Data
const categories = [
  { id: 'fashion', name: 'Fashion', icon: '👕', count: 245, image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=300&h=200&fit=crop' },
  { id: 'electronics', name: 'Electronics', icon: '📱', count: 189, image: 'https://images.unsplash.com/photo-1498049794561-7780e7231661?w=300&h=200&fit=crop' },
  { id: 'home', name: 'Home & Garden', icon: '🏠', count: 156, image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=300&h=200&fit=crop' },
  { id: 'sports', name: 'Sports', icon: '⚽', count: 98, image: 'https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=300&h=200&fit=crop' },
  { id: 'books', name: 'Books', icon: '📚', count: 312, image: 'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=300&h=200&fit=crop' },
  { id: 'beauty', name: 'Beauty', icon: '💄', count: 87, image: 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=300&h=200&fit=crop' }
];

const products = [
  { id: 1, name: 'Premium Cotton T-Shirt', category: 'fashion', price: 29.99, oldPrice: 39.99, rating: 4.8, reviews: 124, image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=300&h=300&fit=crop', emoji: '👕' },
  { id: 2, name: 'Wireless Bluetooth Headphones', category: 'electronics', price: 89.99, rating: 4.9, reviews: 256, image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=300&h=300&fit=crop', emoji: '🎧' },
  { id: 3, name: 'Smartphone Case', category: 'electronics', price: 19.99, rating: 4.5, reviews: 89, image: 'https://images.unsplash.com/photo-1601593346740-925612772716?w=300&h=300&fit=crop', emoji: '📱' },
  { id: 4, name: 'Running Shoes', category: 'sports', price: 79.99, oldPrice: 99.99, rating: 4.7, reviews: 178, image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=300&h=300&fit=crop', emoji: '👟' },
  { id: 5, name: 'Ceramic Coffee Mug', category: 'home', price: 14.99, rating: 4.6, reviews: 67, image: 'https://images.unsplash.com/photo-1514228742587-6b1558fcf93a?w=300&h=300&fit=crop', emoji: '☕' },
  { id: 6, name: 'Leather Wallet', category: 'fashion', price: 34.99, rating: 4.4, reviews: 92, image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=300&h=300&fit=crop', emoji: '👛' },
  { id: 7, name: 'Yoga Mat', category: 'sports', price: 39.99, rating: 4.8, reviews: 145, image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=300&h=300&fit=crop', emoji: '🧘' },
  { id: 8, name: 'Desk Lamp', category: 'home', price: 49.99, oldPrice: 59.99, rating: 4.3, reviews: 78, image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=300&fit=crop', emoji: '💡' },
  { id: 9, name: 'Novel: The Great Gatsby', category: 'books', price: 12.99, rating: 4.9, reviews: 203, image: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=300&h=300&fit=crop', emoji: '📖' },
  { id: 10, name: 'Lipstick Set', category: 'beauty', price: 24.99, rating: 4.5, reviews: 134, image: 'https://images.unsplash.com/photo-1586495777744-4413f21062fa?w=300&h=300&fit=crop', emoji: '💄' },
  { id: 11, name: 'Wireless Mouse', category: 'electronics', price: 29.99, rating: 4.6, reviews: 112, image: 'https://images.unsplash.com/photo-1527814050087-3793815479db?w=300&h=300&fit=crop', emoji: '🖱️' },
  { id: 12, name: 'Throw Pillow', category: 'home', price: 19.99, rating: 4.4, reviews: 56, image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=300&h=300&fit=crop', emoji: '🛋️' }
];

const testimonials = [
  { name: 'Sarah Johnson', text: 'Amazing quality and fast shipping! Will definitely shop again.', rating: 5 },
  { name: 'Mike Chen', text: 'Great customer service and beautiful products. Highly recommended!', rating: 5 },
  { name: 'Emma Davis', text: 'Love the variety and the prices are unbeatable. Five stars!', rating: 5 }
];

// State
let cart = [];
let currentUser = null;
let currentCategory = null;
let currentSort = '';

// Functions
function showPage(page) {
  const pages = document.querySelectorAll('.page');
  pages.forEach(p => p.classList.remove('active'));
  const target = document.getElementById('page-' + page);
  if (target) target.classList.add('active');
  updateNavActive(page);
  if (page === 'home') renderHome();
  if (page === 'products') renderProducts();
  if (page === 'category') renderCategories();
  if (page === 'cart') renderCart();
}

function setActiveNav(button) {
  const navLinks = document.querySelectorAll('#site-nav .nav-link');
  navLinks.forEach(link => link.classList.remove('active'));
  if (button) button.classList.add('active');
}

function updateNavActive(page) {
  const navLinks = document.querySelectorAll('#site-nav .nav-link');
  navLinks.forEach(link => {
    const onclick = link.getAttribute('onclick') || '';
    if (onclick.includes("showPage('" + page + "')")) {
      link.classList.add('active');
    } else {
      link.classList.remove('active');
    }
  });
}

function showToast(message) {
  const toast = document.getElementById('toast');
  const msg = document.getElementById('toast-msg');
  if (!toast || !msg) return;
  msg.textContent = message;
  toast.classList.add('visible');
  clearTimeout(window._toastTimeout);
  window._toastTimeout = setTimeout(() => toast.classList.remove('visible'), 2500);
}

function handleSearch() {
  const input = document.getElementById('search-input');
  if (!input) return;
  const query = input.value.trim().toLowerCase();
  if (!query) {
    showToast('Please enter a search term.');
    return;
  }
  const results = products.filter(p => p.name.toLowerCase().includes(query) || p.category.toLowerCase().includes(query));
  if (results.length === 0) {
    showToast('No products found for "' + query + '".');
    return;
  }
  showPage('products');
  renderProducts(results);
  showToast(`Found ${results.length} product(s) for "${query}".`);
}

function renderHome() {
  renderCategories('home-cats', categories.slice(0, 6));
  renderProducts('home-products', products.slice(0, 8));
  renderTestimonials();
}

function renderCategories(containerId, cats = categories) {
  const container = document.getElementById(containerId);
  if (!container) return;
  container.innerHTML = cats.map(cat => renderCategoryCard(cat)).join('');
}

function renderCategoryCard(cat) {
  return `
    <div class="cat-card" onclick="goToCategory('${cat.id}')" data-id="${cat.id}">
      <img src="${cat.image}" alt="${cat.name}" class="cat-icon" style="width:100%;height:120px;object-fit:cover;border-radius:8px;margin-bottom:1rem;">
      <div class="cat-name">${cat.name}</div>
      <div class="cat-count">${cat.count} items</div>
    </div>
  `;
}

function renderProducts(containerId, prods = products) {
  const container = document.getElementById(containerId);
  if (!container) return;
  container.innerHTML = prods.map(prod => renderProductCard(prod)).join('');
}

function renderProductCard(prod) {
  const stars = '★'.repeat(Math.floor(prod.rating)) + '☆'.repeat(5 - Math.floor(prod.rating));
  return `
    <div class="product-card" onclick="openProduct(${prod.id})" data-id="${prod.id}">
      <div class="product-img">
        <img src="${prod.image}" alt="${prod.name}" style="width:100%;height:200px;object-fit:cover;border-radius:8px;">
        <span class="product-badge" style="display:${prod.oldPrice ? 'block' : 'none'};">Sale</span>
        <button class="product-wishlist" onclick="toggleWishlist(event, ${prod.id})">🤍</button>
      </div>
      <div class="product-info">
        <div class="product-cat">${categories.find(c => c.id === prod.category)?.name || prod.category}</div>
        <div class="product-name">${prod.name}</div>
        <div class="product-rating">
          <span class="stars">${stars}</span>
          <span class="rating-count">(${prod.reviews})</span>
        </div>
        <div class="product-pricing">
          <span class="price">$${prod.price}</span>
          <span class="price-old" style="display:${prod.oldPrice ? 'inline' : 'none'};">$${prod.oldPrice}</span>
        </div>
        <button class="add-to-cart" onclick="addToCart(event, ${prod.id})">+ Add to Cart</button>
      </div>
    </div>
  `;
}

function renderTestimonials() {
  const container = document.getElementById('testimonials');
  if (!container) return;
  container.innerHTML = testimonials.map(t => `
    <div class="testimonial-card">
      <div class="testimonial-rating">${'★'.repeat(t.rating)}</div>
      <div class="testimonial-text">"${t.text}"</div>
      <div class="testimonial-author">— ${t.name}</div>
    </div>
  `).join('');
}

function goToCategory(catId) {
  currentCategory = catId;
  showPage('category');
  renderCategories('all-cats', categories);
  const catProducts = products.filter(p => p.category === catId);
  renderProducts('cat-products', catProducts);
  const catName = categories.find(c => c.id === catId)?.name || catId;
  document.getElementById('cat-section-title').innerHTML = `${catName} <span>Products</span>`;
}

function openProduct(prodId) {
  const prod = products.find(p => p.id === prodId);
  if (!prod) return;
  // For simplicity, show toast; in real app, navigate to detail page
  showToast(`Opening ${prod.name}...`);
  showPage('product-detail');
  // Populate product detail if needed
}

function addToCart(event, prodId) {
  event.stopPropagation();
  const prod = products.find(p => p.id === prodId);
  if (!prod) return;
  const existing = cart.find(item => item.id === prodId);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ ...prod, qty: 1 });
  }
  updateCartCount();
  showToast(`${prod.name} added to cart!`);
}

function updateCartCount() {
  const count = cart.reduce((sum, item) => sum + item.qty, 0);
  const cartCount = document.getElementById('cart-count');
  if (cartCount) cartCount.textContent = count;
}

function toggleWishlist(event, prodId) {
  event.stopPropagation();
  showToast('Wishlist feature coming soon!');
}

function filterBySort(sort) {
  currentSort = sort;
  let filtered = [...products];
  if (currentCategory) {
    filtered = filtered.filter(p => p.category === currentCategory);
  }
  if (sort === 'price-low') {
    filtered.sort((a, b) => a.price - b.price);
  } else if (sort === 'price-high') {
    filtered.sort((a, b) => b.price - a.price);
  } else if (sort === 'rating') {
    filtered.sort((a, b) => b.rating - a.rating);
  }
  renderProducts(currentCategory ? 'cat-products' : 'all-products', filtered);
}

function renderProducts() {
  renderCategories('cat-filter-tags', categories.map(c => ({ ...c, isTag: true })));
  renderProducts('all-products', products);
}

function renderCategories(containerId, cats) {
  const container = document.getElementById(containerId);
  if (!container) return;
  if (cats[0]?.isTag) {
    container.innerHTML = cats.map(cat => `<button class="filter-tag" onclick="filterByCategory('${cat.id}')">${cat.name}</button>`).join('');
  } else {
    container.innerHTML = cats.map(cat => renderCategoryCard(cat)).join('');
  }
}

function filterByCategory(catId) {
  const filtered = products.filter(p => p.category === catId);
  renderProducts('all-products', filtered);
}

function renderCart() {
  const container = document.getElementById('cart-items');
  const summary = document.getElementById('cart-summary');
  if (!container || !summary) return;
  if (cart.length === 0) {
    container.innerHTML = '<p>Your cart is empty.</p>';
    summary.style.display = 'none';
    return;
  }
  container.innerHTML = cart.map(item => `
    <div class="cart-item">
      <img src="${item.image}" alt="${item.name}" style="width:80px;height:80px;object-fit:cover;border-radius:8px;">
      <div class="cart-item-info">
        <div class="cart-item-name">${item.name}</div>
        <div class="cart-item-price">$${item.price}</div>
        <div class="cart-item-qty">
          <button onclick="updateCartQty(${item.id}, -1)">-</button>
          <span>${item.qty}</span>
          <button onclick="updateCartQty(${item.id}, 1)">+</button>
        </div>
      </div>
      <button onclick="removeFromCart(${item.id})">Remove</button>
    </div>
  `).join('');
  summary.style.display = 'block';
  updateCartTotal();
}

function updateCartQty(prodId, delta) {
  const item = cart.find(i => i.id === prodId);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) {
    cart = cart.filter(i => i.id !== prodId);
  }
  updateCartCount();
  renderCart();
}

function removeFromCart(prodId) {
  cart = cart.filter(i => i.id !== prodId);
  updateCartCount();
  renderCart();
  showToast('Item removed from cart.');
}

function updateCartTotal() {
  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const totalEl = document.getElementById('cart-total');
  if (totalEl) totalEl.textContent = `$${total.toFixed(2)}`;
}

function handleCheckout() {
  if (cart.length === 0) {
    showToast('Your cart is empty.');
    return;
  }
  showPage('payment');
}

window.updateCartQty = updateCartQty;
window.removeFromCart = removeFromCart;
window.handleCheckout = handleCheckout;

window.showPage = showPage;
window.setActiveNav = setActiveNav;
window.showToast = showToast;
window.handleSearch = handleSearch;
window.goToCategory = goToCategory;
window.openProduct = openProduct;
window.addToCart = addToCart;
window.toggleWishlist = toggleWishlist;
window.filterBySort = filterBySort;

window.addEventListener('DOMContentLoaded', async () => {
  await loadAllComponents();
  await loadAllPages();
  showPage('home');
  updateCartCount();
});

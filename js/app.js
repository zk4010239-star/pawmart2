// PawMart Application Logic

// Data (Mock)
const products = [
  { id: 1, title: 'Premium Salmon Dog Food', category: 'Dog Food', price: 45.99, image: 'https://images.unsplash.com/photo-1589924691995-400dc9ecc119?w=500&q=80', isFeatured: true },
  { id: 2, title: 'Interactive Laser Cat Toy', category: 'Pet Toys', price: 15.50, image: 'https://images.unsplash.com/photo-1545249390-6bdfa286032f?w=500&q=80', isFeatured: true },
  { id: 3, title: 'Orthopedic Dog Bed', category: 'Pet Accessories', price: 85.00, image: 'https://images.unsplash.com/photo-1541781774459-bb2af2f05b55?w=500&q=80', isFeatured: true },
  { id: 4, title: 'Organic Catnip Blend', category: 'Cat Food', price: 12.99, image: 'https://images.unsplash.com/photo-1574144611937-0df059b5ef3e?w=500&q=80', isFeatured: false },
  { id: 5, title: 'Deshedding Grooming Brush', category: 'Grooming', price: 22.00, image: 'https://images.unsplash.com/photo-1516734212186-a967f81ad0d7?w=500&q=80', isFeatured: false },
  { id: 6, title: 'Flea & Tick Prevention', category: 'Pet Medicine', price: 35.00, image: 'https://images.unsplash.com/photo-1583337130417-3346a1be7dee?w=500&q=80', isFeatured: false },
  { id: 7, title: 'Grain-Free Puppy Kibble', category: 'Dog Food', price: 40.00, image: 'https://images.unsplash.com/photo-1568644396922-5c3bfae12521?w=500&q=80', isFeatured: false },
  { id: 8, title: 'Adjustable Cat Harness', category: 'Pet Accessories', price: 18.50, image: 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=500&q=80', isFeatured: false },
];

// State
let cart = JSON.parse(localStorage.getItem('pawmart_cart')) || [];
let wishlist = JSON.parse(localStorage.getItem('pawmart_wishlist')) || [];
let currentTheme = localStorage.getItem('pawmart_theme') || 'light';

// DOM Elements
document.addEventListener('DOMContentLoaded', () => {
  // Theme initialization
  document.documentElement.setAttribute('data-theme', currentTheme);
  const themeToggle = document.getElementById('theme-toggle');
  if (themeToggle) {
    themeToggle.addEventListener('click', toggleTheme);
    updateThemeIcon(themeToggle);
  }

  // Render products if container exists
  const productsContainer = document.getElementById('products-container');
  if (productsContainer) {
    renderProducts(productsContainer, products); // Default: render all
  }

  // Update badges
  updateCartBadge();
  updateWishlistBadge();

  // Modal setups
  setupModals();
});

// Functions
function toggleTheme() {
  currentTheme = currentTheme === 'light' ? 'dark' : 'light';
  document.documentElement.setAttribute('data-theme', currentTheme);
  localStorage.setItem('pawmart_theme', currentTheme);
  
  const themeToggle = document.getElementById('theme-toggle');
  if (themeToggle) updateThemeIcon(themeToggle);
}

function updateThemeIcon(btn) {
  btn.innerHTML = currentTheme === 'light' 
    ? '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path></svg>'
    : '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="5"></circle><line x1="12" y1="1" x2="12" y2="3"></line><line x1="12" y1="21" x2="12" y2="23"></line><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line><line x1="1" y1="12" x2="3" y2="12"></line><line x1="21" y1="12" x2="23" y2="12"></line><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line></svg>';
}

function renderProducts(container, items) {
  container.innerHTML = '';
  items.forEach(product => {
    const isWished = wishlist.some(w => w.id === product.id);
    const card = document.createElement('div');
    card.className = 'product-card';
    card.innerHTML = `
      <img src="${product.image}" alt="${product.title}" class="product-image" loading="lazy">
      <div class="product-info">
        <div class="product-category">${product.category}</div>
        <h3 class="product-title">${product.title}</h3>
        <div class="product-price">$${product.price.toFixed(2)}</div>
        <div class="product-actions">
          <button class="btn btn-primary btn-full" onclick="addToCart(${product.id})">Add to Cart</button>
          <button class="btn-icon" onclick="toggleWishlist(${product.id})" style="color: ${isWished ? 'var(--accent)' : 'inherit'}">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="${isWished ? 'var(--accent)' : 'none'}" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path></svg>
          </button>
        </div>
      </div>
    `;
    container.appendChild(card);
  });
}

function addToCart(productId) {
  const product = products.find(p => p.id === productId);
  if (product) {
    cart.push(product);
    localStorage.setItem('pawmart_cart', JSON.stringify(cart));
    updateCartBadge();
    renderCart(); // Update cart modal if open
    // Simple toast could be added here
  }
}

function removeFromCart(index) {
  cart.splice(index, 1);
  localStorage.setItem('pawmart_cart', JSON.stringify(cart));
  updateCartBadge();
  renderCart();
}

function toggleWishlist(productId) {
  const index = wishlist.findIndex(w => w.id === productId);
  if (index > -1) {
    wishlist.splice(index, 1);
  } else {
    const product = products.find(p => p.id === productId);
    if (product) wishlist.push(product);
  }
  localStorage.setItem('pawmart_wishlist', JSON.stringify(wishlist));
  updateWishlistBadge();
  // Re-render products to update heart icon
  const productsContainer = document.getElementById('products-container');
  if (productsContainer) renderProducts(productsContainer, products);
}

function updateCartBadge() {
  const badge = document.getElementById('cart-badge');
  if (badge) {
    badge.textContent = cart.length;
    badge.style.display = cart.length > 0 ? 'block' : 'none';
  }
}

function updateWishlistBadge() {
  const badge = document.getElementById('wishlist-badge');
  if (badge) {
    badge.textContent = wishlist.length;
    badge.style.display = wishlist.length > 0 ? 'block' : 'none';
  }
}

// Modals
function setupModals() {
  const cartBtn = document.getElementById('cart-btn');
  const cartModal = document.getElementById('cart-modal');
  const closeBtns = document.querySelectorAll('.close-btn');

  if (cartBtn && cartModal) {
    cartBtn.addEventListener('click', () => {
      renderCart();
      cartModal.classList.add('active');
    });
  }

  closeBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.target.closest('.modal-overlay').classList.remove('active');
    });
  });

  // Close on outside click
  window.addEventListener('click', (e) => {
    if (e.target.classList.contains('modal-overlay')) {
      e.target.classList.remove('active');
    }
  });
}

function renderCart() {
  const cartItemsContainer = document.getElementById('cart-items');
  const cartTotalEl = document.getElementById('cart-total-amount');
  
  if (!cartItemsContainer || !cartTotalEl) return;

  cartItemsContainer.innerHTML = '';
  
  if (cart.length === 0) {
    cartItemsContainer.innerHTML = '<p>Your cart is empty.</p>';
    cartTotalEl.textContent = '$0.00';
    return;
  }

  let total = 0;
  cart.forEach((item, index) => {
    total += item.price;
    const itemEl = document.createElement('div');
    itemEl.className = 'cart-item';
    itemEl.innerHTML = `
      <img src="${item.image}" alt="${item.title}" class="cart-item-img">
      <div class="cart-item-info">
        <div class="cart-item-title">${item.title}</div>
        <div class="cart-item-price">$${item.price.toFixed(2)}</div>
      </div>
      <button class="remove-item" onclick="removeFromCart(${index})">
        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
      </button>
    `;
    cartItemsContainer.appendChild(itemEl);
  });

  cartTotalEl.textContent = `$${total.toFixed(2)}`;
}

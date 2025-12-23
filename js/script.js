// Sample product data
const products = [
    {
        id: 1,
        name: 'Wireless Headphones',
        price: 99.99,
        category: 'electronics',
        image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=250&h=200&fit=crop&crop=center',
        description: 'High-quality wireless headphones with noise cancellation, 30-hour battery life, and premium sound quality. Perfect for music lovers and professionals.',
        rating: 4.5,
        reviews: 128
    },
    {
        id: 2,
        name: 'Smart Watch',
        price: 199.99,
        category: 'electronics',
        image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=250&h=200&fit=crop&crop=center',
        description: 'Advanced smartwatch with fitness tracking, heart rate monitoring, GPS, and smartphone notifications. Stay connected and healthy.',
        rating: 4.7,
        reviews: 256
    },
    {
        id: 3,
        name: 'Cotton T-Shirt',
        price: 29.99,
        category: 'clothing',
        image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=250&h=200&fit=crop&crop=center',
        description: 'Comfortable 100% cotton t-shirt with a classic fit. Available in multiple colors. Perfect for casual wear.',
        rating: 4.2,
        reviews: 89
    },
    {
        id: 4,
        name: 'Running Shoes',
        price: 79.99,
        category: 'clothing',
        image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=250&h=200&fit=crop&crop=center',
        description: 'Lightweight running shoes with advanced cushioning and breathable mesh upper. Ideal for jogging and fitness activities.',
        rating: 4.6,
        reviews: 167
    },
    {
        id: 5,
        name: 'Garden Hose',
        price: 24.99,
        category: 'home',
        image: 'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=250&h=200&fit=crop&crop=center',
        description: 'Durable 50ft garden hose with brass connectors and kink-resistant design. Perfect for lawn care and gardening.',
        rating: 4.1,
        reviews: 73
    },
    {
        id: 6,
        name: 'Coffee Maker',
        price: 49.99,
        category: 'home',
        image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=250&h=200&fit=crop&crop=center',
        description: '12-cup programmable coffee maker with thermal carafe and auto-shutoff feature. Brew the perfect cup every morning.',
        rating: 4.4,
        reviews: 142
    },
    {
        id: 7,
        name: 'Laptop Stand',
        price: 39.99,
        category: 'electronics',
        image: 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=250&h=200&fit=crop&crop=center',
        description: 'Adjustable aluminum laptop stand with multiple height settings and cooling vents. Improve your workspace ergonomics.',
        rating: 4.3,
        reviews: 95
    },
    {
        id: 8,
        name: 'Yoga Mat',
        price: 19.99,
        category: 'home',
        image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=250&h=200&fit=crop&crop=center',
        description: 'Non-slip yoga mat with 6mm thickness and carrying strap. Perfect for yoga, pilates, and floor exercises.',
        rating: 4.5,
        reviews: 201
    },
];

let cart = [];
let filteredProducts = [...products];

// DOM elements
const productGrid = document.getElementById('product-grid');
const cartBtn = document.getElementById('cart-btn');
const cartCount = document.getElementById('cart-count');
const cartModal = document.getElementById('cart-modal');
const cartItems = document.getElementById('cart-items');
const checkoutBtn = document.getElementById('checkout-btn');
const checkoutModal = document.getElementById('checkout-modal');
const searchInput = document.getElementById('search');
const searchBtn = document.getElementById('search-btn');
const categoryFilter = document.getElementById('category-filter');
const priceFilter = document.getElementById('price-filter');
const priceValue = document.getElementById('price-value');
const checkoutForm = document.getElementById('checkout-form');

// Initialize the app
function init() {
    renderProducts();
    setupEventListeners();
}

function setupEventListeners() {
    cartBtn.addEventListener('click', openCart);
    checkoutBtn.addEventListener('click', openCheckout);
    searchBtn.addEventListener('click', searchProducts);
    searchInput.addEventListener('keyup', (e) => {
        if (e.key === 'Enter') searchProducts();
    });
    categoryFilter.addEventListener('change', filterProducts);
    priceFilter.addEventListener('input', updatePriceFilter);

    // Modal close buttons
    document.querySelectorAll('.close').forEach(closeBtn => {
        closeBtn.addEventListener('click', closeModals);
    });

    // Checkout form navigation
    document.querySelector('.next-btn').addEventListener('click', () => {
        document.getElementById('step-1').style.display = 'none';
        document.getElementById('step-2').style.display = 'block';
    });

    document.querySelector('.prev-btn').addEventListener('click', () => {
        document.getElementById('step-2').style.display = 'none';
        document.getElementById('step-1').style.display = 'block';
    });

    checkoutForm.addEventListener('submit', completePurchase);
}

function renderProducts() {
    productGrid.innerHTML = '';
    filteredProducts.forEach(product => {
        const productCard = document.createElement('div');
        productCard.className = 'product-card';
        productCard.innerHTML = `
            <img src="${product.image}" alt="${product.name}">
            <div class="product-info">
                <h3>${product.name}</h3>
                <p>Category: ${product.category}</p>
                <p class="price">$${product.price.toFixed(2)}</p>
                <button>Add to Cart</button>
            </div>
        `;

        // Add event listeners
        productCard.addEventListener('click', () => openProductModal(product.id));
        productCard.querySelector('button').addEventListener('click', (e) => {
            e.stopPropagation();
            addToCart(product.id);
        });

        productGrid.appendChild(productCard);
    });
}

function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    const existingItem = cart.find(item => item.id === productId);

    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({ ...product, quantity: 1 });
    }

    updateCartCount();
    renderCart();
}

function updateCartCount() {
    cartCount.textContent = cart.reduce((total, item) => total + item.quantity, 0);
}

function renderCart() {
    cartItems.innerHTML = '';
    if (cart.length === 0) {
        cartItems.innerHTML = '<p>Your cart is empty.</p>';
        return;
    }

    cart.forEach(item => {
        const cartItem = document.createElement('div');
        cartItem.className = 'cart-item';
        cartItem.innerHTML = `
            <span>${item.name} (x${item.quantity})</span>
            <span>$${(item.price * item.quantity).toFixed(2)}</span>
        `;
        cartItems.appendChild(cartItem);
    });
}

function openCart() {
    renderCart();
    cartModal.style.display = 'block';
}

function openCheckout() {
    if (cart.length === 0) {
        alert('Your cart is empty. Add some products first!');
        return;
    }
    cartModal.style.display = 'none';
    checkoutModal.style.display = 'block';
    renderCheckoutSummary();
}

function openProductModal(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    // Populate modal with product details
    document.getElementById('product-modal-image').src = product.image;
    document.getElementById('product-modal-image').alt = product.name;
    document.getElementById('product-modal-name').textContent = product.name;
    document.getElementById('product-modal-price').textContent = `$${product.price.toFixed(2)}`;
    document.getElementById('product-modal-description').textContent = product.description;

    // Generate star rating
    const ratingContainer = document.getElementById('product-modal-rating');
    ratingContainer.innerHTML = `
        <div class="stars">${'★'.repeat(Math.floor(product.rating))}${'☆'.repeat(5 - Math.floor(product.rating))}</div>
        <span class="rating-text">${product.rating} (${product.reviews} reviews)</span>
    `;

    // Set up button event listeners
    document.getElementById('product-add-to-cart').onclick = () => {
        addToCart(productId);
        closeModals();
    };

    document.getElementById('product-buy-now').onclick = () => {
        addToCart(productId);
        closeModals();
        openCheckout();
    };

    // Show modal
    document.getElementById('product-modal').style.display = 'block';
}

function closeModals() {
    cartModal.style.display = 'none';
    checkoutModal.style.display = 'none';
    document.getElementById('product-modal').style.display = 'none';
    document.getElementById('step-1').style.display = 'block';
    document.getElementById('step-2').style.display = 'none';
}

function searchProducts() {
    const query = searchInput.value.toLowerCase();
    filteredProducts = products.filter(product =>
        product.name.toLowerCase().includes(query)
    );
    renderProducts();
}

function filterProducts() {
    const category = categoryFilter.value;
    const maxPrice = parseFloat(priceFilter.value);

    filteredProducts = products.filter(product => {
        const categoryMatch = !category || product.category === category;
        const priceMatch = product.price <= maxPrice;
        return categoryMatch && priceMatch;
    });

    renderProducts();
}

function updatePriceFilter() {
    priceValue.textContent = `$${priceFilter.value}`;
    filterProducts();
}

function renderCheckoutSummary() {
    const checkoutSummary = document.getElementById('checkout-summary');
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const tax = total * 0.08; // 8% tax
    const shipping = total > 50 ? 0 : 5.99; // Free shipping over $50
    const grandTotal = total + tax + shipping;

    checkoutSummary.innerHTML = `
        <div class="checkout-summary">
            <h3>Order Summary</h3>
            <div class="summary-item">
                <span>Subtotal:</span>
                <span>$${total.toFixed(2)}</span>
            </div>
            <div class="summary-item">
                <span>Tax:</span>
                <span>$${tax.toFixed(2)}</span>
            </div>
            <div class="summary-item">
                <span>Shipping:</span>
                <span>${shipping === 0 ? 'Free' : '$' + shipping.toFixed(2)}</span>
            </div>
            <div class="summary-item total">
                <span>Total:</span>
                <span>$${grandTotal.toFixed(2)}</span>
            </div>
        </div>
    `;
}

function completePurchase(e) {
    e.preventDefault();

    // Basic form validation
    const inputs = checkoutForm.querySelectorAll('input[required]');
    let isValid = true;
    inputs.forEach(input => {
        if (!input.value.trim()) {
            input.style.borderColor = 'red';
            isValid = false;
        } else {
            input.style.borderColor = '#e1e5e9';
        }
    });

    if (!isValid) {
        alert('Please fill in all required fields.');
        return;
    }

    alert('Purchase completed! Thank you for shopping with us.');
    cart = [];
    updateCartCount();
    closeModals();
}

// Initialize the app when DOM is loaded
document.addEventListener('DOMContentLoaded', init);

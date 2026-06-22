// --- API Endpoints (adjust if needed) ---
const API_BASE = '/api';
const MENU_URL = `${API_BASE}/menu`;
const REVIEWS_URL = `${API_BASE}/reviews`;
const CART_URL = `${API_BASE}/cart`;
const CHECKOUT_URL = `${API_BASE}/cart/checkout`;

// --- DOM References ---
const menuContainer = document.getElementById('menu-items-container');
const cartItemsContainer = document.getElementById('cart-items');
const cartTotalSpan = document.getElementById('cart-total');
const checkoutButton = document.getElementById('checkout-button');
const reviewForm = document.getElementById('review-form');
const reviewsContainer = document.getElementById('reviews-container');

// --- Helper: Fetch with error handling ---
async function fetchJSON(url, options = {}) {
    try {
        const response = await fetch(url, {
            headers: { 'Content-Type': 'application/json' },
            ...options,
        });
        if (!response.ok) {
            const errorText = await response.text();
            throw new Error(`HTTP ${response.status}: ${errorText}`);
        }
        return await response.json();
    } catch (error) {
        console.error('API request failed:', error);
        alert('Something went wrong. Please try again later.');
        return null;
    }
}

// --- 1. Load and render menu ---
async function loadMenu() {
    const menu = await fetchJSON(MENU_URL);
    if (!menu) return;
    renderMenu(menu);
}

function renderMenu(menuItems) {
    menuContainer.innerHTML = '';
    menuItems.forEach(item => {
        const div = document.createElement('div');
        div.className = 'menu-item';
        div.dataset.id = item.id;
        // Image path: assumes images are in static/images/
        const imgSrc = item.image ? `/static/images/${item.image}` : '/static/images/default.jpg';
        div.innerHTML = `
            <img src="${imgSrc}" alt="${item.name}" class="menu-item-image" />
            <h3>${item.name}</h3>
            <p>${item.description || ''}</p>
            <p class="price">₹<span class="item-price-value">${item.price.toFixed(2)}</span></p>
            <button class="add-to-cart-btn" data-id="${item.id}">Add to Cart</button>
        `;
        menuContainer.appendChild(div);
    });

    // Attach event listeners to "Add to Cart" buttons
    document.querySelectorAll('.add-to-cart-btn').forEach(btn => {
        btn.addEventListener('click', async (e) => {
            const id = parseInt(e.target.dataset.id);
            await addToCart(id);
        });
    });
}

// --- 2. Cart operations ---
async function getCart() {
    const cart = await fetchJSON(CART_URL);
    return cart || [];
}

async function addToCart(itemId) {
    const result = await fetchJSON(CART_URL, {
        method: 'POST',
        body: JSON.stringify({ id: itemId }),
    });
    if (result) renderCart(result);
}

async function updateCartItem(itemId, quantity) {
    const result = await fetchJSON(`${CART_URL}/${itemId}`, {
        method: 'PUT',
        body: JSON.stringify({ quantity }),
    });
    if (result) renderCart(result);
}

async function removeCartItem(itemId) {
    const result = await fetchJSON(`${CART_URL}/${itemId}`, {
        method: 'DELETE',
    });
    if (result) renderCart(result);
}

async function checkout() {
    const result = await fetchJSON(CHECKOUT_URL, { method: 'POST' });
    if (result && result.success) {
        alert(`Order placed successfully! Total: ₹${cartTotalSpan.textContent}\nThank you for your purchase from DigiDish! Product will come soon.`);
        renderCart([]); // clear UI
    } else {
        alert('Checkout failed. Please try again.');
    }
}

function renderCart(cartItems) {
    cartItemsContainer.innerHTML = '';
    let total = 0;

    if (!cartItems || cartItems.length === 0) {
        cartItemsContainer.innerHTML = '<p>Your cart is empty.</p>';
        checkoutButton.disabled = true;
        cartTotalSpan.textContent = '0.00';
        return;
    }

    cartItems.forEach(item => {
        const itemTotal = item.price * item.quantity;
        total += itemTotal;

        const cartItemDiv = document.createElement('div');
        cartItemDiv.className = 'cart-item';
        cartItemDiv.innerHTML = `
            <div class="item-details">
                <p>${item.name} (₹${item.price.toFixed(2)})</p>
            </div>
            <div class="item-quantity">
                <button class="remove-from-cart" data-id="${item.id}">-</button>
                <span>${item.quantity}</span>
                <button class="add-more-to-cart" data-id="${item.id}">+</button>
            </div>
            <div class="item-price">₹${itemTotal.toFixed(2)}</div>
        `;
        cartItemsContainer.appendChild(cartItemDiv);
    });

    cartTotalSpan.textContent = total.toFixed(2);
    checkoutButton.disabled = false;

    // Attach cart adjustment events
    document.querySelectorAll('.remove-from-cart').forEach(btn => {
        btn.addEventListener('click', async (e) => {
            const id = parseInt(e.target.dataset.id);
            await removeCartItem(id);
        });
    });

    document.querySelectorAll('.add-more-to-cart').forEach(btn => {
        btn.addEventListener('click', async (e) => {
            const id = parseInt(e.target.dataset.id);
            await addToCart(id);
        });
    });
}

// --- 3. Reviews ---
async function loadReviews() {
    const reviews = await fetchJSON(REVIEWS_URL);
    if (reviews) renderReviews(reviews);
}

function renderReviews(reviews) {
    reviewsContainer.innerHTML = '';
    if (!reviews || reviews.length === 0) {
        reviewsContainer.innerHTML = '<p>No reviews yet. Be the first to leave one!</p>';
        return;
    }

    reviews.forEach(review => {
        const reviewDiv = document.createElement('div');
        reviewDiv.className = 'review-item';
        reviewDiv.innerHTML = `
            <div class="reviewer-info">
                ${review.name}
                <span class="rating">${'★'.repeat(review.rating)}${'☆'.repeat(5 - review.rating)}</span>
            </div>
            <p>"${review.text}"</p>
            <small>Reviewed on: ${review.date}</small>
        `;
        reviewsContainer.appendChild(reviewDiv);
    });
}

async function submitReview(name, text, rating) {
    const result = await fetchJSON(REVIEWS_URL, {
        method: 'POST',
        body: JSON.stringify({ name, text, rating }),
    });
    if (result) {
        await loadReviews();
        return true;
    }
    return false;
}

// --- 4. Event Listeners & Initialisation ---
document.addEventListener('DOMContentLoaded', async () => {
    await loadMenu();
    await loadReviews();

    const cart = await getCart();
    renderCart(cart);

    checkoutButton.addEventListener('click', checkout);

    reviewForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const name = document.getElementById('reviewer-name').value.trim();
        const text = document.getElementById('review-text').value.trim();
        const rating = parseInt(document.getElementById('rating').value);

        if (!name || !text) {
            alert('Please fill in all fields.');
            return;
        }

        const success = await submitReview(name, text, rating);
        if (success) {
            reviewForm.reset();
            alert('Thank you for your review! It has been submitted.');
        } else {
            alert('Failed to submit review. Please try again.');
        }
    });
});
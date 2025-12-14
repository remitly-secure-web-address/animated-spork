// js/ecommerce.js - E-commerce Logic (FIXED CURRENCY & PAYMENT)

let PAYSTACK_PUBLIC_KEY = null;
let cart = JSON.parse(localStorage.getItem('cart')) || [];

document.addEventListener('DOMContentLoaded', () => {
    updateCartBadge();
    initializeProductButtons();
    initializeCartPage();
    initializeCheckoutPage();
});

function updateCartBadge() {
    const cartCount = cart.reduce((total, item) => total + item.quantity, 0);
    const badge = document.getElementById('cartBadge');
    if (badge) {
        badge.textContent = cartCount;
        badge.style.display = cartCount > 0 ? 'block' : 'none';
    }
}

function updatePricesForCurrency() {
    const rate = window.CONVERSION_RATE || 1;
    const symbol = window.CURRENCY_SYMBOL || '$';
    
    if (typeof products !== 'undefined') {
        products.forEach(p => {
            p.price = p.priceUSD * rate;
            p.displayPrice = symbol + (p.priceUSD * rate).toFixed(2);
            p.displayPriceRaw = p.priceUSD * rate;
        });
    }
    
    // Update cart items with new currency
    cart.forEach(item => {
        const product = products.find(p => p.id === item.id);
        if (product) {
            item.price = product.price;
        }
    });
    localStorage.setItem('cart', JSON.stringify(cart));
}

document.addEventListener('DOMContentLoaded', () => {
    setTimeout(() => {
        updatePricesForCurrency();
        if (typeof updateCartDisplay === 'function') updateCartDisplay();
    }, 1000);
});

function initializeProductButtons() {
    const productButtons = document.querySelectorAll('.btn-product');
    productButtons.forEach(button => {
        button.addEventListener('click', (e) => {
            e.preventDefault();
            const productCard = button.closest('.product-card');
            const productId = productCard.dataset.productId;
            if (productId) showProductModal(productId);
        });
    });
}

function showProductModal(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;
    
    const modalHTML = `
    <div class="product-modal-overlay" id="productModal">
        <div class="product-modal">
            <button class="modal-close" onclick="closeProductModal()">
                <i class="fas fa-times"></i>
            </button>
            <div class="modal-content">
                <div class="modal-header">
                    <img src="${product.image}" 
                         alt="${product.name}" 
                         class="modal-image">
                    <div class="modal-title-section">
                        <h2>${product.name}</h2>
                            <div class="modal-meta">
                                <div class="modal-rating">
                                    <div class="stars">${'★'.repeat(Math.floor(product.rating))}${'☆'.repeat(5-Math.floor(product.rating))}</div>
                                    <span>${product.rating} (${product.reviews} reviews)</span>
                                </div>
                                ${product.badge ? `<span class="modal-badge">${product.badge}</span>` : ''}
                            </div>
                        </div>
                    </div>
                    <div class="modal-body">
                        <div class="modal-pricing">
                            <div class="modal-price">
                                <span class="current-price">${window.CURRENCY_SYMBOL || '$'}${product.price.toFixed(2)}</span>
                                ${product.originalPrice ? `
                                    <span class="original-price">${window.CURRENCY_SYMBOL || '$'}${product.originalPrice.toFixed(2)}</span>
                                    <span class="discount-badge">Save ${product.discount}%</span>
                                ` : ''}
                            </div>
                        </div>
                        <div class="modal-description">
                            <h3>Description</h3>
                            <p>${product.fullDescription}</p>
                        </div>
                        <div class="modal-features">
                            <h3>Key Features</h3>
                            <ul>${product.features.map(f => `<li><i class="fas fa-check"></i> ${f}</li>`).join('')}</ul>
                        </div>
                    </div>
                    <div class="modal-footer">
                        <button class="btn-primary btn-large" onclick="addToCart('${product.id}')">
                            <i class="fas fa-shopping-cart"></i> Add to Cart
                        </button>
                        <button class="btn-secondary btn-large" onclick="buyNow('${product.id}')">
                            <i class="fas fa-bolt"></i> Buy Now
                        </button>
                    </div>
                </div>
            </div>
        </div>
    `;
    
    document.body.insertAdjacentHTML('beforeend', modalHTML);
    document.body.style.overflow = 'hidden';
}

function closeProductModal() {
    const modal = document.getElementById('productModal');
    if (modal) {
        modal.remove();
        document.body.style.overflow = '';
    }
}

function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;
    
    const existingItem = cart.find(item => item.id === productId);
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            quantity: 1,
            image: product.icon
        });
    }
    
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartBadge();
    showNotification('Product added to cart!', 'success');
    closeProductModal();
}

function buyNow(productId) {
    addToCart(productId);
    window.location.href = '/checkout';
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartBadge();
    updateCartPage();
    showNotification('Item removed', 'info');
}

function updateCartQuantity(productId, change) {
    const item = cart.find(i => i.id === productId);
    if (item) {
        item.quantity += change;
        if (item.quantity < 1) {
            removeFromCart(productId);
            return;
        }
        localStorage.setItem('cart', JSON.stringify(cart));
        updateCartBadge();
        updateCartPage();
    }
}

function initializeCartPage() {
    if (!document.getElementById('cartContainer')) return;
    updateCartPage();
}

function updateCartPage() {
    const cartContainer = document.getElementById('cartContainer');
    const cartSummary = document.getElementById('cartSummary');
    
    if (!cartContainer) return;
    
    if (cart.length === 0) {
        cartContainer.innerHTML = `
            <div class="empty-cart">
                <i class="fas fa-shopping-cart"></i>
                <h2>Your cart is empty</h2>
                <p>Add products to get started!</p>
                <a href="/" class="btn-primary">Browse Products</a>
            </div>
        `;
        if (cartSummary) cartSummary.style.display = 'none';
        return;
    }
    
    const symbol = window.CURRENCY_SYMBOL || '$';
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const tax = subtotal * 0.075;
    const total = subtotal + tax;
    
    cartContainer.innerHTML = `
    <div class="cart-items">
        ${cart.map(item => `
            <div class="cart-item">
                <img src="${item.image}" 
                     alt="${item.name}" 
                     class="cart-item-image">
                <div class="cart-item-details">
                    <h3>${item.name}</h3>
                    <p class="cart-item-price">$${item.price}</p>
                </div>
                    <div class="cart-item-quantity">
                        <button onclick="updateCartQuantity('${item.id}', -1)"><i class="fas fa-minus"></i></button>
                        <span>${item.quantity}</span>
                        <button onclick="updateCartQuantity('${item.id}', 1)"><i class="fas fa-plus"></i></button>
                    </div>
                    <div class="cart-item-total">${symbol}${(item.price * item.quantity).toFixed(2)}</div>
                    <button class="cart-item-remove" onclick="removeFromCart('${item.id}')">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
            `).join('')}
        </div>
    `;
    
    if (cartSummary) {
        cartSummary.innerHTML = `
            <h3>Order Summary</h3>
            <div class="summary-row"><span>Subtotal:</span><span>${symbol}${subtotal.toFixed(2)}</span></div>
            <div class="summary-row"><span>Tax (7.5%):</span><span>${symbol}${tax.toFixed(2)}</span></div>
            <div class="summary-row total"><span>Total:</span><span>${symbol}${total.toFixed(2)}</span></div>
            <button class="btn-primary btn-large" onclick="proceedToCheckout()">
                Proceed to Checkout <i class="fas fa-arrow-right"></i>
            </button>
        `;
        cartSummary.style.display = 'block';
    }
}

function proceedToCheckout() {
    if (cart.length === 0) {
        showNotification('Your cart is empty', 'error');
        return;
    }
    window.location.href = '/checkout';
}

function initializeCheckoutPage() {
    const checkoutForm = document.getElementById('checkoutForm');
    if (!checkoutForm) return;
    
    displayCheckoutSummary();
    checkoutForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        await processPayment(checkoutForm);
    });
}

function displayCheckoutSummary() {
    const summaryContainer = document.getElementById('checkoutSummary');
    if (!summaryContainer) return;
    
    const symbol = window.CURRENCY_SYMBOL || '$';
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const tax = subtotal * 0.075;
    const total = subtotal + tax;
    
    summaryContainer.innerHTML = `
    <h3>Order Summary</h3>
    <div class="checkout-items">
        ${cart.map(item => `
            <div class="checkout-item">
                <img src="${item.image}" 
                     alt="${item.name}" 
                     class="checkout-item-image">
                <div class="checkout-item-info">
                    <span>${item.name} x${item.quantity}</span>
                    <span>$${(item.price * item.quantity).toFixed(2)}</span>
                </div>
            </div>
        `).join('')}
    </div>
        <div class="checkout-totals">
            <div class="summary-row"><span>Subtotal:</span><span>${symbol}${subtotal.toFixed(2)}</span></div>
            <div class="summary-row"><span>Tax:</span><span>${symbol}${tax.toFixed(2)}</span></div>
            <div class="summary-row total"><span>Total:</span><span>${symbol}${total.toFixed(2)}</span></div>
        </div>
    `;
}

async function processPayment(form) {
    const formData = new FormData(form);
    const email = formData.get('email');
    
    // Calculate amount in the user's currency
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const tax = subtotal * 0.075;
    const totalAmount = subtotal + tax;
    
    // IMPORTANT: Paystack only accepts NGN
    // If user is in USD mode, we need to convert to NGN for Paystack
    const currency = window.CURRENCY || 'NGN';
    let amountInKobo;
    
    if (currency === 'USD') {
        // Convert USD to NGN, then to kobo
        const amountInNGN = totalAmount * 1600; // USD to NGN conversion
        amountInKobo = Math.round(amountInNGN * 100); // NGN to kobo
    } else {
        // Already in NGN, just convert to kobo
        amountInKobo = Math.round(totalAmount * 100);
    }
    
    const submitBtn = form.querySelector('button[type="submit"]');
    const originalText = submitBtn.innerHTML;
    submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Processing...';
    submitBtn.disabled = true;
    
    try {
        // Load config if needed
        if (!PAYSTACK_PUBLIC_KEY) {
            console.log('Loading Paystack config...');
            const configResponse = await fetch('/.netlify/functions/get-config');
            const config = await configResponse.json();
            PAYSTACK_PUBLIC_KEY = config.paystackPublicKey;
            console.log('Config loaded - Mode:', config.mode);
        }
        
        console.log('Initializing payment:', {
            email,
            currency,
            totalAmount,
            amountInKobo,
            cart: cart.length + ' items'
        });
        
        // Initialize payment
        const response = await fetch('/.netlify/functions/initialize-payment', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                email,
                amount: amountInKobo, // Send amount in kobo (NGN smallest unit)
                cart,
                customerData: {
                    name: formData.get('name'),
                    phone: formData.get('phone')
                }
            })
        });
        
        const data = await response.json();
        console.log('Payment init response:', data);
        
        if (data.status) {
            console.log('Redirecting to Paystack...');
            window.location.href = data.data.authorization_url;
        } else {
            throw new Error(data.message || 'Payment initialization failed');
        }
    } catch (error) {
        console.error('Payment error:', error);
        showNotification('Payment failed: ' + error.message, 'error');
        submitBtn.innerHTML = originalText;
        submitBtn.disabled = false;
    }
}

function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <i class="fas fa-${type === 'success' ? 'check-circle' : type === 'error' ? 'exclamation-circle' : 'info-circle'}"></i>
        <span>${message}</span>
    `;
    document.body.appendChild(notification);
    setTimeout(() => notification.classList.add('show'), 10);
    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

window.closeProductModal = closeProductModal;
window.addToCart = addToCart;
window.buyNow = buyNow;
window.removeFromCart = removeFromCart;
window.updateCartQuantity = updateCartQuantity;
window.proceedToCheckout = proceedToCheckout;
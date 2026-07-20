// Cart Page JavaScript

// WhatsApp number (can be changed easily)
const whatsappNumber = "905XXXXXXXXX";

// Initialize cart page
document.addEventListener('DOMContentLoaded', () => {
    updateCartBadge();
    renderCart();
});

// Render cart items
function renderCart() {
    const cartContainer = document.getElementById('cartContainer');
    if (!cartContainer) return;
    
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    
    if (cart.length === 0) {
        cartContainer.innerHTML = `
            <div class="cart-empty">
                <i class="fas fa-shopping-bag"></i>
                <h2>Sepetiniz şu anda boş.</h2>
                <a href="shop.html" class="btn btn-primary">Mağazayı Keşfet</a>
            </div>
        `;
        return;
    }
    
    let cartHTML = `
        <div class="cart-table-container">
            <table class="cart-table">
                <thead>
                    <tr>
                        <th>Ürün</th>
                        <th>Fiyat</th>
                        <th>Miktar</th>
                        <th>Toplam</th>
                        <th></th>
                    </tr>
                </thead>
                <tbody>
    `;
    
    cart.forEach((item, index) => {
        const itemTotal = item.price * item.quantity;
        cartHTML += `
            <tr class="cart-item" data-index="${index}">
                <td>
                    <div class="cart-item-info">
                        <img src="${item.image}" alt="${item.name}" class="cart-item-image">
                        <div>
                            <h4>${item.name}</h4>
                            <p>Beden: ${item.size} | Renk: ${item.color}</p>
                        </div>
                    </div>
                </td>
                <td>${item.price} ₺</td>
                <td>
                    <div class="cart-quantity">
                        <button class="qty-btn-small" onclick="updateQuantity(${index}, -1)">-</button>
                        <span>${item.quantity}</span>
                        <button class="qty-btn-small" onclick="updateQuantity(${index}, 1)">+</button>
                    </div>
                </td>
                <td>${itemTotal} ₺</td>
                <td>
                    <button class="cart-remove" onclick="removeItem(${index})">
                        <i class="fas fa-trash"></i>
                    </button>
                </td>
            </tr>
        `;
    });
    
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const shipping = 49;
    const total = subtotal + shipping;
    
    cartHTML += `
                </tbody>
            </table>
        </div>
        
        <div class="cart-summary">
            <div class="summary-row">
                <span>Ara Toplam:</span>
                <span>${subtotal} ₺</span>
            </div>
            <div class="summary-row">
                <span>Kargo:</span>
                <span>${shipping} ₺</span>
            </div>
            <div class="summary-row total">
                <span>Genel Toplam:</span>
                <span>${total} ₺</span>
            </div>
            
            <button class="btn btn-primary btn-checkout" id="checkoutBtn">
                Siparişi Tamamla
            </button>
        </div>
    `;
    
    cartContainer.innerHTML = cartHTML;
    
    // Checkout button event
    const checkoutBtn = document.getElementById('checkoutBtn');
    if (checkoutBtn) {
        checkoutBtn.addEventListener('click', showCheckoutModal);
    }
}

// Update quantity
function updateQuantity(index, change) {
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    
    if (cart[index]) {
        cart[index].quantity += change;
        
        if (cart[index].quantity <= 0) {
            cart.splice(index, 1);
        }
        
        localStorage.setItem('cart', JSON.stringify(cart));
        updateCartBadge();
        renderCart();
    }
}

// Remove item
function removeItem(index) {
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    cart.splice(index, 1);
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartBadge();
    renderCart();
}

// Show checkout modal
function showCheckoutModal() {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const shipping = 49;
    const total = subtotal + shipping;
    
    let orderDetails = '*BLACK INK TATTOO SİPARİŞ*%0A%0A';
    
    cart.forEach(item => {
        orderDetails += `*${item.name}*%0A`;
        orderDetails += `Beden: ${item.size}%0A`;
        orderDetails += `Renk: ${item.color}%0A`;
        orderDetails += `Adet: ${item.quantity}%0A`;
        orderDetails += `Fiyat: ${item.price} ₺%0A%0A`;
    });
    
    orderDetails += `*Ara Toplam:* ${subtotal} ₺%0A`;
    orderDetails += `*Kargo:* ${shipping} ₺%0A`;
    orderDetails += `*Genel Toplam:* ${total} ₺%0A%0A`;
    orderDetails += `_Lütfen iletişim bilgilerinizi paylaşın._`;
    
    const modal = document.createElement('div');
    modal.className = 'checkout-modal';
    modal.innerHTML = `
        <div class="modal-content">
            <button class="modal-close" id="modalClose">
                <i class="fas fa-times"></i>
            </button>
            <h2>Sipariş Özeti</h2>
            <div class="order-summary">
                ${cart.map(item => `
                    <div class="order-item">
                        <span>${item.name} (${item.quantity}x)</span>
                        <span>${item.price * item.quantity} ₺</span>
                    </div>
                `).join('')}
                <div class="order-total">
                    <strong>Toplam: ${total} ₺</strong>
                </div>
            </div>
            <a href="https://wa.me/${whatsappNumber}?text=${orderDetails}" 
               class="btn btn-whatsapp" target="_blank">
                <i class="fab fa-whatsapp"></i> WhatsApp'tan Sipariş Ver
            </a>
        </div>
    `;
    
    document.body.appendChild(modal);
    document.body.style.overflow = 'hidden';
    
    document.getElementById('modalClose').addEventListener('click', () => {
        document.body.removeChild(modal);
        document.body.style.overflow = '';
    });
    
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            document.body.removeChild(modal);
            document.body.style.overflow = '';
        }
    });
}

// Cart badge update
function updateCartBadge() {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    const cartBadge = document.getElementById('cartBadge');
    if (cartBadge) {
        const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
        cartBadge.textContent = totalItems;
    }
}
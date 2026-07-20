// Shop Page JavaScript

// Products data
const products = [
    {
        id: 1,
        name: "Black Ink Hoodie",
        price: 499,
        oldPrice: 599,
        image: "images/products/hoodie-black.jpg",
        category: "hoodie",
        description: "Özel tasarım karanlık temalı hoodie",
        sizes: ["XS", "S", "M", "L", "XL", "XXL"],
        colors: ["Siyah", "Kırmızı", "Gri"]
    },
    {
        id: 2,
        name: "Tattoo Art T-Shirt",
        price: 299,
        oldPrice: 349,
        image: "images/products/tshirt-white.jpg",
        category: "tshirt",
        description: "Premium kalite t-shirt",
        sizes: ["XS", "S", "M", "L", "XL", "XXL"],
        colors: ["Beyaz", "Siyah"]
    },
    {
        id: 3,
        name: "Studio Sweatshirt",
        price: 399,
        oldPrice: 449,
        image: "images/products/sweatshirt-gray.jpg",
        category: "sweatshirt",
        description: "Konforlu sweatshirt",
        sizes: ["XS", "S", "M", "L", "XL", "XXL"],
        colors: ["Gri", "Siyah", "Bordo"]
    },
    {
        id: 4,
        name: "Ink Master Şapka",
        price: 199,
        oldPrice: 249,
        image: "images/products/hat-black.jpg",
        category: "accessories",
        description: "Özel tasarım şapka",
        sizes: ["Tek Özellik"],
        colors: ["Siyah", "Kırmızı"]
    },
    {
        id: 5,
        name: "Tattoo Sticker Pack",
        price: 99,
        oldPrice: 129,
        image: "images/products/stickers.jpg",
        category: "accessories",
        description: "5 adet premium sticker seti",
        sizes: ["Tek Özellik"],
        colors: ["Çeşitli"]
    },
    {
        id: 6,
        name: "Art Poster",
        price: 149,
        oldPrice: 199,
        image: "images/products/poster.jpg",
        category: "poster",
        description: "Sanatsal poster çerçekli değildir",
        sizes: ["A3", "A2", "A1"],
        colors: ["Siyah", "Beyaz"]
    },
    {
        id: 7,
        name: "Aftercare Lotion",
        price: 129,
        oldPrice: 149,
        image: "images/products/aftercare.jpg",
        category: "care",
        description: "Nemlendirici bakım kremi",
        sizes: ["50ml", "100ml"],
        colors: ["Siyah"]
    },
    {
        id: 8,
        name: "Premium Ink Set",
        price: 899,
        oldPrice: 999,
        image: "images/products/ink-set.jpg",
        category: "care",
        description: "Profesyonel dövme mürekabat seti",
        sizes: ["Tek Özellik"],
        colors: ["Siyah"]
    }
];

// DOM Elements
const productGrid = document.getElementById('productGrid');

// Initialize shop
document.addEventListener('DOMContentLoaded', () => {
    updateCartBadge();
    renderProducts();
});

// Render products
function renderProducts() {
    if (!productGrid) return;
    
    productGrid.innerHTML = '';
    
    products.forEach(product => {
        const discount = Math.round(((product.oldPrice - product.price) / product.oldPrice) * 100);
        
        const card = document.createElement('div');
        card.className = 'product-card';
        card.innerHTML = `
            <div class="product-image-wrapper">
                <img src="${product.image}" alt="${product.name}" class="product-image">
                <span class="product-badge">-${discount}%</span>
            </div>
            <div class="product-info">
                <h3 class="product-name">${product.name}</h3>
                <div class="product-pricing">
                    <span class="product-price">${product.price} ₺</span>
                    <span class="product-old-price">${product.oldPrice} ₺</span>
                </div>
                <div class="product-actions">
                    <button class="btn-add-cart" onclick="addToCart(${product.id})">
                        <i class="fas fa-shopping-bag"></i> Sepete Ekle
                    </button>
                    <a href="product.html?id=${product.id}" class="btn-view">
                        <i class="fas fa-eye"></i>
                    </a>
                </div>
            </div>
        `;
        productGrid.appendChild(card);
    });
}

// Add to cart function
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;
    
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    
    const existingItem = cart.find(item => item.id === productId);
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            image: product.image,
            quantity: 1,
            size: product.sizes[0] || 'M',
            color: product.colors[0] || 'Siyah'
        });
    }
    
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartBadge();
    
    // Show notification
    showNotification('Ürün sepete eklendi!');
}

// Show notification
function showNotification(message) {
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.textContent = message;
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.classList.add('show');
    }, 100);
    
    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 2000);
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
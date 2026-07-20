// Product Detail Page JavaScript

// Products data (same as shop.js)
const products = [
    {
        id: 1,
        name: "Black Ink Hoodie",
        price: 499,
        oldPrice: 599,
        images: [
            "images/products/hoodie-black.jpg",
            "images/products/hoodie-black-back.jpg",
            "images/products/hoodie-black-detail.jpg"
        ],
        category: "hoodie",
        description: "Özel tasarım karanlık temalı hoodie. Premium kumaştan üretilmiştir. Yumuşak kumaş yapısı ve dayanıklı baskı teknolojisiyle öne çıkar.",
        sizes: ["XS", "S", "M", "L", "XL", "XXL"],
        colors: ["Siyah", "Kırmızı", "Gri"]
    },
    {
        id: 2,
        name: "Tattoo Art T-Shirt",
        price: 299,
        oldPrice: 349,
        images: [
            "images/products/tshirt-white.jpg",
            "images/products/tshirt-white-back.jpg"
        ],
        category: "tshirt",
        description: "Premium kalite t-shirt. Özel tasarım baskısı, yumuşak kumaştan üretilmiştir.",
        sizes: ["XS", "S", "M", "L", "XL", "XXL"],
        colors: ["Beyaz", "Siyah"]
    },
    {
        id: 3,
        name: "Studio Sweatshirt",
        price: 399,
        oldPrice: 449,
        images: [
            "images/products/sweatshirt-gray.jpg",
            "images/products/sweatshirt-gray-back.jpg"
        ],
        category: "sweatshirt",
        description: "Konforlu sweatshirt. Özel tasarım kıyafet.",
        sizes: ["XS", "S", "M", "L", "XL", "XXL"],
        colors: ["Gri", "Siyah", "Bordo"]
    },
    {
        id: 4,
        name: "Ink Master Şapka",
        price: 199,
        oldPrice: 249,
        images: [
            "images/products/hat-black.jpg"
        ],
        category: "accessories",
        description: "Özel tasarım şapka. Şık ve konforlu tasarım.",
        sizes: ["Tek Özellik"],
        colors: ["Siyah", "Kırmızı"]
    },
    {
        id: 5,
        name: "Tattoo Sticker Pack",
        price: 99,
        oldPrice: 129,
        images: [
            "images/products/stickers.jpg"
        ],
        category: "accessories",
        description: "5 adet premium sticker seti. Çeşitli tasarımlar içerir.",
        sizes: ["Tek Özellik"],
        colors: ["Çeşitli"]
    },
    {
        id: 6,
        name: "Art Poster",
        price: 149,
        oldPrice: 199,
        images: [
            "images/products/poster.jpg"
        ],
        category: "poster",
        description: "Sanatsal poster çerçekli değildir. Profesyonel baskı teknolojisiyle üretilmiştir.",
        sizes: ["A3", "A2", "A1"],
        colors: ["Siyah", "Beyaz"]
    },
    {
        id: 7,
        name: "Aftercare Lotion",
        price: 129,
        oldPrice: 149,
        images: [
            "images/products/aftercare.jpg"
        ],
        category: "care",
        description: "Nemlendirici bakım kremi. Dövme bakımı için özel formül.",
        sizes: ["50ml", "100ml"],
        colors: ["Siyah"]
    },
    {
        id: 8,
        name: "Premium Ink Set",
        price: 899,
        oldPrice: 999,
        images: [
            "images/products/ink-set.jpg"
        ],
        category: "care",
        description: "Profesyonel dövme mürekabat seti. Kaliteli mürekabatlar içerir.",
        sizes: ["Tek Özellik"],
        colors: ["Siyah"]
    }
];

// DOM Elements
const productDetail = document.getElementById('productDetail');

// Initialize product page
document.addEventListener('DOMContentLoaded', () => {
    updateCartBadge();
    const urlParams = new URLSearchParams(window.location.search);
    const productId = parseInt(urlParams.get('id'));
    
    if (productId) {
        loadProductDetail(productId);
    } else {
        window.location.href = 'shop.html';
    }
});

// Load product detail
function loadProductDetail(productId) {
    const product = products.find(p => p.id === productId);
    if (!product || !productDetail) {
        window.location.href = 'shop.html';
        return;
    }
    
    const discount = Math.round(((product.oldPrice - product.price) / product.oldPrice) * 100);
    
    // Generate thumbnails
    const thumbnails = product.images.map((img, index) => 
        `<img src="${img}" alt="${product.name} ${index + 1}" class="thumbnail ${index === 0 ? 'active' : ''}" data-index="${index}">`
    ).join('');
    
    // Generate size options
    const sizeOptions = product.sizes.map((size, index) => 
        `<button class="size-option ${index === 0 ? 'active' : ''}" data-size="${size}">${size}</button>`
    ).join('');
    
    // Generate color options
    const colorOptions = product.colors.map((color, index) => 
        `<button class="color-option ${index === 0 ? 'active' : ''}" data-color="${color}" style="background-color: ${getColorCode(color)}"></button>`
    ).join('');
    
    productDetail.innerHTML = `
        <div class="product-gallery">
            <img src="${product.images[0]}" alt="${product.name}" class="main-image" id="mainImage">
            <div class="product-thumbnails">
                ${thumbnails}
            </div>
        </div>
        <div class="product-info-detail">
            <span class="product-category">${product.category}</span>
            <h1 class="product-title">${product.name}</h1>
            <div class="product-rating">
                <div class="stars">
                    <i class="fas fa-star"></i>
                    <i class="fas fa-star"></i>
                    <i class="fas fa-star"></i>
                    <i class="fas fa-star"></i>
                    <i class="fas fa-star-half-alt"></i>
                </div>
                <span>(24 değerlendirme)</span>
            </div>
            <div class="product-price-detail">
                <span class="price-current">${product.price} ₺</span>
                <span class="price-old">${product.oldPrice} ₺</span>
                <span class="price-discount">-${discount}%</span>
            </div>
            <p class="product-description">${product.description}</p>
            
            <div class="product-options">
                <div class="option-group">
                    <label>Beden:</label>
                    <div class="size-selector">
                        ${sizeOptions}
                    </div>
                </div>
                <div class="option-group">
                    <label>Renk:</label>
                    <div class="color-selector">
                        ${colorOptions}
                    </div>
                </div>
                <div class="option-group">
                    <label>Adet:</label>
                    <div class="quantity-selector">
                        <button class="qty-btn" id="qtyMinus">-</button>
                        <input type="number" id="qtyInput" value="1" min="1" max="10">
                        <button class="qty-btn" id="qtyPlus">+</button>
                    </div>
                </div>
            </div>
            
            <button class="btn btn-primary btn-add-to-cart" id="addToCartBtn">
                <i class="fas fa-shopping-bag"></i> Sepete Ekle
            </button>
        </div>
    `;
    
    setupProductEvents(product);
}

// Setup product events
function setupProductEvents(product) {
    // Thumbnail click
    const thumbnails = document.querySelectorAll('.thumbnail');
    const mainImage = document.getElementById('mainImage');
    
    thumbnails.forEach(thumb => {
        thumb.addEventListener('click', () => {
            thumbnails.forEach(t => t.classList.remove('active'));
            thumb.classList.add('active');
            mainImage.src = thumb.src;
        });
    });
    
    // Size selection
    const sizeOptions = document.querySelectorAll('.size-option');
    let selectedSize = product.sizes[0];
    
    sizeOptions.forEach(option => {
        option.addEventListener('click', () => {
            sizeOptions.forEach(o => o.classList.remove('active'));
            option.classList.add('active');
            selectedSize = option.dataset.size;
        });
    });
    
    // Color selection
    const colorOptions = document.querySelectorAll('.color-option');
    let selectedColor = product.colors[0];
    
    colorOptions.forEach(option => {
        option.addEventListener('click', () => {
            colorOptions.forEach(o => o.classList.remove('active'));
            option.classList.add('active');
            selectedColor = option.dataset.color;
        });
    });
    
    // Quantity selector
    const qtyInput = document.getElementById('qtyInput');
    const qtyMinus = document.getElementById('qtyMinus');
    const qtyPlus = document.getElementById('qtyPlus');
    
    qtyMinus.addEventListener('click', () => {
        if (qtyInput.value > 1) {
            qtyInput.value = parseInt(qtyInput.value) - 1;
        }
    });
    
    qtyPlus.addEventListener('click', () => {
        if (qtyInput.value < 10) {
            qtyInput.value = parseInt(qtyInput.value) + 1;
        }
    });
    
    // Add to cart
    const addToCartBtn = document.getElementById('addToCartBtn');
    addToCartBtn.addEventListener('click', () => {
        addToCart(product, selectedSize, selectedColor, parseInt(qtyInput.value));
    });
}

// Add to cart function
function addToCart(product, size, color, quantity) {
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    
    const existingItem = cart.find(item => 
        item.id === product.id && item.size === size && item.color === color
    );
    
    if (existingItem) {
        existingItem.quantity += quantity;
    } else {
        cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            image: product.images[0],
            quantity: quantity,
            size: size,
            color: color
        });
    }
    
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartBadge();
    showNotification('Ürün sepete eklendi!');
}

// Get color code for color options
function getColorCode(color) {
    const colors = {
        'Siyah': '#000000',
        'Kırmızı': '#ff0000',
        'Gri': '#808080',
        'Bordo': '#800000',
        'Beyaz': '#ffffff',
        'Çeşitli': '#ff6600'
    };
    return colors[color] || '#000000';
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
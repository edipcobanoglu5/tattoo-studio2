// Main JavaScript File

// Navbar scroll effect
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Hamburger menu toggle
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('navMenu');

if (hamburger && navMenu) {
    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });
}

// Close mobile menu when clicking a link
const navLinks = document.querySelectorAll('.nav-link');
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

// Cart badge update
function updateCartBadge() {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    const cartBadge = document.getElementById('cartBadge');
    if (cartBadge) {
        const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
        cartBadge.textContent = totalItems;
    }
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', () => {
    updateCartBadge();
    loadFeaturedTattoos();
});

// Featured tattoos data
const featuredTattoos = [
    {
        id: 1,
        name: "Blackwork Dragon",
        category: "Blackwork",
        image: "images/tattoos/blackwork-dragon.jpg",
        description: "Detaylı siyah çalışma"
    },
    {
        id: 2,
        name: "Realistic Portrait",
        category: "Realism",
        image: "images/tattoos/realism-portrait.jpg",
        description: "Portre motifli gerçekçi dövme"
    },
    {
        id: 3,
        name: "Minimal Geometric",
        category: "Minimal",
        image: "images/tattoos/minimal-geometric.jpg",
        description: "Minimal tasarım"
    }
];

// Load featured tattoos on homepage
function loadFeaturedTattoos() {
    const featuredGrid = document.getElementById('featuredGrid');
    if (!featuredGrid) return;
    
    featuredGrid.innerHTML = '';
    
    featuredTattoos.forEach(tattoo => {
        const card = document.createElement('div');
        card.className = 'featured-card';
        card.innerHTML = `
            <img src="${tattoo.image}" alt="${tattoo.name}" class="featured-image">
            <span class="featured-category">${tattoo.category}</span>
            <div class="featured-overlay">
                <div class="featured-info">
                    <h3>${tattoo.name}</h3>
                    <p>${tattoo.description}</p>
                    <a href="gallery.html" class="featured-btn">
                        Detayları Gör <i class="fas fa-arrow-right"></i>
                    </a>
                </div>
            </div>
        `;
        featuredGrid.appendChild(card);
    });
}
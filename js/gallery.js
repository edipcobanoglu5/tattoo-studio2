// Gallery Page JavaScript

// Gallery data
const galleryItems = [
    {
        id: 1,
        name: "Blackwork Dragon",
        category: "blackwork",
        image: "images/tattoos/blackwork-dragon.jpg",
        style: "Blackwork",
        description: "Detaylı siyah çalışma. Derinlik ve gölgelendirme teknikleriyle gerçekleştirilmiştir."
    },
    {
        id: 2,
        name: "Realistic Portrait",
        category: "realism",
        image: "images/tattoos/realism-portrait.jpg",
        style: "Realism",
        description: "Portre motifli gerçekçi dövme. Her dokunuş çıplaklık ve gerçeklik hissi verir."
    },
    {
        id: 3,
        name: "Minimal Geometric",
        category: "minimal",
        image: "images/tattoos/minimal-geometric.jpg",
        style: "Minimal",
        description: "Temiz hatlar ve geometrik formlar. Modern minimal sanat anlayışının bir yansımasıdır."
    },
    {
        id: 4,
        name: "Fine Line Rose",
        category: "fine-line",
        image: "images/tattoos/fine-line-rose.jpg",
        style: "Fine Line",
        description: "İnce detaylı gül tasarımı. Neredeyse doğayı yakalamış gibi görür."
    },
    {
        id: 5,
        name: "Japanese Koi",
        category: "japanese",
        image: "images/tattoos/japanese-koi.jpg",
        style: "Japanese",
        description: "Geleneksel Japon koi balığı. Rızâlilik ve kararlılık sembolleri taşır."
    },
    {
        id: 6,
        name: "Traditional Eagle",
        category: "traditional",
        image: "images/tattoos/traditional-eagle.jpg",
        style: "Traditional",
        description: "Klasik Amerikan tradisyonel dövme. Renkli ve güçlü tasarım."
    },
    {
        id: 7,
        name: "Blackwork Mandala",
        category: "blackwork",
        image: "images/tattoos/blackwork-mandala.jpg",
        style: "Blackwork",
        description: "Karmaşık mandala deseni. Meditatif ve spiritual bir tasarım."
    },
    {
        id: 8,
        name: "Realistic Wolf",
        category: "realism",
        image: "images/tattoos/realism-wolf.jpg",
        style: "Realism",
        description: "Bıçkın kurt portresi. Doğanın gücünü yansıtan gerçekçi çalışma."
    },
    {
        id: 9,
        name: "Minimal Wave",
        category: "minimal",
        image: "images/tattoos/minimal-wave.jpg",
        style: "Minimal",
        description: "Sade dalga formu. Sonsuzluk ve serbestlik hissi verir."
    }
];

// DOM Elements
const galleryGrid = document.getElementById('galleryGrid');
const filterButtons = document.getElementById('filterButtons');
const lightbox = document.getElementById('lightbox');
const lightboxImage = document.getElementById('lightboxImage');
const lightboxTitle = document.getElementById('lightboxTitle');
const lightboxStyle = document.getElementById('lightboxStyle');
const lightboxDescription = document.getElementById('lightboxDescription');
const lightboxClose = document.getElementById('lightboxClose');
const lightboxPrev = document.getElementById('lightboxPrev');
const lightboxNext = document.getElementById('lightboxNext');

let currentLightboxIndex = 0;

// Initialize gallery
document.addEventListener('DOMContentLoaded', () => {
    updateCartBadge();
    renderGallery(galleryItems);
    setupEventListeners();
});

// Render gallery items
function renderGallery(items) {
    if (!galleryGrid) return;
    
    galleryGrid.innerHTML = '';
    
    items.forEach((item, index) => {
        const card = document.createElement('div');
        card.className = 'gallery-card';
        card.dataset.category = item.category;
        card.dataset.index = index;
        card.innerHTML = `
            <img src="${item.image}" alt="${item.name}" class="gallery-image">
            <div class="gallery-overlay">
                <h3>${item.name}</h3>
                <span class="gallery-category">${item.style}</span>
            </div>
        `;
        galleryGrid.appendChild(card);
    });
}

// Setup event listeners
function setupEventListeners() {
    // Filter buttons
    if (filterButtons) {
        const buttons = filterButtons.querySelectorAll('.filter-btn');
        buttons.forEach(btn => {
            btn.addEventListener('click', () => {
                buttons.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                const filter = btn.dataset.filter;
                filterGallery(filter);
            });
        });
    }
    
    // Gallery card click for lightbox
    if (galleryGrid) {
        galleryGrid.addEventListener('click', (e) => {
            const card = e.target.closest('.gallery-card');
            if (card) {
                const index = parseInt(card.dataset.index);
                openLightbox(index);
            }
        });
    }
    
    // Lightbox controls
    if (lightboxClose) {
        lightboxClose.addEventListener('click', closeLightbox);
    }
    
    if (lightboxPrev) {
        lightboxPrev.addEventListener('click', () => changeLightbox(-1));
    }
    
    if (lightboxNext) {
        lightboxNext.addEventListener('click', () => changeLightbox(1));
    }
    
    // Close lightbox on overlay click
    if (lightbox) {
        lightbox.addEventListener('click', (e) => {
            if (e.target === lightbox) {
                closeLightbox();
            }
        });
    }
    
    // Keyboard controls for lightbox
    document.addEventListener('keydown', (e) => {
        if (!lightbox || !lightbox.classList.contains('active')) return;
        
        if (e.key === 'Escape') {
            closeLightbox();
        } else if (e.key === 'ArrowLeft') {
            changeLightbox(-1);
        } else if (e.key === 'ArrowRight') {
            changeLightbox(1);
        }
    });
}

// Filter gallery items
function filterGallery(filter) {
    const cards = document.querySelectorAll('.gallery-card');
    cards.forEach(card => {
        if (filter === 'all' || card.dataset.category === filter) {
            card.style.display = 'block';
        } else {
            card.style.display = 'none';
        }
    });
}

// Lightbox functions
function openLightbox(index) {
    if (!lightbox) return;
    
    currentLightboxIndex = index;
    const item = galleryItems[index];
    
    lightboxImage.src = item.image;
    lightboxTitle.textContent = item.name;
    lightboxStyle.textContent = item.style;
    lightboxDescription.textContent = item.description;
    
    lightbox.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeLightbox() {
    if (!lightbox) return;
    
    lightbox.classList.remove('active');
    document.body.style.overflow = '';
}

function changeLightbox(direction) {
    currentLightboxIndex = (currentLightboxIndex + direction + galleryItems.length) % galleryItems.length;
    openLightbox(currentLightboxIndex);
}

// Cart badge update (from main.js)
function updateCartBadge() {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    const cartBadge = document.getElementById('cartBadge');
    if (cartBadge) {
        const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
        cartBadge.textContent = totalItems;
    }
}
/* ========================================
   APP.JS - LÓGICA DE INTERACCIÓN
   ======================================== */

// ==================== ELEMENTOS DEL DOM ====================

const authModal = document.getElementById('authModal');
const openModalBtn = document.querySelector('[data-action="open-modal"]');
const closeModalBtns = document.querySelectorAll('[data-action="close-modal"]');
const authForm = document.getElementById('authForm');
const modalOverlay = document.querySelector('.modal__overlay');

const dropdownBtn = document.querySelector('.header__dropdown-btn');
const dropdownPanel = document.querySelector('.header__dropdown-panel');

const cartBadge = document.getElementById('cartBadge');
const addToCartBtns = document.querySelectorAll('[data-action="add-to-cart"]');

// ==================== ESTADO DEL CARRITO ====================

let cartCount = 0;

// ==================== MODAL - FUNCIONES ====================

function openModal() {
    authModal.removeAttribute('hidden');
    document.body.style.overflow = 'hidden';
}

function closeModal() {
    authModal.setAttribute('hidden', '');
    document.body.style.overflow = 'auto';
}

function handleModalOverlayClick(e) {
    if (e.target === modalOverlay) {
        closeModal();
    }
}

// ==================== MODAL - EVENT LISTENERS ====================

openModalBtn.addEventListener('click', openModal);

closeModalBtns.forEach(btn => {
    btn.addEventListener('click', closeModal);
});

modalOverlay.addEventListener('click', handleModalOverlayClick);

// Cerrar modal con tecla ESC
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !authModal.hasAttribute('hidden')) {
        closeModal();
    }
});

// Prevenir envío del formulario (solo estructura)
authForm.addEventListener('submit', (e) => {
    e.preventDefault();
    console.log('Formulario enviado');
    closeModal();
    authForm.reset();
});

// ==================== DROPDOWN - FUNCIONES ====================

function toggleDropdown() {
    const isHidden = dropdownPanel.hasAttribute('hidden');
    if (isHidden) {
        dropdownPanel.removeAttribute('hidden');
    } else {
        dropdownPanel.setAttribute('hidden', '');
    }
}

function closeDropdown() {
    dropdownPanel.setAttribute('hidden', '');
}

// ==================== DROPDOWN - EVENT LISTENERS ====================

dropdownBtn.addEventListener('click', toggleDropdown);

// Cerrar dropdown al hacer click en un item
const dropdownItems = document.querySelectorAll('.header__dropdown-item');
dropdownItems.forEach(item => {
    item.addEventListener('click', closeDropdown);
});

// Cerrar dropdown al hacer click fuera
document.addEventListener('click', (e) => {
    if (!dropdownBtn.contains(e.target) && !dropdownPanel.contains(e.target)) {
        closeDropdown();
    }
});

// ==================== CARRITO - FUNCIONES ====================

function incrementCart() {
    cartCount++;
    updateCartBadge();
    showCartNotification();
}

function updateCartBadge() {
    cartBadge.textContent = cartCount > 99 ? '99+' : cartCount;
}

function showCartNotification() {
    // Agregar efecto visual al badge
    cartBadge.style.transform = 'scale(1.2)';
    setTimeout(() => {
        cartBadge.style.transform = 'scale(1)';
    }, 200);
}

// ==================== CARRITO - EVENT LISTENERS ====================

addToCartBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
        e.preventDefault();
        incrementCart();
    });
});

// ==================== NAVEGACIÓN - EVENT LISTENERS ====================

const navLinks = document.querySelectorAll('.navbar__link');
navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        // Remover clase activa de todos los links
        navLinks.forEach(l => l.classList.remove('navbar__link--active'));
        // Agregar clase activa al link clickeado
        link.classList.add('navbar__link--active');
    });
});

// ==================== ANIMACIONES DE ENTRADA ====================

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, {
    threshold: 0.1
});

// Observar tarjetas de productos
const productCards = document.querySelectorAll('.product-card');
productCards.forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(20px)';
    card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(card);
});

// ==================== UTILIDADES ====================

// Agregar transiciones suaves a cambios de estilos
const styleElement = document.createElement('style');
styleElement.textContent = `
    .header__cart-badge {
        transition: transform 0.2s ease;
    }
`;
document.head.appendChild(styleElement);

// Log de inicialización
console.log('App.js cargado correctamente');

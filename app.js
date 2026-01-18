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

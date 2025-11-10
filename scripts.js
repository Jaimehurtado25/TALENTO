// ===== INICIALIZACIÓN AOS (Animate On Scroll) =====
AOS.init({
    duration: 1000,
    once: true,
    offset: 100
});

// ===== VARIABLES =====
const navMenu = document.getElementById('nav-menu');
const navToggle = document.getElementById('nav-toggle');
const navClose = document.getElementById('nav-close');
const navLinks = document.querySelectorAll('.nav__link');
const header = document.getElementById('header');
const scrollTop = document.getElementById('scroll-top');
const faqItems = document.querySelectorAll('.faq__item');
const btnInscripcion = document.getElementById('btn-inscripcion');

// ===== MENÚ MÓVIL =====
// Mostrar menú
if (navToggle) {
    navToggle.addEventListener('click', () => {
        navMenu.classList.add('show-menu');
    });
}

// Ocultar menú
if (navClose) {
    navClose.addEventListener('click', () => {
        navMenu.classList.remove('show-menu');
    });
}

// Cerrar menú al hacer clic en un enlace
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('show-menu');
    });
});

// ===== HEADER CON SCROLL =====
window.addEventListener('scroll', () => {
    // Agregar sombra al header
    if (window.scrollY >= 50) {
        header.classList.add('scroll-header');
    } else {
        header.classList.remove('scroll-header');
    }

    // Mostrar/ocultar botón scroll to top
    if (window.scrollY >= 400) {
        scrollTop.classList.add('show');
    } else {
        scrollTop.classList.remove('show');
    }
});

// ===== SCROLL TO TOP =====
scrollTop.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// ===== FAQ ACORDEÓN =====
faqItems.forEach(item => {
    const question = item.querySelector('.faq__question');
    
    question.addEventListener('click', () => {
        // Cerrar otros items abiertos
        faqItems.forEach(otherItem => {
            if (otherItem !== item && otherItem.classList.contains('active')) {
                otherItem.classList.remove('active');
            }
        });
        
        // Toggle del item actual
        item.classList.toggle('active');
    });
});

// ===== SMOOTH SCROLL PARA ENLACES INTERNOS =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        
        if (target) {
            const headerHeight = header.offsetHeight;
            const targetPosition = target.offsetTop - headerHeight;
            
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// ===== BOTÓN DE INSCRIPCIÓN =====
// Aquí puedes personalizar la acción del botón de inscripción
// Por ejemplo, redirigir a un formulario externo o abrir un modal
btnInscripcion.addEventListener('click', (e) => {
    e.preventDefault();
    
    // Opción 1: Redirigir a un formulario externo
    // window.location.href = 'https://tu-formulario-de-inscripcion.com';
    
    // Opción 2: Mostrar un alert (temporal)
    alert('¡Gracias por tu interés! Serás redirigido al formulario de inscripción.');
    
    // Opción 3: Abrir en nueva pestaña
    // window.open('https://tu-formulario-de-inscripcion.com', '_blank');
});

// ===== ANIMACIÓN DE NÚMEROS (Opcional) =====
// Función para animar números en las estadísticas si decides agregarlas
function animateValue(element, start, end, duration) {
    let startTimestamp = null;
    const step = (timestamp) => {
        if (!startTimestamp) startTimestamp = timestamp;
        const progress = Math.min((timestamp - startTimestamp) / duration, 1);
        element.textContent = Math.floor(progress * (end - start) + start);
        if (progress < 1) {
            window.requestAnimationFrame(step);
        }
    };
    window.requestAnimationFrame(step);
}

// ===== LAZY LOADING DE IMÁGENES (Opcional) =====
// Si agregas más imágenes, esta función mejora el rendimiento
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.classList.remove('lazy');
                imageObserver.unobserve(img);
            }
        });
    });

    const images = document.querySelectorAll('img[data-src]');
    images.forEach(img => imageObserver.observe(img));
}

// ===== PREVENIR COMPORTAMIENTO POR DEFECTO EN ENLACES VACÍOS =====
document.querySelectorAll('a[href="#"]').forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
    });
});

// ===== CONSOLE LOG DE BIENVENIDA =====
console.log('%c¡Bienvenido a Talento Tech Oriente!', 'color: #6B46C1; font-size: 20px; font-weight: bold;');
console.log('%cSitio desarrollado con HTML, CSS y JavaScript', 'color: #4A5568; font-size: 14px;');

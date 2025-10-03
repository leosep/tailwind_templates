// Main JavaScript for VitalCare Health Services
// Includes GSAP animations and interactive features

// Load GSAP
const script = document.createElement('script');
script.src = 'https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.2/gsap.min.js';
script.onload = initAnimations;
document.head.appendChild(script);

// GSAP Plugins
const scrollTriggerScript = document.createElement('script');
scrollTriggerScript.src = 'https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.2/ScrollTrigger.min.js';
document.head.appendChild(scrollTriggerScript);

function initAnimations() {
    // Register ScrollTrigger
    gsap.registerPlugin(ScrollTrigger);

    // Global animation settings
    gsap.set('.scroll-reveal', { autoAlpha: 0, y: 50 });

    // Animate elements on scroll
    gsap.utils.toArray('.scroll-reveal').forEach((element, index) => {
        gsap.to(element, {
            autoAlpha: 1,
            y: 0,
            duration: 0.8,
            ease: 'power2.out',
            scrollTrigger: {
                trigger: element,
                start: 'top 80%',
                end: 'bottom 20%',
                toggleActions: 'play none none reverse'
            }
        });
    });

    // Hero animations
    const heroElements = document.querySelectorAll('.hero-animate');
    if (heroElements.length > 0) {
        gsap.from('.hero-title', {
            opacity: 0,
            y: 50,
            duration: 1,
            ease: 'power3.out'
        });

        gsap.from('.hero-subtitle', {
            opacity: 0,
            y: 30,
            duration: 1,
            delay: 0.3,
            ease: 'power3.out'
        });

        gsap.from('.hero-cta', {
            opacity: 0,
            y: 20,
            duration: 0.8,
            delay: 0.6,
            ease: 'power3.out'
        });
    }

    // Card hover animations
    const cards = document.querySelectorAll('.card-hover');
    cards.forEach(card => {
        card.addEventListener('mouseenter', () => {
            gsap.to(card, {
                y: -8,
                duration: 0.3,
                ease: 'power2.out'
            });
        });

        card.addEventListener('mouseleave', () => {
            gsap.to(card, {
                y: 0,
                duration: 0.3,
                ease: 'power2.out'
            });
        });
    });

    // Button micro-interactions
    const buttons = document.querySelectorAll('.btn');
    buttons.forEach(btn => {
        btn.addEventListener('mouseenter', () => {
            gsap.to(btn, {
                scale: 1.05,
                duration: 0.2,
                ease: 'power2.out'
            });
        });

        btn.addEventListener('mouseleave', () => {
            gsap.to(btn, {
                scale: 1,
                duration: 0.2,
                ease: 'power2.out'
            });
        });
    });

    // Form field animations
    const formFields = document.querySelectorAll('input, textarea, select');
    formFields.forEach(field => {
        field.addEventListener('focus', () => {
            gsap.to(field, {
                borderColor: 'var(--primary)',
                boxShadow: '0 0 0 3px rgba(6, 182, 212, 0.1)',
                duration: 0.3
            });
        });

        field.addEventListener('blur', () => {
            gsap.to(field, {
                borderColor: 'var(--gray-300)',
                boxShadow: 'none',
                duration: 0.3
            });
        });
    });

    // Initialize page-specific animations
    initPageAnimations();
}

// Page-specific animations
function initPageAnimations() {
    const currentPage = window.location.pathname.split('/').pop();

    switch(currentPage) {
        case 'index.html':
        case '':
            initHomeAnimations();
            break;
        case 'about.html':
            initAboutAnimations();
            break;
        case 'services.html':
            initServicesAnimations();
            break;
        case 'portfolio.html':
            initPortfolioAnimations();
            break;
        case 'process.html':
            initProcessAnimations();
            break;
        case 'blog.html':
            initBlogAnimations();
            break;
        case 'contact.html':
            initContactAnimations();
            break;
    }
}

// Home page animations
function initHomeAnimations() {
    // Service cards stagger animation
    gsap.from('.service-card', {
        opacity: 0,
        y: 30,
        duration: 0.6,
        stagger: 0.1,
        ease: 'power2.out',
        scrollTrigger: {
            trigger: '.services-section',
            start: 'top 80%'
        }
    });

    // CTA button pulse
    gsap.to('.cta-pulse', {
        scale: 1.1,
        duration: 1,
        repeat: -1,
        yoyo: true,
        ease: 'power2.inOut'
    });
}

// About page animations
function initAboutAnimations() {
    // Value icons animation
    gsap.from('.value-icon', {
        scale: 0,
        rotation: 180,
        duration: 0.8,
        stagger: 0.2,
        ease: 'back.out(1.7)',
        scrollTrigger: {
            trigger: '.values-section',
            start: 'top 80%'
        }
    });

    // Team member cards
    gsap.from('.team-card', {
        opacity: 0,
        x: -50,
        duration: 0.6,
        stagger: 0.1,
        ease: 'power2.out',
        scrollTrigger: {
            trigger: '.team-section',
            start: 'top 80%'
        }
    });
}

// Services page animations
function initServicesAnimations() {
    // Service cards with different animations
    gsap.from('.service-primary', {
        opacity: 0,
        x: -100,
        duration: 0.8,
        ease: 'power3.out',
        scrollTrigger: {
            trigger: '.service-primary',
            start: 'top 80%'
        }
    });

    gsap.from('.service-secondary', {
        opacity: 0,
        x: 100,
        duration: 0.8,
        ease: 'power3.out',
        scrollTrigger: {
            trigger: '.service-secondary',
            start: 'top 80%'
        }
    });

    // Pricing animation
    gsap.from('.pricing', {
        opacity: 0,
        scale: 0.8,
        duration: 0.6,
        ease: 'back.out(1.7)',
        scrollTrigger: {
            trigger: '.pricing',
            start: 'top 80%'
        }
    });
}

// Portfolio animations
function initPortfolioAnimations() {
    // Portfolio cards with hover effects
    const portfolioCards = document.querySelectorAll('.portfolio-card');
    portfolioCards.forEach((card, index) => {
        gsap.set(card, { opacity: 0, y: 50 });

        gsap.to(card, {
            opacity: 1,
            y: 0,
            duration: 0.6,
            delay: index * 0.1,
            ease: 'power2.out',
            scrollTrigger: {
                trigger: card,
                start: 'top 85%'
            }
        });

        // Hover animation
        card.addEventListener('mouseenter', () => {
            gsap.to(card.querySelector('img'), {
                scale: 1.1,
                duration: 0.3
            });
        });

        card.addEventListener('mouseleave', () => {
            gsap.to(card.querySelector('img'), {
                scale: 1,
                duration: 0.3
            });
        });
    });
}

// Process page animations
function initProcessAnimations() {
    // Step animations
    const steps = document.querySelectorAll('.process-step');
    steps.forEach((step, index) => {
        gsap.from(step, {
            opacity: 0,
            scale: 0.5,
            duration: 0.6,
            delay: index * 0.2,
            ease: 'back.out(1.7)',
            scrollTrigger: {
                trigger: step,
                start: 'top 80%'
            }
        });
    });

    // Progress line animation
    gsap.from('.progress-line', {
        scaleX: 0,
        duration: 2,
        ease: 'power2.out',
        scrollTrigger: {
            trigger: '.process-steps',
            start: 'top 80%'
        }
    });
}

// Blog animations
function initBlogAnimations() {
    // Blog posts stagger
    gsap.from('.blog-post', {
        opacity: 0,
        y: 30,
        duration: 0.6,
        stagger: 0.1,
        ease: 'power2.out',
        scrollTrigger: {
            trigger: '.blog-grid',
            start: 'top 80%'
        }
    });
}

// Contact animations
function initContactAnimations() {
    // Contact form animation
    gsap.from('.contact-form', {
        opacity: 0,
        x: 50,
        duration: 0.8,
        ease: 'power3.out',
        scrollTrigger: {
            trigger: '.contact-form',
            start: 'top 80%'
        }
    });

    // Contact info animation
    gsap.from('.contact-info', {
        opacity: 0,
        x: -50,
        duration: 0.8,
        ease: 'power3.out',
        scrollTrigger: {
            trigger: '.contact-info',
            start: 'top 80%'
        }
    });
}

// Utility functions
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Performance optimization
window.addEventListener('load', () => {
    // Lazy load images
    const images = document.querySelectorAll('img[data-src]');
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.classList.remove('lazy');
                observer.unobserve(img);
            }
        });
    });

    images.forEach(img => imageObserver.observe(img));
});

// Accessibility enhancements
document.addEventListener('DOMContentLoaded', () => {
    // Add focus trap for modals if any
    // Skip links
    const skipLink = document.createElement('a');
    skipLink.href = '#main-content';
    skipLink.className = 'skip-link sr-only focus:not-sr-only';
    skipLink.textContent = 'Skip to main content';
    document.body.insertBefore(skipLink, document.body.firstChild);

    // Keyboard navigation enhancements
    const focusableElements = 'a[href], area[href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), button:not([disabled]), iframe, object, embed, [tabindex="0"], [contenteditable]';

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Tab') {
            document.body.classList.add('keyboard-navigation');
        }
    });

    document.addEventListener('mousedown', () => {
        document.body.classList.remove('keyboard-navigation');
    });
});
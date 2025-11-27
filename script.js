// ========================================
// PORTFOLIO OLATOUNDJI ATTALIGBO
// JavaScript - Interactions & Animations
// ========================================

// ========================================
// 1. CONFIGURATION
// ========================================

const CONFIG = {
    typingSpeed: 100,
    typingDelay: 2000,
    scrollRevealDistance: 50,
    counterSpeed: 2000,
    navbarScrollThreshold: 100
};

// ========================================
// 2. TYPING EFFECT
// ========================================

class TypingEffect {
    constructor(element, words) {
        this.element = element;
        this.words = words;
        this.wordIndex = 0;
        this.charIndex = 0;
        this.isDeleting = false;
        this.type();
    }

    type() {
        const currentWord = this.words[this.wordIndex];
        
        if (this.isDeleting) {
            this.element.textContent = currentWord.substring(0, this.charIndex - 1);
            this.charIndex--;
        } else {
            this.element.textContent = currentWord.substring(0, this.charIndex + 1);
            this.charIndex++;
        }

        let typeSpeed = this.isDeleting ? CONFIG.typingSpeed / 2 : CONFIG.typingSpeed;

        if (!this.isDeleting && this.charIndex === currentWord.length) {
            typeSpeed = CONFIG.typingDelay;
            this.isDeleting = true;
        } else if (this.isDeleting && this.charIndex === 0) {
            this.isDeleting = false;
            this.wordIndex = (this.wordIndex + 1) % this.words.length;
            typeSpeed = 500;
        }

        setTimeout(() => this.type(), typeSpeed);
    }
}

// Initialize Typing Effect
function initTypingEffect() {
    const typingElement = document.getElementById('typingEffect');
    if (typingElement) {
        const words = [
            'Sites Web Intelligents',
            'Chatbots qui Vendent',
            'Solutions IA sur Mesure'
        ];
        new TypingEffect(typingElement, words);
    }
}

// ========================================
// 3. NAVBAR SCROLL BEHAVIOR
// ========================================

function initNavbar() {
    const navbar = document.getElementById('navbar');
    const navLinks = document.querySelectorAll('.nav-link');
    const mobileToggle = document.getElementById('mobileMenuToggle');
    const navLinksContainer = document.getElementById('navLinks');

    // Scroll behavior
    let lastScroll = 0;
    
    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;

        // Add shadow on scroll
        if (currentScroll > CONFIG.navbarScrollThreshold) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }

        lastScroll = currentScroll;
    });

    // Active link on scroll
    const sections = document.querySelectorAll('section[id]');
    
    window.addEventListener('scroll', () => {
        const scrollY = window.pageYOffset + 200;

        sections.forEach(section => {
            const sectionHeight = section.offsetHeight;
            const sectionTop = section.offsetTop;
            const sectionId = section.getAttribute('id');
            
            if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${sectionId}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    });

    // Mobile menu toggle
    if (mobileToggle && navLinksContainer) {
        mobileToggle.addEventListener('click', () => {
            mobileToggle.classList.toggle('active');
            navLinksContainer.classList.toggle('active');
        });

        // Close mobile menu on link click
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                mobileToggle.classList.remove('active');
                navLinksContainer.classList.remove('active');
            });
        });

        // Close mobile menu on outside click
        document.addEventListener('click', (e) => {
            if (!navbar.contains(e.target)) {
                mobileToggle.classList.remove('active');
                navLinksContainer.classList.remove('active');
            }
        });
    }
}

// ========================================
// 4. SMOOTH SCROLL
// ========================================

function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            
            // Skip if href is just "#"
            if (href === '#') {
                e.preventDefault();
                return;
            }

            const target = document.querySelector(href);
            
            if (target) {
                e.preventDefault();
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// ========================================
// 5. SCROLL REVEAL ANIMATION
// ========================================

function initScrollReveal() {
    const revealElements = document.querySelectorAll('.reveal-on-scroll');
    
    const revealOnScroll = () => {
        const windowHeight = window.innerHeight;
        const revealPoint = 150;

        revealElements.forEach(element => {
            const elementTop = element.getBoundingClientRect().top;
            
            if (elementTop < windowHeight - revealPoint) {
                element.classList.add('visible');
            }
        });
    };

    // Initial check
    revealOnScroll();
    
    // On scroll
    window.addEventListener('scroll', revealOnScroll);
}

// ========================================
// 6. COUNTER ANIMATION
// ========================================

function initCounters() {
    const counters = document.querySelectorAll('.counter');
    const animationDuration = CONFIG.counterSpeed;
    let hasRun = false;

    const runCounters = () => {
        if (hasRun) return;
        
        const firstCounter = counters[0];
        if (!firstCounter) return;
        
        const rect = firstCounter.getBoundingClientRect();
        const isVisible = rect.top < window.innerHeight && rect.bottom >= 0;
        
        if (!isVisible) return;
        
        hasRun = true;
        
        counters.forEach(counter => {
            const target = parseInt(counter.getAttribute('data-target'));
            const duration = animationDuration;
            const step = target / (duration / 16); // 60fps
            let current = 0;

            const updateCounter = () => {
                current += step;
                if (current < target) {
                    counter.textContent = Math.floor(current);
                    requestAnimationFrame(updateCounter);
                } else {
                    counter.textContent = target;
                }
            };

            updateCounter();
        });
    };

    window.addEventListener('scroll', runCounters);
    runCounters(); // Initial check
}

// ========================================
// 7. SKILL BARS ANIMATION
// ========================================

function initSkillBars() {
    const skillBars = document.querySelectorAll('.skill-progress');
    let hasRun = false;

    const animateSkills = () => {
        if (hasRun) return;
        
        const firstSkill = skillBars[0];
        if (!firstSkill) return;
        
        const rect = firstSkill.getBoundingClientRect();
        const isVisible = rect.top < window.innerHeight - 100 && rect.bottom >= 0;
        
        if (!isVisible) return;
        
        hasRun = true;
        
        skillBars.forEach((bar, index) => {
            const progress = bar.getAttribute('data-progress');
            setTimeout(() => {
                bar.style.width = progress + '%';
            }, index * 100);
        });
    };

    window.addEventListener('scroll', animateSkills);
    animateSkills(); // Initial check
}

// ========================================
// 8. SCROLL TO TOP BUTTON
// ========================================

function initScrollToTop() {
    const scrollBtn = document.getElementById('scrollToTop');
    
    if (!scrollBtn) return;

    window.addEventListener('scroll', () => {
        if (window.pageYOffset > 500) {
            scrollBtn.classList.add('visible');
        } else {
            scrollBtn.classList.remove('visible');
        }
    });

    scrollBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

// ========================================
// 9. CONTACT FORM HANDLING
// ========================================

function initContactForm() {
    const form = document.getElementById('contactForm');
    
    if (!form) return;

    form.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        const formData = {
            name: form.name.value,
            email: form.email.value,
            service: form.service.value,
            message: form.message.value
        };

        // Here you would normally send to your backend
        // For now, we'll create a WhatsApp link with the form data
        
        const whatsappMessage = `
Bonjour Olatoundji,

Je m'appelle ${formData.name}.

Service demandé : ${formData.service}

Message :
${formData.message}

Email : ${formData.email}
        `.trim();

        const whatsappUrl = `https://wa.me/22997000000?text=${encodeURIComponent(whatsappMessage)}`;
        
        // Open WhatsApp
        window.open(whatsappUrl, '_blank');
        
        // Show success message
        showNotification('Message envoyé ! Vous allez être redirigé vers WhatsApp.', 'success');
        
        // Reset form
        form.reset();
    });
}

// ========================================
// 10. NOTIFICATION SYSTEM
// ========================================

function showNotification(message, type = 'info') {
    // Check if notification container exists, if not create it
    let container = document.getElementById('notification-container');
    
    if (!container) {
        container = document.createElement('div');
        container.id = 'notification-container';
        container.style.cssText = `
            position: fixed;
            top: 100px;
            right: 20px;
            z-index: 10000;
            display: flex;
            flex-direction: column;
            gap: 10px;
        `;
        document.body.appendChild(container);
    }

    // Create notification
    const notification = document.createElement('div');
    notification.style.cssText = `
        background: ${type === 'success' ? '#00ff88' : '#00f5ff'};
        color: #0a0a0a;
        padding: 1rem 1.5rem;
        border-radius: 12px;
        font-weight: 600;
        box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
        animation: slideInRight 0.3s ease;
        max-width: 300px;
    `;
    notification.textContent = message;

    // Add animation
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideInRight {
            from {
                transform: translateX(400px);
                opacity: 0;
            }
            to {
                transform: translateX(0);
                opacity: 1;
            }
        }
    `;
    document.head.appendChild(style);

    // Add to container
    container.appendChild(notification);

    // Remove after 5 seconds
    setTimeout(() => {
        notification.style.animation = 'slideInRight 0.3s ease reverse';
        setTimeout(() => {
            notification.remove();
        }, 300);
    }, 5000);
}

// ========================================
// 11. LAZY LOADING IMAGES
// ========================================

function initLazyLoading() {
    const images = document.querySelectorAll('img[data-src]');
    
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.removeAttribute('data-src');
                observer.unobserve(img);
            }
        });
    });

    images.forEach(img => imageObserver.observe(img));
}

// ========================================
// 12. PARTICLE BACKGROUND (Optional)
// ========================================

class ParticleBackground {
    constructor(containerId) {
        this.container = document.getElementById(containerId);
        if (!this.container) return;
        
        this.canvas = document.createElement('canvas');
        this.ctx = this.canvas.getContext('2d');
        this.particles = [];
        this.particleCount = 50;
        
        this.init();
    }

    init() {
        this.canvas.style.cssText = `
            position: absolute;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            pointer-events: none;
            opacity: 0.3;
        `;
        
        this.container.appendChild(this.canvas);
        this.resize();
        this.createParticles();
        this.animate();
        
        window.addEventListener('resize', () => this.resize());
    }

    resize() {
        this.canvas.width = this.container.offsetWidth;
        this.canvas.height = this.container.offsetHeight;
    }

    createParticles() {
        for (let i = 0; i < this.particleCount; i++) {
            this.particles.push({
                x: Math.random() * this.canvas.width,
                y: Math.random() * this.canvas.height,
                vx: (Math.random() - 0.5) * 0.5,
                vy: (Math.random() - 0.5) * 0.5,
                radius: Math.random() * 2 + 1
            });
        }
    }

    animate() {
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        
        this.particles.forEach(particle => {
            // Update position
            particle.x += particle.vx;
            particle.y += particle.vy;
            
            // Bounce off edges
            if (particle.x < 0 || particle.x > this.canvas.width) particle.vx *= -1;
            if (particle.y < 0 || particle.y > this.canvas.height) particle.vy *= -1;
            
            // Draw particle
            this.ctx.beginPath();
            this.ctx.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2);
            this.ctx.fillStyle = '#00f5ff';
            this.ctx.fill();
        });
        
        // Draw connections
        this.particles.forEach((p1, i) => {
            this.particles.slice(i + 1).forEach(p2 => {
                const dx = p1.x - p2.x;
                const dy = p1.y - p2.y;
                const distance = Math.sqrt(dx * dx + dy * dy);
                
                if (distance < 100) {
                    this.ctx.beginPath();
                    this.ctx.moveTo(p1.x, p1.y);
                    this.ctx.lineTo(p2.x, p2.y);
                    this.ctx.strokeStyle = `rgba(0, 245, 255, ${1 - distance / 100})`;
                    this.ctx.lineWidth = 0.5;
                    this.ctx.stroke();
                }
            });
        });
        
        requestAnimationFrame(() => this.animate());
    }
}

// ========================================
// 13. PERFORMANCE OPTIMIZATION
// ========================================

// Debounce function for scroll events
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

// Throttle function for high-frequency events
function throttle(func, limit) {
    let inThrottle;
    return function executedFunction(...args) {
        if (!inThrottle) {
            func.apply(this, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}

// ========================================
// 14. PRELOADER (Optional)
// ========================================

function hidePreloader() {
    const preloader = document.getElementById('preloader');
    if (preloader) {
        setTimeout(() => {
            preloader.style.opacity = '0';
            setTimeout(() => {
                preloader.style.display = 'none';
            }, 300);
        }, 500);
    }
}

// ========================================
// 15. ANALYTICS & TRACKING (Optional)
// ========================================

function trackEvent(category, action, label) {
    // Google Analytics or other tracking
    if (typeof gtag !== 'undefined') {
        gtag('event', action, {
            'event_category': category,
            'event_label': label
        });
    }
    
    console.log('Event:', category, action, label);
}

// Track CTA clicks
function initCTATracking() {
    const ctaButtons = document.querySelectorAll('.btn-primary, .btn-whatsapp');
    
    ctaButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            const buttonText = btn.textContent.trim();
            trackEvent('CTA', 'click', buttonText);
        });
    });
}

// ========================================
// 16. EASTER EGGS (Fun!)
// ========================================

function initEasterEggs() {
    let konamiCode = [];
    const konamiPattern = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];
    
    document.addEventListener('keydown', (e) => {
        konamiCode.push(e.key);
        konamiCode = konamiCode.slice(-10);
        
        if (konamiCode.join(',') === konamiPattern.join(',')) {
            activateMatrixMode();
        }
    });
}

function activateMatrixMode() {
    document.body.style.transition = 'all 1s ease';
    document.body.style.filter = 'hue-rotate(120deg)';
    showNotification('🎉 Mode Matrix activé ! Vous avez trouvé l\'Easter Egg !', 'success');
    
    setTimeout(() => {
        document.body.style.filter = '';
    }, 5000);
}

// ========================================
// 17. INITIALIZATION
// ========================================

function init() {
    console.log('%c🚀 Portfolio Olatoundji Attaligbo - Loaded!', 'color: #00f5ff; font-size: 20px; font-weight: bold;');
    console.log('%cArchitecte Web de l\'ère IA', 'color: #00ff88; font-size: 14px;');
    
    // Core features
    initTypingEffect();
    initNavbar();
    initSmoothScroll();
    initScrollReveal();
    initCounters();
    initSkillBars();
    initScrollToTop();
    initContactForm();
    initLazyLoading();
    
    // Optional features
    initCTATracking();
    initEasterEggs();
    
    // Particle background for hero (optional, can impact performance)
    // new ParticleBackground('hero');
    
    // Hide preloader if exists
    hidePreloader();
}

// ========================================
// 18. DOM READY & LOAD EVENTS
// ========================================

// DOM Content Loaded
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    init();
}

// Window Load (for images, etc.)
window.addEventListener('load', () => {
    console.log('✅ All resources loaded!');
});

// ========================================
// 19. EXPORT FOR MODULE USAGE (Optional)
// ========================================

// If you want to use as ES6 module
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        init,
        showNotification,
        trackEvent
    };
}

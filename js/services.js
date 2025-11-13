// Services Page Interactions and Animations
document.addEventListener('DOMContentLoaded', function() {
    // Service Cards Animation
    const serviceCards = document.querySelectorAll('.service-card');
    
    // Intersection Observer for service cards animation
    const serviceObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0) scale(1)';
                entry.target.style.transition = 'all 0.8s cubic-bezier(0.4, 0, 0.2, 1)';
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });

    // Initialize service cards with hidden state
    serviceCards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(50px) scale(0.9)';
        card.style.transition = 'all 0.8s cubic-bezier(0.4, 0, 0.2, 1)';
        card.style.transitionDelay = `${index * 0.15}s`;
        serviceObserver.observe(card);
    });

    // Feature Tags Animation
    const featureTags = document.querySelectorAll('.feature-tag');
    
    const featureObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateX(0)';
                entry.target.style.transition = 'all 0.5s ease';
            }
        });
    }, {
        threshold: 0.2,
        rootMargin: '0px 0px -20px 0px'
    });

    // Initialize feature tags with hidden state
    featureTags.forEach((tag, index) => {
        tag.style.opacity = '0';
        tag.style.transform = 'translateX(20px)';
        tag.style.transition = 'all 0.5s ease';
        tag.style.transitionDelay = `${index * 0.1}s`;
        featureObserver.observe(tag);
    });

    // Service Cards Hover Effects
    serviceCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            // Scale icon and add glow
            const icon = this.querySelector('.service-icon');
            if (icon) {
                icon.style.transform = 'scale(1.15) rotate(5deg)';
                icon.style.transition = 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)';
            }
            
            // Enhance feature tags
            const features = this.querySelectorAll('.feature-tag');
            features.forEach(feature => {
                feature.style.transform = 'translateY(-2px)';
                feature.style.boxShadow = '0 8px 20px rgba(0, 80, 96, 0.2)';
            });
        });

        card.addEventListener('mouseleave', function() {
            // Reset icon
            const icon = this.querySelector('.service-icon');
            if (icon) {
                icon.style.transform = 'scale(1) rotate(0)';
            }
            
            // Reset feature tags
            const features = this.querySelectorAll('.feature-tag');
            features.forEach(feature => {
                feature.style.transform = 'translateY(0)';
                feature.style.boxShadow = 'none';
            });
        });
    });

    // Feature Tags Interactive Effects
    featureTags.forEach(tag => {
        tag.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-3px) scale(1.05)';
            this.style.boxShadow = '0 10px 25px rgba(0, 80, 96, 0.3)';
        });

        tag.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
            this.style.boxShadow = 'none';
        });
    });

    // Service Cards Click Effects
    serviceCards.forEach(card => {
        card.addEventListener('click', function() {
            // Add click feedback
            this.style.transform = 'translateY(-5px) scale(0.98)';
            
            // Add ripple effect
            const ripple = document.createElement('div');
            ripple.style.cssText = `
                position: absolute;
                top: 50%;
                left: 50%;
                width: 0;
                height: 0;
                background: rgba(255, 255, 255, 0.5);
                border-radius: 50%;
                transform: translate(-50%, -50%);
                animation: ripple 0.6s ease-out;
            `;
            
            this.style.position = 'relative';
            this.style.overflow = 'hidden';
            this.appendChild(ripple);
            
            setTimeout(() => {
                this.style.transform = 'translateY(-15px) scale(1.02)';
                if (ripple.parentNode) {
                    ripple.parentNode.removeChild(ripple);
                }
            }, 600);
        });
    });

    // Process Steps Animation
    const processSteps = document.querySelectorAll('.process-step');
    
    const processObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'scale(1) translateY(0)';
                entry.target.style.transition = 'all 0.8s cubic-bezier(0.4, 0, 0.2, 1)';
                
                // Animate step number
                const stepNumber = entry.target.querySelector('.step-number');
                if (stepNumber) {
                    stepNumber.style.animation = 'bounceIn 0.8s ease';
                }
            }
        });
    }, {
        threshold: 0.2,
        rootMargin: '0px 0px -50px 0px'
    });

    // Initialize process steps with hidden state
    processSteps.forEach((step, index) => {
        step.style.opacity = '0';
        step.style.transform = 'scale(0.8) translateY(30px)';
        step.style.transition = 'all 0.8s cubic-bezier(0.4, 0, 0.2, 1)';
        step.style.transitionDelay = `${index * 0.2}s`;
        processObserver.observe(step);
    });

    // Add CSS animations dynamically
    const style = document.createElement('style');
    style.textContent = `
        @keyframes ripple {
            to {
                width: 200%;
                height: 200%;
                opacity: 0;
            }
        }
        
        @keyframes float {
            0%, 100% {
                transform: translateY(0);
            }
            50% {
                transform: translateY(-10px);
            }
        }
        
        .service-card.floating {
            animation: float 3s ease-in-out infinite;
        }
        
        /* Enhanced focus styles for accessibility */
        .service-card:focus {
            outline: 3px solid var(--accent-color);
            outline-offset: 3px;
        }
        
        .feature-tag:focus {
            outline: 2px solid var(--accent-color);
            outline-offset: 2px;
        }
    `;
    document.head.appendChild(style);

    // Service Cards Performance Optimization
    let ticking = false;

    function updateParallax() {
        const scrolled = window.pageYOffset;
        const rate = scrolled * -0.3;
        
        serviceCards.forEach((card, index) => {
            card.style.transform = `translateY(${rate * (index + 1) * 0.05}px) scale(1)`;
        });
        
        ticking = false;
    }

    function onScroll() {
        if (!ticking) {
            requestAnimationFrame(updateParallax);
            ticking = true;
        }
    }

    // Only enable parallax on large screens
    if (window.innerWidth > 768) {
        window.addEventListener('scroll', onScroll, { passive: true });
    }

    // Mobile Touch Interactions
    serviceCards.forEach(card => {
        let touchStartY;
        
        card.addEventListener('touchstart', function(e) {
            touchStartY = e.touches[0].clientY;
            this.style.transform = 'scale(0.98)';
        });

        card.addEventListener('touchend', function(e) {
            this.style.transform = '';
        });
    });

    // Service Cards Loading State
    function simulateLoading() {
        serviceCards.forEach(card => {
            card.classList.add('loading');
        });
        
        setTimeout(() => {
            serviceCards.forEach(card => {
                card.classList.remove('loading');
            });
        }, 2000);
    }

    // Initialize loading animation
    setTimeout(simulateLoading, 500);

    // Service Cards Analytics Tracking
    serviceCards.forEach(card => {
        card.addEventListener('click', function() {
            const serviceName = this.querySelector('h3').textContent;
            const serviceType = this.dataset.service;
            
            // Track service click (you can integrate with analytics here)
            console.log(`Service clicked: ${serviceName} (${serviceType})`);
            
            // Example: Send to Google Analytics
            // gtag('event', 'service_click', {
            //     'service_name': serviceName,
            //     'service_type': serviceType
            // });
        });
    });

    // Keyboard Navigation
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Tab') {
            const focusedElement = document.activeElement;
            
            if (focusedElement.classList.contains('service-card')) {
                focusedElement.style.outline = '3px solid var(--accent-color)';
                focusedElement.style.outlineOffset = '3px';
            }
            
            if (focusedElement.classList.contains('feature-tag')) {
                focusedElement.style.outline = '2px solid var(--accent-color)';
                focusedElement.style.outlineOffset = '2px';
            }
        }
    });

    // Service Cards Focus Management
    serviceCards.forEach(card => {
        card.setAttribute('tabindex', '0');
        card.setAttribute('role', 'button');
        card.setAttribute('aria-label', `تعرف على خدمة ${card.querySelector('h3').textContent}`);
        
        card.addEventListener('keydown', function(e) {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                this.click();
            }
        });
    });

    // Feature Tags Focus Management
    featureTags.forEach(tag => {
        tag.setAttribute('tabindex', '0');
        tag.setAttribute('role', 'button');
    });

    // Lazy Loading for Service Images (if added in future)
    const serviceImages = document.querySelectorAll('.service-card img');
    
    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.dataset.src;
                    img.classList.remove('lazy');
                    imageObserver.unobserve(img);
                }
            });
        });

        serviceImages.forEach(img => {
            if (img.classList.contains('lazy')) {
                imageObserver.observe(img);
            }
        });
    }

    // Service Cards Filter Functionality (for future use)
    window.filterServices = function(category) {
        serviceCards.forEach(card => {
            if (category === 'all' || card.dataset.service === category) {
                card.style.display = 'block';
                card.style.animation = 'fadeInUp 0.6s ease forwards';
            } else {
                card.style.display = 'none';
            }
        });
    };

    // Initialize service cards with enhanced attributes
    serviceCards.forEach((card, index) => {
        // Add data attributes for enhanced functionality
        card.dataset.serviceIndex = index;
        card.dataset.loaded = 'true';
    });

    // Performance Monitoring
    const observer = new PerformanceObserver((list) => {
        for (const entry of list.getEntries()) {
            if (entry.entryType === 'largest-contentful-paint') {
                console.log('LCP:', entry.startTime);
                // You can send this to your analytics
            }
        }
    });

    observer.observe({entryTypes: ['largest-contentful-paint']});
});

// Export for module usage
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        filterServices: window.filterServices
    };
}

// أضف هذا في نهاية ملف services.js للتحقق من الترجمة
document.addEventListener('DOMContentLoaded', function() {
    console.log('Current language:', window.languageManager?.currentLang);
    console.log('Translations loaded:', window.languageManager?.translations ? 'Yes' : 'No');
});
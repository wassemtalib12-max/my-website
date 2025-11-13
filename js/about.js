// About Page Interactions and Animations
document.addEventListener('DOMContentLoaded', function() {
    // Counter Animation for Stats
    const statNumbers = document.querySelectorAll('.stat-number');
    
    const counterObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const target = parseInt(entry.target.getAttribute('data-count'));
                const duration = 2000;
                const step = target / (duration / 16);
                let current = 0;
                
                const timer = setInterval(() => {
                    current += step;
                    if (current >= target) {
                        current = target;
                        clearInterval(timer);
                    }
                    entry.target.textContent = Math.floor(current);
                }, 16);
                
                counterObserver.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.5,
        rootMargin: '0px 0px -50px 0px'
    });

    statNumbers.forEach(stat => {
        counterObserver.observe(stat);
    });

    // Floating Shapes Animation
    const shapes = document.querySelectorAll('.shape');
    
    shapes.forEach((shape, index) => {
        shape.style.animationDelay = `${index * 1.5}s`;
    });

    // Timeline Animation
    const timelineItems = document.querySelectorAll('.timeline-item');
    
    const timelineObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateX(0)';
                entry.target.style.transition = 'all 0.8s cubic-bezier(0.4, 0, 0.2, 1)';
                
                // Animate timeline year
                const year = entry.target.querySelector('.timeline-year');
                if (year) {
                    year.style.animation = 'bounceIn 0.8s ease';
                }
            }
        });
    }, {
        threshold: 0.2,
        rootMargin: '0px 0px -50px 0px'
    });

    // Initialize timeline items with hidden state
    timelineItems.forEach((item, index) => {
        item.style.opacity = '0';
        item.style.transform = 'translateX(30px)';
        item.style.transition = 'all 0.8s cubic-bezier(0.4, 0, 0.2, 1)';
        item.style.transitionDelay = `${index * 0.2}s`;
        timelineObserver.observe(item);
    });

    // Values Cards Animation
    const valueCards = document.querySelectorAll('.value-card');
    
    const valuesObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0) scale(1)';
                entry.target.style.transition = 'all 0.6s cubic-bezier(0.4, 0, 0.2, 1)';
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });

    // Initialize value cards with hidden state
    valueCards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(50px) scale(0.9)';
        card.style.transition = 'all 0.6s cubic-bezier(0.4, 0, 0.2, 1)';
        card.style.transitionDelay = `${index * 0.1}s`;
        valuesObserver.observe(card);
    });

    // Team Members Animation
    const teamMembers = document.querySelectorAll('.team-member');
    
    const teamObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                entry.target.style.transition = 'all 0.8s cubic-bezier(0.4, 0, 0.2, 1)';
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });

    // Initialize team members with hidden state
    teamMembers.forEach((member, index) => {
        member.style.opacity = '0';
        member.style.transform = 'translateY(50px)';
        member.style.transition = 'all 0.8s cubic-bezier(0.4, 0, 0.2, 1)';
        member.style.transitionDelay = `${index * 0.15}s`;
        teamObserver.observe(member);
    });

    // Value Cards Hover Effects
    valueCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            const icon = this.querySelector('.value-icon');
            if (icon) {
                icon.style.transform = 'scale(1.15) rotate(5deg)';
                icon.style.boxShadow = '0 15px 30px rgba(52, 152, 219, 0.4)';
            }
        });

        card.addEventListener('mouseleave', function() {
            const icon = this.querySelector('.value-icon');
            if (icon) {
                icon.style.transform = 'scale(1) rotate(0)';
                icon.style.boxShadow = 'none';
            }
        });
    });

    // Team Members Interactive Effects
    teamMembers.forEach(member => {
        member.addEventListener('mouseenter', function() {
            const socialIcons = this.querySelector('.member-social');
            if (socialIcons) {
                socialIcons.style.opacity = '1';
                socialIcons.style.transform = 'translateY(0)';
            }
        });

        member.addEventListener('mouseleave', function() {
            const socialIcons = this.querySelector('.member-social');
            if (socialIcons) {
                socialIcons.style.opacity = '1';
                socialIcons.style.transform = 'translateY(0)';
            }
        });
    });

    // Social Icons Hover Effects
    const socialIcons = document.querySelectorAll('.member-social a');
    
    socialIcons.forEach(icon => {
        icon.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.2) translateY(-3px)';
            this.style.boxShadow = '0 8px 20px rgba(0, 0, 0, 0.3)';
        });

        icon.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1) translateY(0)';
            this.style.boxShadow = 'none';
        });
    });

    // Skill Tags Animation
    const skillTags = document.querySelectorAll('.skill-tag');
    
    const skillsObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                entry.target.style.transition = 'all 0.5s ease';
            }
        });
    }, {
        threshold: 0.2,
        rootMargin: '0px 0px -20px 0px'
    });

    // Initialize skill tags with hidden state
    skillTags.forEach((tag, index) => {
        tag.style.opacity = '0';
        tag.style.transform = 'translateY(20px)';
        tag.style.transition = 'all 0.5s ease';
        tag.style.transitionDelay = `${index * 0.1}s`;
        skillsObserver.observe(tag);
    });

    // CTA Section Animation
    const ctaSection = document.querySelector('.about-cta');
    
    const ctaObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                entry.target.style.transition = 'all 1s cubic-bezier(0.4, 0, 0.2, 1)';
            }
        });
    }, {
        threshold: 0.3
    });

    // Initialize CTA section with hidden state
    if (ctaSection) {
        ctaSection.style.opacity = '0';
        ctaSection.style.transform = 'translateY(50px)';
        ctaObserver.observe(ctaSection);
    }

    // Add CSS animations dynamically
    const style = document.createElement('style');
    style.textContent = `
        @keyframes bounceIn {
            0% {
                transform: scale(0.3);
                opacity: 0;
            }
            50% {
                transform: scale(1.05);
            }
            70% {
                transform: scale(0.9);
            }
            100% {
                transform: scale(1);
                opacity: 1;
            }
        }
        
        @keyframes ripple {
            to {
                width: 200%;
                height: 200%;
                opacity: 0;
            }
        }
        
        /* Enhanced focus styles for accessibility */
        .value-card:focus {
            outline: 3px solid var(--secondary-color);
            outline-offset: 3px;
        }
        
        .team-member:focus {
            outline: 3px solid var(--secondary-color);
            outline-offset: 3px;
        }
    `;
    document.head.appendChild(style);

    // Values Cards Click Effects
    valueCards.forEach(card => {
        card.addEventListener('click', function() {
            this.style.transform = 'translateY(-5px) scale(0.98)';
            
            const ripple = document.createElement('div');
            ripple.style.cssText = `
                position: absolute;
                top: 50%;
                left: 50%;
                width: 0;
                height: 0;
                background: rgba(52, 152, 219, 0.3);
                border-radius: 50%;
                transform: translate(-50%, -50%);
                animation: ripple 0.6s ease-out;
            `;
            
            this.style.position = 'relative';
            this.style.overflow = 'hidden';
            this.appendChild(ripple);
            
            setTimeout(() => {
                this.style.transform = 'translateY(-10px) scale(1.02)';
                if (ripple.parentNode) {
                    ripple.parentNode.removeChild(ripple);
                }
            }, 600);
        });
    });

    // Focus Management
    valueCards.forEach(card => {
        card.setAttribute('tabindex', '0');
        card.setAttribute('role', 'button');
        card.setAttribute('aria-label', `قيمة: ${card.querySelector('h3').textContent}`);
        
        card.addEventListener('keydown', function(e) {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                this.click();
            }
        });
    });

    teamMembers.forEach(member => {
        member.setAttribute('tabindex', '0');
        member.setAttribute('role', 'button');
        const memberName = member.querySelector('h3').textContent;
        const memberRole = member.querySelector('.member-role').textContent;
        member.setAttribute('aria-label', `عرض معلومات: ${memberName} - ${memberRole}`);
        
        member.addEventListener('keydown', function(e) {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                this.click();
            }
        });
    });

    console.log('About page animations loaded successfully');
});
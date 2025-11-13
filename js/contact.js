
// Contact Form Validation and Interactions
document.addEventListener('DOMContentLoaded', function() {
    const contactForm = document.getElementById('contactForm');
    const phoneInput = document.getElementById('phone');

    // Phone number formatting
    if (phoneInput) {
        phoneInput.addEventListener('input', function(e) {
            // Remove any non-digit characters
            let value = e.target.value.replace(/\D/g, '');
            
            // Limit to 9 digits
            if (value.length > 9) {
                value = value.substring(0, 9);
            }
            
            // Format the number as user types
            if (value.length > 0) {
                let formatted = value.substring(0, 1); // First digit (5)
                if (value.length > 1) {
                    formatted += ' ' + value.substring(1, 4); // Next 3 digits
                }
                if (value.length > 4) {
                    formatted += ' ' + value.substring(4, 7); // Next 3 digits
                }
                if (value.length > 7) {
                    formatted += ' ' + value.substring(7, 9); // Last 2 digits
                }
                e.target.value = formatted;
            } else {
                e.target.value = value;
            }
        });

        // Add focus effect
        phoneInput.addEventListener('focus', function() {
            this.parentElement.style.borderColor = 'var(--accent-color)';
            this.parentElement.style.boxShadow = '0 0 0 3px rgba(224, 210, 10, 0.2)';
        });

        phoneInput.addEventListener('blur', function() {
            this.parentElement.style.borderColor = 'var(--gray-light)';
            this.parentElement.style.boxShadow = 'none';
        });
    }

    // Add focus effects to all form inputs
    const formInputs = document.querySelectorAll('.form-control');
    formInputs.forEach(input => {
        input.addEventListener('focus', function() {
            this.style.borderColor = 'var(--accent-color)';
            this.style.boxShadow = '0 0 0 3px rgba(224, 210, 10, 0.2)';
        });

        input.addEventListener('blur', function() {
            this.style.borderColor = 'var(--gray-light)';
            this.style.boxShadow = 'none';
        });
    });

    // Form submission with enhanced UX
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Show loading state
            const submitBtn = this.querySelector('button[type="submit"]');
            const originalText = submitBtn.textContent;
            submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> جاري الإرسال...';
            submitBtn.disabled = true;
            
            // Basic validation
            const name = document.getElementById('name').value.trim();
            const email = document.getElementById('email').value.trim();
            const phone = document.getElementById('phone').value.replace(/\s/g, '');
            const service = document.getElementById('service').value;
            const message = document.getElementById('message').value.trim();
            
            let isValid = true;
            let errorMessage = '';

            if (!name) {
                isValid = false;
                errorMessage = window.languageManager?.translations['contact.nameError']?.[window.languageManager.currentLang] || 'يرجى إدخال الاسم الكامل';
            } else if (!email) {
                isValid = false;
                errorMessage = window.languageManager?.translations['contact.emailError']?.[window.languageManager.currentLang] || 'يرجى إدخال البريد الإلكتروني';
            } else if (!phone) {
                isValid = false;
                errorMessage = window.languageManager?.translations['contact.phoneError']?.[window.languageManager.currentLang] || 'يرجى إدخال رقم الهاتف';
            } else if (!service) {
                isValid = false;
                errorMessage = window.languageManager?.translations['contact.serviceError']?.[window.languageManager.currentLang] || 'يرجى اختيار نوع الخدمة';
            } else if (!message) {
                isValid = false;
                errorMessage = window.languageManager?.translations['contact.messageError']?.[window.languageManager.currentLang] || 'يرجى كتابة رسالتك';
            }

            const saudiPhoneRegex = /^(5[0-9]{8})$/;
            if (isValid && !saudiPhoneRegex.test(phone)) {
                isValid = false;
                errorMessage = window.languageManager?.translations['contact.phoneError']?.[window.languageManager.currentLang] || 'يرجى إدخال رقم هاتف سعودي صحيح (يبدأ بـ 5 ويحتوي على 9 أرقام)';
            }

            if (!isValid) {
                // Reset button state
                submitBtn.textContent = originalText;
                submitBtn.disabled = false;
                
                // Show error message with better UX
                showNotification(errorMessage, 'error');
                return;
            }

            // Simulate form submission (replace with actual AJAX call)
            setTimeout(() => {
                const successTitle = window.languageManager?.translations['contact.successTitle']?.[window.languageManager.currentLang] || 'تم إرسال رسالتك بنجاح!';
                const successMessage = window.languageManager?.translations['contact.successMessage']?.[window.languageManager.currentLang] || 'سنقوم بالرد عليك في أقرب وقت ممكن. شكراً لتواصلك معنا.';
                
                // Show success message
                showNotification(`${successTitle}\n${successMessage}`, 'success');
                
                // Reset form
                contactForm.reset();
                
                // Reset button
                submitBtn.innerHTML = originalText;
                submitBtn.disabled = false;
            }, 2000);
        });
    }

    // Enhanced notification system
    function showNotification(message, type = 'info') {
        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.style.cssText = `
            position: fixed;
            top: 100px;
            left: 50%;
            transform: translateX(-50%) translateY(-20px);
            background: ${type === 'error' ? '#e74c3c' : type === 'success' ? '#27ae60' : '#3498db'};
            color: white;
            padding: 20px 30px;
            border-radius: 10px;
            box-shadow: 0 10px 30px rgba(0,0,0,0.3);
            z-index: 10000;
            opacity: 0;
            transition: all 0.3s ease;
            max-width: 90%;
            text-align: center;
            font-weight: 500;
            line-height: 1.5;
        `;
        notification.textContent = message;
        
        document.body.appendChild(notification);
        
        // Animate in
        setTimeout(() => {
            notification.style.opacity = '1';
            notification.style.transform = 'translateX(-50%) translateY(0)';
        }, 100);
        
        // Remove after 5 seconds
        setTimeout(() => {
            notification.style.opacity = '0';
            notification.style.transform = 'translateX(-50%) translateY(-20px)';
            setTimeout(() => {
                if (notification.parentNode) {
                    notification.parentNode.removeChild(notification);
                }
            }, 300);
        }, 5000);
    }

    // Add animation to contact methods
    const contactMethods = document.querySelectorAll('.contact-method');
    const contactObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                entry.target.style.transition = 'all 0.6s ease';
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });

    // Initialize contact methods with hidden state
    contactMethods.forEach((method, index) => {
        method.style.opacity = '0';
        method.style.transform = 'translateY(30px)';
        method.style.transition = 'all 0.6s ease';
        method.style.transitionDelay = `${index * 0.1}s`;
        contactObserver.observe(method);
    });

    // Map interaction
    const mapContainer = document.querySelector('.map-container');
    if (mapContainer) {
        mapContainer.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.02)';
            this.style.transition = 'transform 0.3s ease';
        });

        mapContainer.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1)';
        });
    }

    console.log('Contact page interactions loaded successfully');
});

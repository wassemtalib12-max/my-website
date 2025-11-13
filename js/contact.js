// Contact Form Validation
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
    }

    // Form submission
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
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
                alert(errorMessage);
                return;
            }

            // If all validations pass
            const successTitle = window.languageManager?.translations['contact.successTitle']?.[window.languageManager.currentLang] || 'تم إرسال رسالتك بنجاح!';
            const successMessage = window.languageManager?.translations['contact.successMessage']?.[window.languageManager.currentLang] || 'سنقوم بالرد عليك في أقرب وقت ممكن. شكراً لتواصلك معنا.';
            
            alert(`${successTitle}\n${successMessage}`);
            contactForm.reset();
        });
    }
});
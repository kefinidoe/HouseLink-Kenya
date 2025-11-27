
        // --- JAVASCRIPT HELPER FUNCTIONS ---

// 1. Function to display an error message
function showError(input, message) {
    // Find the parent .form-group element
    const formGroup = input.closest('.form-group');
    if (formGroup) {
        // Find or create the error message element
        let errorElement = formGroup.querySelector('.error-message');
        if (!errorElement) {
            errorElement = document.createElement('p');
            errorElement.classList.add('error-message');
            formGroup.appendChild(errorElement);
        }
        // Add the 'error' class for CSS styling (e.g., red border)
        formGroup.classList.add('error'); 
        errorElement.textContent = message;
    }
}

// 2. Function to remove the error message
function removeError(input) {
    const formGroup = input.closest('.form-group');
    if (formGroup) {
        const errorElement = formGroup.querySelector('.error-message');
        if (errorElement) {
            errorElement.textContent = '';
        }
        // Remove the 'error' class
        formGroup.classList.remove('error');
    }
}

// 3. Function to check for valid email format
function isValidEmail(email) {
    // Standard basic email regex
    const re = /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
    return re.test(String(email).toLowerCase());
}

// --- FAQ ACCORDION LOGIC ---
function setupFaqAccordion() {
    const faqItems = document.querySelectorAll('.faq-item');

    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        const answer = item.querySelector('.faq-answer');
        const toggleIcon = item.querySelector('.faq-toggle i');

        question.addEventListener('click', () => {
            const isExpanded = item.classList.contains('active');

            // Close all other items before opening the new one (Optional: for a true accordion)
            faqItems.forEach(i => {
                if (i !== item) {
                    i.classList.remove('active');
                    i.querySelector('.faq-answer').style.maxHeight = null;
                    i.querySelector('.faq-toggle i').classList.replace('fa-minus', 'fa-plus');
                }
            });

            if (isExpanded) {
                // Collapse the current item
                item.classList.remove('active');
                answer.style.maxHeight = null;
                toggleIcon.classList.replace('fa-minus', 'fa-plus');
            } else {
                // Expand the current item
                item.classList.add('active');
                // Set maxHeight to the scrollHeight for a smooth transition
                answer.style.maxHeight = answer.scrollHeight + "px"; 
                toggleIcon.classList.replace('fa-plus', 'fa-minus');
            }
        });
    });
}

// --- INITIALIZATION ---
document.addEventListener('DOMContentLoaded', () => {
    validateContactForm(); // Initialize form validation
    setupFaqAccordion();   // Initialize FAQ toggle
});

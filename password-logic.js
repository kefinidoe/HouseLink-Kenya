/**
 * =======================================================
 * 1. Password Visibility Toggle
 * =======================================================
 */

function setupPasswordToggle() {
    const toggleButtons = document.querySelectorAll('.password-toggle');

    toggleButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Find the sibling input field immediately before the button
            const passwordInput = button.previousElementSibling;
            
            if (passwordInput && (passwordInput.type === 'password' || passwordInput.type === 'text')) {
                // Find the icon element inside the button
                const icon = button.querySelector('i');

                if (passwordInput.type === 'password') {
                    passwordInput.type = 'text';
                    // Change icon from eye (fa-eye) to slash-eye (fa-eye-slash)
                    icon.classList.remove('fa-eye');
                    icon.classList.add('fa-eye-slash');
                    button.setAttribute('aria-label', 'Hide password');
                } else {
                    passwordInput.type = 'password';
                    // Change icon back to eye
                    icon.classList.remove('fa-eye-slash');
                    icon.classList.add('fa-eye');
                    button.setAttribute('aria-label', 'Show password');
                }
            }
        });
    });
}


/**
 * =======================================================
 * 2. Password Strength Meter Logic
 * =======================================================
 */

// Define the classes based on your CSS
const STRENGTH_CLASSES = {
    0: 'weak',   // Used for < 8 characters or no complexity
    1: 'active', // Very Weak (Red in your CSS)
    2: 'medium', // Needs Improvement (Yellow in your CSS)
    3: 'strong', // Good (Green in your CSS)
    4: 'strong'  // Strong (Also Green, using 4 segments)
};

const STRENGTH_TEXTS = {
    0: 'Weak',
    1: 'Very Weak',
    2: 'Medium',
    3: 'Good',
    4: 'Excellent'
};

const TEXT_COLORS = {
    0: '#e8e8e8', 
    1: '#ff5b5b',
    2: '#ffd25f',
    3: '#41e884',
    4: '#41e884'
}


// Function to calculate password strength score
function calculateStrength(password) {
    let score = 0;
    const minLength = 8; 

    // 1. Length Check
    if (password.length >= minLength) {
        score++;
    }
    // 2. Uppercase Check
    if (/[A-Z]/.test(password)) {
        score++;
    }
    // 3. Number Check
    if (/\d/.test(password)) {
        score++;
    }
    // 4. Symbol Check
    if (/[^A-Za-z0-9]/.test(password)) {
        score++;
    }

    return Math.min(score, 4);
}


// Function to update the visual strength meter using your CSS classes
function updateStrengthMeter(passwordInput, strengthScore) {
    // Traverse up to the main form group
    const formGroup = passwordInput.closest('.form-group');
    if (!formGroup) return;

    // Find the segments and text elements relative to the form group
    const segments = formGroup.querySelectorAll('.strength-segment');
    const strengthText = formGroup.querySelector('.strength-text');
    
    if (!segments.length || !strengthText) return;

    // 1. Determine the class to apply based on score
    const strengthClass = STRENGTH_CLASSES[strengthScore] || STRENGTH_CLASSES[0];
    const strengthLabel = STRENGTH_TEXTS[strengthScore] || STRENGTH_TEXTS[0];
    const strengthColor = TEXT_COLORS[strengthScore] || TEXT_COLORS[0];

    // 2. Update the segments
    segments.forEach((segment, index) => {
        // Clear all previous strength classes
        segment.classList.remove('active', 'medium', 'strong');
        
        // Activate segments up to the score index
        if (index < strengthScore) {
            // Your CSS only defines three classes, so we apply the matching one:
            if (strengthScore === 1) {
                segment.classList.add('active'); // Red
            } else if (strengthScore === 2) {
                segment.classList.add('medium'); // Yellow
            } else if (strengthScore >= 3) {
                segment.classList.add('strong'); // Green
            }
        }
    });

    // 3. Update the strength text and color
    strengthText.textContent = strengthLabel;
    strengthText.style.color = strengthColor;
}


// Function to initialize the password strength feature
function setupPasswordStrength() {
    // Only target the NEW password field to avoid checking confirm password
    const passwordInput = document.getElementById('new-password');
    
    if (!passwordInput) return;

    passwordInput.addEventListener('input', (e) => {
        const password = e.target.value;
        const strength = calculateStrength(password);
        updateStrengthMeter(e.target, strength);
    });

    // Run once on load to initialize to 'Weak' (0) state
    updateStrengthMeter(passwordInput, 0); 
}


/**
 * =======================================================
 * 3. Initialization
 * =======================================================
 */

document.addEventListener('DOMContentLoaded', () => {
    setupPasswordToggle();
    setupPasswordStrength();
});

// --- New Function for Form Submission Validation ---

function setupFormValidation() {
    const form = document.getElementById('set-new-password-form');
    if (!form) return;

    const newPasswordInput = document.getElementById('new-password');
    const confirmPasswordInput = document.getElementById('confirm-password');
    const confirmPasswordError = document.getElementById('confirm-password-error');
    const confirmPasswordGroup = document.getElementById('confirm-password-group');

    form.addEventListener('submit', (e) => {
        // Prevent default form submission
        e.preventDefault(); 
        
        // Reset previous errors
        confirmPasswordError.textContent = '';
        confirmPasswordGroup.classList.remove('error');

        // Check if passwords match
        if (newPasswordInput.value !== confirmPasswordInput.value) {
            // Passwords DO NOT match: Show error
            confirmPasswordGroup.classList.add('error');
            confirmPasswordError.textContent = 'Passwords do not match.';
            
            // Set focus to the confirming field for easy correction
            confirmPasswordInput.focus();
            
            // Validation failed, do not submit
            return false; 
        }

        // Check for empty fields (though 'required' attribute handles this too)
        if (newPasswordInput.value.length === 0 || confirmPasswordInput.value.length === 0) {
             // Let the browser handle the 'required' attribute failure
             return true; 
        }

        // Validation passed:
        alert('Password successfully updated (In a real application, form submission logic would go here).');
        // In a real scenario, you would call: form.submit();
    });
    
    // Optional: Clear error message immediately if user starts typing again
    confirmPasswordInput.addEventListener('input', () => {
         if (confirmPasswordInput.value === newPasswordInput.value) {
            confirmPasswordGroup.classList.remove('error');
            confirmPasswordError.textContent = '';
        }
    });
}


// --- Update the Initialization Block ---

document.addEventListener('DOMContentLoaded', () => {
    setupPasswordToggle();
    setupPasswordStrength();
    // CALL THE NEW VALIDATION FUNCTION HERE
    setupFormValidation(); 
});
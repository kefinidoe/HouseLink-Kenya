// HouseLink Kenya - Main JavaScript

/**
 * --- UTILITY FUNCTIONS (Defined globally for reuse) ---
 */

// Helper functions for displaying form errors (used by validateContactForm)
function showError(input, message) {
    const formControl = input.parentElement;
    const errorMessage = formControl.querySelector('.error-message') || document.createElement('div');
    
    errorMessage.className = 'error-message';
    errorMessage.textContent = message;
    
    if (!formControl.querySelector('.error-message')) {
        formControl.appendChild(errorMessage);
    }
    
    // Ensure the parent element is correctly classed for styling
    formControl.classList.add('form-control', 'error');
}

function removeError(input) {
    const formControl = input.parentElement;
    const errorMessage = formControl.querySelector('.error-message');
    
    if (errorMessage) {
        formControl.removeChild(errorMessage);
    }
    
    // Clean up the parent element classes
    formControl.classList.remove('error');
    formControl.classList.add('form-control');
}

function isValidEmail(email) {
    const re = /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
    return re.test(String(email).toLowerCase());
}

// Search and Filter Functionality (Used in listings.html)
function initializeFilters() {
    const priceRange = document.getElementById('price-range');
    const priceOutput = document.getElementById('price-output');
    
    if (priceRange && priceOutput) {
        priceRange.addEventListener('input', function() {
            const value = this.value;
            const max = parseInt(this.max);
            
            // Update the price output text
            if (value == max) {
                priceOutput.textContent = `Ksh ${value}+`;
            } else {
                priceOutput.textContent = `Ksh ${value}`;
            }
        });
    }
    
    
    // Filter toggle for mobile
    const filterToggle = document.getElementById('filter-toggle');
    const filterSidebar = document.querySelector('.filter-sidebar');
    
    if (filterToggle && filterSidebar) {
        filterToggle.addEventListener('click', function() {
            filterSidebar.classList.toggle('active');
        });
    }
    
    // Apply filters
    const applyFilterBtn = document.getElementById('apply-filter');
    if (applyFilterBtn) {
        applyFilterBtn.addEventListener('click', function() {
            const filterForm = document.querySelector('.filter-form');
            if (filterForm) {
                filterForm.submit();
            }
        });
    }
}

// Listing image gallery (Used on listing-details.html)
function initializeGallery() {
    const mainImage = document.querySelector('.listing-main-image img');
    const thumbnails = document.querySelectorAll('.listing-thumbnail');
    
    if (mainImage && thumbnails.length > 0) {
        thumbnails.forEach(thumb => {
            thumb.addEventListener('click', function() {
                // Update main image src
                mainImage.src = this.getAttribute('data-src');
                
                // Update active thumbnail
                thumbnails.forEach(t => t.classList.remove('active'));
                this.classList.add('active');
            });
        });
    }
}

/**
 * Validates the Login form fields before submission.
 * The 'email' field is checked for EITHER valid email OR valid Kenyan phone number format.
 */
function validateLoginForm() {
    const form = document.getElementById('login-form');
    
    // Regex for basic Kenyan phone number (starts with 07 or +2547, followed by 8 digits)
    const phoneRegex = /^(0|(\+254))?7\d{8}$/; 
    
    if (form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            
            let valid = true;
            
            // --- 1. Get Elements ---
            const identifierInput = document.getElementById('email'); // Still using ID 'email' for the input
            const password = document.getElementById('password');
            
            // --- 2. Identifier (Email or Phone) Check ---
            if (identifierInput) {
                const identifierValue = identifierInput.value.trim();
                
                if (identifierValue === '') {
                    showError(identifierInput, 'Email or Phone Number is required');
                    valid = false;
                } else {
                    // Check if it's a valid email OR a valid phone number
                    const isEmail = isValidEmail(identifierValue);
                    const isPhone = phoneRegex.test(identifierValue);
                    
                    if (!isEmail && !isPhone) {
                        showError(identifierInput, 'Please enter a valid email address or Kenyan phone number');
                        valid = false;
                    } else {
                        removeError(identifierInput);
                    }
                }
            }
            
            // --- 3. Password Check (Simple presence check for login) ---
            if (password) {
                if (password.value.trim() === '') {
                    showError(password, 'Password is required');
                    valid = false;
                } else {
                    removeError(password);
                }
            }
            
            // --- 4. Final Action ---
            if (valid) {
                // If all checks pass, proceed with submission (e.g., via fetch or native submit)
                alert('Login form successfully validated client-side. Ready to authenticate!');
                // form.submit(); 
            }
        });
    }
}
/**
 * Validates the Signup form fields before submission.
 */
function validateSignupForm() {
    const form = document.getElementById('signup-form');
    
    if (form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            
            let valid = true;
            
            // --- 1. Get Elements ---
            const firstName = document.getElementById('first-name');
            const lastName = document.getElementById('last-name');
            const email = document.getElementById('email');
            const phone = document.getElementById('phone');
            const password = document.getElementById('password');
            const accountType = document.getElementById('account-type');
            const terms = document.querySelector('input[name="terms"]');
            
            // Helper for required text fields
            const checkRequired = (input, name) => {
                if (input && input.value.trim() === '') {
                    showError(input, `${name} is required`);
                    valid = false;
                } else if (input) {
                    removeError(input);
                }
            };
            
            // --- 2. Run Basic Checks ---
            checkRequired(firstName, 'First Name');
            checkRequired(lastName, 'Last Name');
            checkRequired(password, 'Password');
            
            // --- 3. Email Check ---
            if (email) {
                if (email.value.trim() === '') {
                    showError(email, 'Email is required');
                    valid = false;
                } else if (!isValidEmail(email.value)) {
                    showError(email, 'Please enter a valid email address');
                    valid = false;
                } else {
                    removeError(email);
                }
            }
            
            // --- 4. Phone Number Check (Kenya format: 07xxxxxxx or +254xxxxxxx) ---
            const phoneRegex = /^(0|(\+254))?7\d{8}$/;
            if (phone) {
                if (phone.value.trim() === '') {
                    showError(phone, 'Phone number is required');
                    valid = false;
                } else if (!phoneRegex.test(phone.value.trim())) {
                    showError(phone, 'Enter a valid Kenyan phone number (e.g., 0712345678)');
                    valid = false;
                } else {
                    removeError(phone);
                }
            }


            // --- 5. Password Check ---
            if (password) {
                const strengthScore = calculatePasswordStrength(password.value);
                
                if (password.value.trim() === '') {
                    showError(password, 'Password is required');
                    valid = false;
                } 
                // NEW CHECK: Check the score returned by the strength function
                else if (strengthScore === 0) {
                    showError(password, 'Password must be at least 8 characters long.');
                    valid = false;
                } 
                // OPTIONAL: Enforce the 'mixed digit' requirement as a minimum passing score
                else if (strengthScore < 3) {
                     // Requires: Length + Mixed Case + Digit (Score 3)
                     showError(password, 'Password must contain at least 8 characters, upper/lower case letters, and a number.');
                     valid = false;
                }
                else {
                    removeError(password);
                }
            }

            
            // --- 5. Account Type Select Check ---
            if (accountType && accountType.value === '') {
                showError(accountType, 'Please select an account type');
                valid = false;
            } else if (accountType) {
                removeError(accountType);
            }
            
            // --- 6. Terms Check ---
            if (terms && !terms.checked) {
                const termsGroup = terms.closest('.form-group');
                showError(termsGroup, 'You must agree to the Terms and Privacy Policy');
                valid = false;
            } else if (terms) {
                const termsGroup = terms.closest('.form-group');
                removeError(termsGroup.querySelector('input')); // Pass the input to target the parent
            }
            
            // --- 7. Final Action ---
            if (valid) {
                // Here, you would typically use fetch() or XMLHttpRequest 
                // to send the data to your server.
                alert('Form successfully validated client-side. Ready to submit to server!');
                // form.submit(); // Uncomment this line if you want native submission
            }
        });
    }
}

// Contact form validation (Used on contact.html)
function validateContactForm() {
    const form = document.getElementById('contact-form');
    
    if (form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            
            let valid = true;
            const name = document.getElementById('name');
            const email = document.getElementById('email');
            const message = document.getElementById('message');
            
            // Basic validation checks
            if (name && name.value.trim() === '') {
                showError(name, 'Name is required');
                valid = false;
            } else if (name) {
                removeError(name);
            }
            
            if (email && email.value.trim() === '') {
                showError(email, 'Email is required');
                valid = false;
            } else if (email && !isValidEmail(email.value)) {
                showError(email, 'Please enter a valid email');
                valid = false;
            } else if (email) {
                removeError(email);
            }
            
            if (message && message.value.trim() === '') {
                showError(message, 'Message is required');
                valid = false;
            } else if (message) {
                removeError(message);
            }
            
            if (valid) {
                // SUCCESS action: Replace form with success message
                form.innerHTML = '<div class="success-message">Thank you for your message! We will get back to you soon.</div>';
            }
        });
    }
}

/**
 * Validates the New Password form (Step 2: Password Setting).
 * Enforces strength rules and ensures the passwords match.
 */
function validateNewPasswordForm() {
    // Assuming the form used for setting the new password has the ID 'set-new-password-form'
    const form = document.getElementById('set-new-password-form'); 
    
    if (form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            
            let valid = true;
            
            // --- 1. Get Elements ---
            const newPassword = document.getElementById('new-password');
            const confirmPassword = document.getElementById('confirm-password');
            
            // --- 2. New Password Check (Requires strength check) ---
            if (newPassword) {
                const passwordValue = newPassword.value.trim();
                const strengthScore = calculatePasswordStrength(passwordValue); // Reuse existing strength logic
                
                if (passwordValue === '') {
                    showError(newPassword, 'New Password is required');
                    valid = false;
                } 
                // Check if it fails the minimum requirements (score 0 means < 8 characters)
                else if (strengthScore === 0) {
                    showError(newPassword, 'Password must be at least 8 characters long.');
                    valid = false;
                }
                // Check if it meets the desired minimum complexity (e.g., score < 3)
                else if (strengthScore < 3) {
                    showError(newPassword, 'Password must contain at least 8 characters, upper/lower case letters, and a number.');
                    valid = false;
                }
                else {
                    removeError(newPassword);
                }
            }
            
            // --- 3. Confirm Password Check ---
            if (confirmPassword) {
                if (confirmPassword.value.trim() === '') {
                    showError(confirmPassword, 'Please confirm your new password');
                    valid = false;
                } else {
                    removeError(confirmPassword);
                }
            }
            
            // --- 4. Matching Check (Only run if both fields are valid so far) ---
            if (newPassword && confirmPassword && valid) {
                if (newPassword.value !== confirmPassword.value) {
                    showError(confirmPassword, 'Passwords do not match');
                    valid = false;
                } else {
                    // Remove error if matching, ensuring it overrides any previous non-matching error
                    removeError(confirmPassword);
                }
            }
            
            // --- 5. Final Action ---
            if (valid) {
                // SUCCESS: Proceed with submission to the server
                form.innerHTML = '<div class="success-message">Your password has been successfully updated! You can now log in.</div>';
                // In a real application, you would now use fetch() to send the new password, along with the token/identifier, to the server.
            }
        });
    }
}

// --- NEW FUNCTION: Apply URL filters and client-side filtering (Used in listings.html) ---
/**
 * Function to read URL query parameters, populate the filter form,
 * and filter the visible static listings based on the search criteria.
 */
function applyFiltersFromURL() {
    const urlParams = new URLSearchParams(window.location.search);
    const filterForm = document.querySelector('.filter-form');
    const allListings = document.querySelectorAll('.listing-card');
    const resultsMetaElement = document.querySelector('.results-meta p strong');
    
    // --- 1. Prepare Filter Criteria ---
    const locationQuery = urlParams.get('location') ? urlParams.get('location').toLowerCase().trim() : '';
    const typeQuery = urlParams.get('house-type') || '';
    const priceQuery = urlParams.get('price-range') || '';

    // --- 2. Populate Form Fields & Update Heading ---
    
    if (filterForm) {
        // Location input
        const locationInput = filterForm.querySelector('input[name="location"]');
        if (locationInput && locationQuery) {
            locationInput.value = locationQuery;
        }
        
        // House Type select
        const typeSelect = filterForm.querySelector('select[name="house-type"]');
        if (typeSelect && typeQuery) {
            typeSelect.value = typeQuery;
        }
        
        // Price Range select
        const priceSelect = filterForm.querySelector('select[name="price-range"]');
        if (priceSelect && priceQuery) {
            priceSelect.value = priceQuery;
        }
    }
    
    // Update the results header text
    let resultsText = 'Showing popular listings near universities and CBDs';
    if (locationQuery) {
        resultsText = `Showing results matching "${locationQuery}"`;
    }
    if (resultsMetaElement) {
        resultsMetaElement.textContent = resultsText;
    }

    // --- 3. Filter the Listings ---
    let matchingCount = 0;

    allListings.forEach(card => {
        // Get the card's data attributes
        const cardLocation = card.getAttribute('data-location') || '';
        const cardType = card.getAttribute('data-type') || '';
        const cardPriceRange = card.getAttribute('data-price-range') || '';
        
        let matchesLocation = true;
        let matchesType = true;
        let matchesPrice = true;
        
        // Match Location (Fuzzy matching using includes)
        if (locationQuery) {
            matchesLocation = cardLocation.includes(locationQuery);
        }
        
        // Match House Type
        if (typeQuery) {
            matchesType = cardType === typeQuery;
        }
        
        // Match Price Range
        if (priceQuery) {
            // Note: This assumes the price range value is exactly '0-10000', '20000-30000', etc.
            matchesPrice = cardPriceRange === priceQuery;
        }

        // Apply visibility
        if (matchesLocation && matchesType && matchesPrice) {
            card.style.display = 'block'; // Show card
            matchingCount++;
        } else {
            card.style.display = 'none'; // Hide card
        }
    });

    // Optional: Display a "No Results" message
    const listingsGrid = document.querySelector('.listings-grid');
    let noResultsMessage = document.getElementById('no-results-message');
    
    if (matchingCount === 0) {
        if (!noResultsMessage && listingsGrid) {
            noResultsMessage = document.createElement('p');
            noResultsMessage.id = 'no-results-message';
            noResultsMessage.innerHTML = 'Sorry, no listings matched your search criteria. <a href="listings.html">Clear filters</a>.';
            listingsGrid.parentNode.appendChild(noResultsMessage);
        } else if (noResultsMessage) {
            noResultsMessage.style.display = 'block';
        }
    } else if (noResultsMessage) {
        noResultsMessage.style.display = 'none';
    }
}

// Placeholder for the testimonial slider function, which is called later
function setupTestimonialSlider() {
    // Logic for setting up the testimonial slider goes here
    // For now, this is an empty placeholder to prevent errors
}
// --- START OF NEW PASSWORD STRENGTH CODE ---

/**
 /**
 * Calculates a score (0-4) based on password complexity.
 * Enforces a minimum length of 8 characters.
 * @param {string} password The user's input password.
 * @returns {number} The strength score (0 = fails minimum requirements).
 */
function calculatePasswordStrength(password) {
    let score = 0;
    
    // REQUIREMENT: Must be at least 8 characters long
    if (password.length < 8) {
        return 0; // Immediately return 0 if too short
    }
    
    // If it passes length, we start scoring from 1 (instead of 0)
    score = 1;

    // Check for complexity features
    if (/[A-Z]/.test(password) && /[a-z]/.test(password)) {
        score++; // +1 for mixed case
    }
    
    if (/\d/.test(password)) {
        score++; // +1 for digits
    }
    
    if (/[^A-Za-z0-9]/.test(password)) {
        score++; // +1 for special characters
    }
    
    // Max score is 4
    return Math.min(score, 4);
}

/**
 * Updates the visual password strength meter based on the score.
 */
function initializePasswordStrength() {
    const passwordInput = document.getElementById('password');
    const strengthMeter = document.querySelector('.strength-meter');
    const strengthSegments = document.querySelectorAll('.strength-segment');
    const strengthText = document.querySelector('.strength-text');

    if (!passwordInput || !strengthMeter || !strengthText) return;

    // Define strength levels and colors
    const strengthMessages = ['Weak', 'Fair', 'Good', 'Strong', 'Excellent'];
    // Red, Yellow, Green, Cyan/Teal, Blue (Adjust to match your CSS variables if possible)
    const strengthColors = ['#dc3545', '#ffc107', '#28a745', '#17a2b8', '#007bff']; 

    passwordInput.addEventListener('input', function() {
        const password = passwordInput.value;
        const score = calculatePasswordStrength(password);
        
        // Update Segments
        strengthSegments.forEach((segment, index) => {
            if (index < score) {
                // Use score - 1 because colors array is 0-indexed based on score
                segment.style.backgroundColor = strengthColors[score - 1]; 
                segment.style.opacity = 1;
            } else {
                segment.style.backgroundColor = '#e9ecef'; // Default gray
                segment.style.opacity = 0.5;
            }
        });

        // Update Text
        if (password.length === 0) {
            strengthText.textContent = 'Weak';
            strengthText.style.color = '#6c757d';
        } else {
            strengthText.textContent = strengthMessages[score];
            strengthText.style.color = strengthColors[score - 1] || strengthColors[0];
        }
    });
}

/**
 * --- MAIN INITIALIZATION BLOCK ---
 * All event listeners for the home page and global features.
 */
document.addEventListener('DOMContentLoaded', function() {
    
    // 1. Mobile Navigation Toggle (Cleaned up, using the 'active' class already present in the link closing logic)
    const navToggle = document.getElementById('navToggle');
    const navMenu = document.querySelector('.nav-menu');
    
    if (navToggle && navMenu) {
        navToggle.addEventListener('click', function() {
            // Toggle 'active' class on both for mobile menu appearance
            navToggle.classList.toggle('active');
            navMenu.classList.toggle('active');
            // Update ARIA attributes for accessibility
            const isExpanded = navToggle.classList.contains('active');
            navToggle.setAttribute('aria-expanded', isExpanded);
        });

        // Close mobile menu when clicking on a nav link (Existing logic)
        const navLinks = document.querySelectorAll('.nav-menu a');
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                navToggle.classList.remove('active');
                navMenu.classList.remove('active');
                navToggle.setAttribute('aria-expanded', false);
            });
        });
    }
    
    // **2. MAIN SEARCH FORM VALIDATION (The new code integrated here)**
    const searchForm = document.querySelector('.search-container form');
    const locationInput = searchForm ? searchForm.querySelector('input[name="location"]') : null;

    if (searchForm && locationInput) {
        searchForm.addEventListener('submit', function(event) {
            const locationValue = locationInput.value.trim();

            if (locationValue === "") {
                event.preventDefault(); // Stop form submission
                alert("Please enter a location, campus, or town to search.");
                locationInput.classList.add('input-error'); // Needs CSS styling for visual feedback
                locationInput.focus();
            } else {
                locationInput.classList.remove('input-error');
                // If valid, the form will submit normally since preventDefault wasn't called.
            }
        });
    }
    
    // 3. Smooth scrolling for anchor links (Existing logic)
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            
            if (href !== "#") {
                e.preventDefault();
                
                const target = document.querySelector(href);
                if (target) {
                    window.scrollTo({
                        top: target.offsetTop - 80, // Offset for fixed header
                        behavior: 'smooth'
                    });
                }
            }
        });
    });
    
    // 4. Sticky Header on scroll (Existing logic)
    const header = document.querySelector('header');
    if (header) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 100) {
                header.classList.add('fixed');
            } else {
                header.classList.remove('fixed');
            }
        });
    }
    
    // 5. FAQ toggle behavior (Existing logic)
    const faqQuestions = document.querySelectorAll('.faq-item .faq-question');
    if (faqQuestions.length) {
        faqQuestions.forEach(q => {
            q.addEventListener('click', () => {
                const item = q.closest('.faq-item');
                const isActive = item.classList.contains('active');
                // Close all other items
                document.querySelectorAll('.faq-item').forEach(i => i.classList.remove('active'));
                // Toggle current item
                if (!isActive) {
                    item.classList.add('active');
                }
            });
        });
    }

    // 6. Password visibility toggle for auth forms (Existing logic)
    const passwordToggles = document.querySelectorAll('.password-toggle');
    if (passwordToggles.length) {
        passwordToggles.forEach(toggle => {
            toggle.addEventListener('click', () => {
                const wrapper = toggle.closest('.input-with-icon');
                if (!wrapper) return;
                const input = wrapper.querySelector('input[type="password"], input[type="text"]');
                const icon = toggle.querySelector('i');
                if (!input) return;
                const isPassword = input.type === 'password';
                input.type = isPassword ? 'text' : 'password';
                if (icon) {
                    icon.classList.toggle('fa-eye', !isPassword);
                    icon.classList.toggle('fa-eye-slash', isPassword);
                }
            });
        });
    }
    
    // 7. Initialize/Call External Functions
    
    // Check if the filter form exists on the page
    const filterFormCheck = document.querySelector('.filter-form');
    if (filterFormCheck) {
        // Initialize general filter functionality (like price range display)
        initializeFilters(); 
        
        // NEW: Check for and apply search parameters from the URL
        applyFiltersFromURL(); 
    }
    
    // Check if we are on a page with a contact form (e.g., contact.html)
    const contactFormCheck = document.getElementById('contact-form');
    if (contactFormCheck) {
        validateContactForm();
    }
    // NEW: Check if we are on the signup page
    const signupFormCheck = document.getElementById('signup-form');
    if (signupFormCheck) {
        validateSignupForm();
    }

    // NEW: Check if we are on the login page
    const loginFormCheck = document.getElementById('login-form');
    if (loginFormCheck) {
        validateLoginForm();
    }
    
    // NEW: Check if we are on the password reset request page
    const resetFormCheck = document.getElementById('reset-form');
    if (resetFormCheck) {
        validateResetForm();
    }
    
    // NEW: Check if we are on the new password setting page
    const setNewPasswordFormCheck = document.getElementById('set-new-password-form');
    if (setNewPasswordFormCheck) {
        validateNewPasswordForm();
    }

    
    // Check if we are on a page with a listing gallery (e.g., listing-details.html)
    const galleryCheck = document.querySelector('.listing-thumbnail');
    if (galleryCheck) {
        initializeGallery();
    }
    // NEW: Check for and initialize password strength meter logic on auth pages
    const passwordCheck = document.getElementById('password');
    if (passwordCheck) {
        initializePasswordStrength();
    }
    
    // Call the Testimonial Slider function
    setupTestimonialSlider(); 
});
// --- Social Login Simulation ---
function setupSocialLogin() {
    // Select the Google button using its classes
    const googleBtn = document.querySelector('.social-auth-btn.google');
    // Select the Facebook button using its classes
    const facebookBtn = document.querySelector('.social-auth-btn.facebook');
    
    // Helper function to handle the click event
    function handleSocialClick(provider) {
        console.log(`${provider} Login button clicked.`);
        
        // Simulate the start of the OAuth flow
        alert(`Redirecting to ${provider} for authentication. (Front-end simulation complete)`);
        
        // In a real application, you would send the user to your backend endpoint here:
        // window.location.href = `/api/auth/${provider.toLowerCase()}`;
    }

    if (googleBtn) {
        googleBtn.addEventListener('click', () => {
            handleSocialClick('Google');
        });
    }

    if (facebookBtn) {
        facebookBtn.addEventListener('click', () => {
            handleSocialClick('Facebook');
        });
    }
}

// --- INITIALIZATION ---
document.addEventListener('DOMContentLoaded', () => {
    // ... existing initialization calls ...
    
    // Call the new social login function
    setupSocialLogin(); 
});
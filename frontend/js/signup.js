// ============================================
// SIGNUP.JS - Perfectly matched to signup-updated.html
// ============================================

const API_BASE = "http://localhost:5000/api";

// Initialize on page load
document.addEventListener("DOMContentLoaded", () => {
    console.log('📝 Signup page initialized');
    setupSignupForm();
    checkExistingSession();
});

// Check if user is already logged in
function checkExistingSession() {
    const token = localStorage.getItem("token");
    if (token) {
        console.log('✅ Active session found, redirecting to dashboard...');
        window.location.href = "/dashboard.html";
    }
}

// Setup Signup Form
function setupSignupForm() {
    const signupForm = document.getElementById("signupForm");
    
    if (!signupForm) {
        console.error('❌ Signup form not found!');
        return;
    }

    signupForm.addEventListener("submit", handleSignup);
    
    // Allow Enter key on last field to submit
    const passwordInput = document.getElementById("password");
    if (passwordInput) {
        passwordInput.addEventListener("keypress", (e) => {
            if (e.key === "Enter") {
                e.preventDefault();
                signupForm.dispatchEvent(new Event('submit'));
            }
        });
    }
}

// Handle Signup
async function handleSignup(event) {
    event.preventDefault();
    
    const nameInput = document.getElementById("name");
    const emailInput = document.getElementById("email");
    const passwordInput = document.getElementById("password");
    const signupBtn = document.getElementById("signupBtn");
    
    if (!nameInput || !emailInput || !passwordInput || !signupBtn) {
        console.error('❌ Required form elements not found');
        return;
    }

    const name = nameInput.value.trim();
    const email = emailInput.value.trim().toLowerCase();
    const password = passwordInput.value.trim();
    
    // Validation
    if (!name) {
        showError("Please enter your full name");
        nameInput.focus();
        return;
    }
    
    if (name.length < 2) {
        showError("Name must be at least 2 characters");
        nameInput.focus();
        return;
    }
    
    if (!email) {
        showError("Please enter your email address");
        emailInput.focus();
        return;
    }
    
    if (!isValidEmail(email)) {
        showError("Please enter a valid email address");
        emailInput.focus();
        return;
    }
    
    if (!password) {
        showError("Please enter a password");
        passwordInput.focus();
        return;
    }
    
    // Password strength check
    const passwordValidation = validatePassword(password);
    if (!passwordValidation.isValid) {
        showError(passwordValidation.message);
        passwordInput.focus();
        return;
    }
    
    // Show loading state
    const originalText = signupBtn.textContent;
    signupBtn.disabled = true;
    signupBtn.textContent = "Creating account...";
    signupBtn.style.cursor = "wait";
    
    try {
        console.log('🔄 Attempting signup for:', email);
        
        const response = await fetch(`${API_BASE}/auth/signup`, {
            method: "POST",
            headers: { 
                "Content-Type": "application/json" 
            },
            body: JSON.stringify({ name, email, password })
        });
        
        const data = await response.json();
        
        if (!response.ok) {
            throw new Error(data.message || `Signup failed with status ${response.status}`);
        }
        
        console.log('✅ Signup successful!');
        
        // Save authentication data (auto-login)
        if (data.token) {
            localStorage.setItem("token", data.token);
        }
        
        if (data.user) {
            localStorage.setItem("user", JSON.stringify(data.user));
        }
        
        // Show success message
        showSuccess("Account created successfully! Redirecting...");
        
        // Redirect to dashboard or login
        setTimeout(() => {
            if (data.token) {
                // Auto-login: go to dashboard
                window.location.href = "/dashboard.html";
            } else {
                // Manual login required: go to login
                window.location.href = "/login.html";
            }
        }, 1000);
        
    } catch (error) {
        console.error("❌ Signup error:", error);
        showError(error.message || "Signup failed. Please try again.");
        
        // Reset button
        signupBtn.disabled = false;
        signupBtn.textContent = originalText;
        signupBtn.style.cursor = "pointer";
    }
}

// Email Validation
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Password Validation
function validatePassword(password) {
    if (password.length < 6) {
        return {
            isValid: false,
            message: "Password must be at least 6 characters long"
        };
    }
    
    if (password.length < 8) {
        return {
            isValid: true,
            message: "Password is acceptable but could be stronger (8+ characters recommended)"
        };
    }
    
    // Check for common patterns
    const hasUpperCase = /[A-Z]/.test(password);
    const hasLowerCase = /[a-z]/.test(password);
    const hasNumber = /[0-9]/.test(password);
    const hasSpecialChar = /[!@#$%^&*(),.?":{}|<>]/.test(password);
    
    const strength = [hasUpperCase, hasLowerCase, hasNumber, hasSpecialChar].filter(Boolean).length;
    
    if (strength < 2) {
        return {
            isValid: true,
            message: "Consider using a mix of uppercase, lowercase, numbers, and special characters for better security"
        };
    }
    
    return {
        isValid: true,
        message: "Strong password!"
    };
}

// Show Error Message
function showError(message) {
    console.error('❌', message);
    
    // Try to use toast if available
    if (typeof toast !== 'undefined' && toast.error) {
        toast.error(message);
    } else {
        alert(message);
    }
}

// Show Success Message
function showSuccess(message) {
    console.log('✅', message);
    
    if (typeof toast !== 'undefined' && toast.success) {
        toast.success(message);
    } else {
        console.log('Success:', message);
    }
}

console.log('✅ Signup.js loaded successfully');

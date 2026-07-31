// ============================================
// LOGIN.JS - Perfectly matched to login-updated.html
// ============================================

const API_BASE = "http://localhost:5000/api";

// Initialize on page load
document.addEventListener("DOMContentLoaded", () => {
    console.log('🔐 Login page initialized');
    setupLoginForm();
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

// Setup Login Form
function setupLoginForm() {
    const loginForm = document.getElementById("loginForm");
    
    if (!loginForm) {
        console.error('❌ Login form not found!');
        return;
    }

    loginForm.addEventListener("submit", handleLogin);
    
    // Allow Enter key to submit
    const passwordInput = document.getElementById("password");
    if (passwordInput) {
        passwordInput.addEventListener("keypress", (e) => {
            if (e.key === "Enter") {
                e.preventDefault();
                loginForm.dispatchEvent(new Event('submit'));
            }
        });
    }
}

// Handle Login
async function handleLogin(event) {
    event.preventDefault();
    
    const emailInput = document.getElementById("email");
    const passwordInput = document.getElementById("password");
    const loginBtn = document.getElementById("loginBtn");
    
    if (!emailInput || !passwordInput || !loginBtn) {
        console.error('❌ Required form elements not found');
        return;
    }

    const email = emailInput.value.trim().toLowerCase();
    const password = passwordInput.value.trim();
    
    // Validation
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
        showError("Please enter your password");
        passwordInput.focus();
        return;
    }
    
    if (password.length < 6) {
        showError("Password must be at least 6 characters");
        passwordInput.focus();
        return;
    }
    
    // Show loading state
    const originalText = loginBtn.textContent;
    loginBtn.disabled = true;
    loginBtn.textContent = "Signing in...";
    loginBtn.style.cursor = "wait";
    
    try {
        console.log('🔄 Attempting login for:', email);
        
        const response = await fetch(`${API_BASE}/auth/login`, {
            method: "POST",
            headers: { 
                "Content-Type": "application/json" 
            },
            body: JSON.stringify({ email, password })
        });
        
        const data = await response.json();
        
        if (!response.ok) {
            throw new Error(data.message || `Login failed with status ${response.status}`);
        }
        
        console.log('✅ Login successful!');
        
        // Save authentication data
        if (data.token) {
            localStorage.setItem("token", data.token);
        }
        
        if (data.user) {
            localStorage.setItem("user", JSON.stringify(data.user));
        }
        
        // Show success message
        showSuccess("Login successful! Redirecting...");
        
        // Redirect to dashboard
        setTimeout(() => {
            window.location.href = "/dashboard.html";
        }, 500);
        
    } catch (error) {
        console.error("❌ Login error:", error);
        showError(error.message || "Login failed. Please try again.");
        
        // Reset button
        loginBtn.disabled = false;
        loginBtn.textContent = originalText;
        loginBtn.style.cursor = "pointer";
        
        // Clear password field on error
        passwordInput.value = "";
        passwordInput.focus();
    }
}

// Email Validation
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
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
        // Could use a custom success notification here
        console.log('Success:', message);
    }
}

console.log('✅ Login.js loaded successfully');

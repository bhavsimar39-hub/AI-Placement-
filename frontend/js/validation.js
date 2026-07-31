// Form Validation Utility
// frontend/assets/js/validation.js

const Validator = {
    // Email validation
    isValidEmail(email) {
        const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return regex.test(email);
    },

    // Password strength checker
    checkPasswordStrength(password) {
        const strength = {
            score: 0,
            feedback: [],
            isValid: false
        };

        if (password.length < 6) {
            strength.feedback.push('Password must be at least 6 characters');
            return strength;
        }

        if (password.length >= 8) strength.score += 1;
        if (/[a-z]/.test(password)) strength.score += 1;
        if (/[A-Z]/.test(password)) strength.score += 1;
        if (/[0-9]/.test(password)) strength.score += 1;
        if (/[^a-zA-Z0-9]/.test(password)) strength.score += 1;

        strength.isValid = strength.score >= 3;

        if (strength.score < 3) {
            strength.feedback.push('Use uppercase, lowercase, numbers, and symbols');
        }

        return strength;
    },

    // Real-time input validation
    validateInput(input, type) {
        const value = input.value.trim();
        let isValid = true;
        let message = '';

        switch(type) {
            case 'email':
                isValid = this.isValidEmail(value);
                message = isValid ? '' : 'Invalid email format';
                break;
            
            case 'password':
                const strength = this.checkPasswordStrength(value);
                isValid = strength.isValid;
                message = strength.feedback.join(', ');
                break;
            
            case 'name':
                isValid = value.length >= 2;
                message = isValid ? '' : 'Name must be at least 2 characters';
                break;
            
            case 'required':
                isValid = value.length > 0;
                message = isValid ? '' : 'This field is required';
                break;
        }

        this.showFeedback(input, isValid, message);
        return isValid;
    },

    // Show visual feedback
    showFeedback(input, isValid, message) {
        const parent = input.parentElement;
        let feedback = parent.querySelector('.validation-feedback');
        
        if (!feedback) {
            feedback = document.createElement('div');
            feedback.className = 'validation-feedback';
            parent.appendChild(feedback);
        }

        input.classList.remove('valid', 'invalid');
        
        if (message) {
            input.classList.add(isValid ? 'valid' : 'invalid');
            feedback.textContent = message;
            feedback.className = `validation-feedback ${isValid ? 'success' : 'error'}`;
        } else {
            feedback.textContent = '';
        }
    },

    // Add styles
    addStyles() {
        if (document.getElementById('validation-styles')) return;
        
        const style = document.createElement('style');
        style.id = 'validation-styles';
        style.textContent = `
            .validation-feedback {
                font-size: 12px;
                margin-top: 4px;
                transition: all 0.2s;
            }
            .validation-feedback.error {
                color: #ef4444;
            }
            .validation-feedback.success {
                color: #10b981;
            }
            input.invalid {
                border-color: #ef4444 !important;
            }
            input.valid {
                border-color: #10b981 !important;
            }
            .password-strength {
                height: 4px;
                background: #e5e7eb;
                border-radius: 2px;
                margin-top: 8px;
                overflow: hidden;
            }
            .password-strength-bar {
                height: 100%;
                transition: all 0.3s;
            }
            .strength-weak { width: 33%; background: #ef4444; }
            .strength-medium { width: 66%; background: #f59e0b; }
            .strength-strong { width: 100%; background: #10b981; }
        `;
        document.head.appendChild(style);
    }
};

// Initialize
Validator.addStyles();

// Export
window.Validator = Validator;

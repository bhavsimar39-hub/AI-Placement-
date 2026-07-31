// API Service - Centralized API calls with error handling
// frontend/assets/js/api.js

const API = {
    baseURL: 'http://localhost:5000/api',
    
    // Get auth token
    getToken() {
        return localStorage.getItem('token');
    },

    // Standard headers
    getHeaders(includeAuth = true) {
        const headers = {
            'Content-Type': 'application/json'
        };
        
        if (includeAuth) {
            const token = this.getToken();
            if (token) headers['Authorization'] = `Bearer ${token}`;
        }
        
        return headers;
    },

    // Generic request handler
    async request(endpoint, options = {}) {
        const url = `${this.baseURL}${endpoint}`;
        
        try {
            const response = await fetch(url, {
                ...options,
                headers: this.getHeaders(options.auth !== false)
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || 'Request failed');
            }

            return data;
        } catch (error) {
            console.error('API Error:', error);
            
            // Show user-friendly error
            if (window.toast) {
                toast.error(error.message || 'Something went wrong');
            }
            
            throw error;
        }
    },

    // Auth endpoints
    auth: {
        async login(email, password) {
            return API.request('/auth/login', {
                method: 'POST',
                body: JSON.stringify({ email, password }),
                auth: false
            });
        },

        async signup(name, email, password) {
            return API.request('/auth/signup', {
                method: 'POST',
                body: JSON.stringify({ name, email, password }),
                auth: false
            });
        },

        async verifyEmail(token) {
            return API.request('/auth/verify-email', {
                method: 'POST',
                body: JSON.stringify({ token }),
                auth: false
            });
        },

        async forgotPassword(email) {
            return API.request('/auth/forgot-password', {
                method: 'POST',
                body: JSON.stringify({ email }),
                auth: false
            });
        },

        async resetPassword(token, password) {
            return API.request('/auth/reset-password', {
                method: 'POST',
                body: JSON.stringify({ token, password }),
                auth: false
            });
        },

        logout() {
            localStorage.clear();
            window.location.href = '/login';
        }
    },

    // Resume endpoints
    resume: {
        async upload(formData) {
            const token = API.getToken();
            const response = await fetch(`${API.baseURL}/resume/upload`, {
                method: 'POST',
                headers: {
                    'Authorization': `Bearer ${token}`
                },
                body: formData
            });
            
            return response.json();
        },

        async analyze(resumeId) {
            return API.request(`/resume/analyze/${resumeId}`, {
                method: 'POST'
            });
        },

        async getAll() {
            return API.request('/resume/all');
        }
    },

    // Job endpoints
    jobs: {
        async getMatches(skills) {
            return API.request('/jobs/matches', {
                method: 'POST',
                body: JSON.stringify({ skills })
            });
        },

        async search(filters) {
            return API.request('/jobs/search', {
                method: 'POST',
                body: JSON.stringify(filters)
            });
        },

        async apply(jobId) {
            return API.request(`/jobs/apply/${jobId}`, {
                method: 'POST'
            });
        }
    },

    // User endpoints
    user: {
        async getProfile() {
            return API.request('/user/profile');
        },

        async updateProfile(data) {
            return API.request('/user/profile', {
                method: 'PUT',
                body: JSON.stringify(data)
            });
        },

        async changePassword(currentPassword, newPassword) {
            return API.request('/user/change-password', {
                method: 'POST',
                body: JSON.stringify({ currentPassword, newPassword })
            });
        }
    }
};

// Auto-redirect if token expired
window.addEventListener('storage', (e) => {
    if (e.key === 'token' && !e.newValue) {
        window.location.href = '/login';
    }
});

window.API = API;

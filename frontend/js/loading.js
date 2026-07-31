// Loading States & Skeletons
// frontend/assets/js/loading.js

const Loading = {
    // Button loading state
    button(btn, loading = true) {
        if (loading) {
            btn.dataset.originalText = btn.innerHTML;
            btn.disabled = true;
            btn.innerHTML = `
                <span class="spinner"></span>
                <span>Loading...</span>
            `;
        } else {
            btn.disabled = false;
            btn.innerHTML = btn.dataset.originalText || btn.innerHTML;
        }
    },

    // Page overlay
    show(message = 'Loading...') {
        const overlay = document.createElement('div');
        overlay.id = 'loading-overlay';
        overlay.innerHTML = `
            <div class="loading-content">
                <div class="spinner-large"></div>
                <p>${message}</p>
            </div>
        `;
        document.body.appendChild(overlay);
    },

    hide() {
        const overlay = document.getElementById('loading-overlay');
        if (overlay) overlay.remove();
    },

    // Skeleton loader
    skeleton(container) {
        container.innerHTML = `
            <div class="skeleton-card">
                <div class="skeleton skeleton-title"></div>
                <div class="skeleton skeleton-text"></div>
                <div class="skeleton skeleton-text short"></div>
            </div>
        `.repeat(3);
    },

    // Add styles
    addStyles() {
        if (document.getElementById('loading-styles')) return;
        
        const style = document.createElement('style');
        style.id = 'loading-styles';
        style.textContent = `
            #loading-overlay {
                position: fixed;
                top: 0;
                left: 0;
                right: 0;
                bottom: 0;
                background: rgba(0, 0, 0, 0.7);
                backdrop-filter: blur(4px);
                display: flex;
                align-items: center;
                justify-content: center;
                z-index: 99999;
            }

            .loading-content {
                text-align: center;
                color: white;
            }

            .spinner, .spinner-large {
                border: 3px solid rgba(255, 255, 255, 0.3);
                border-top: 3px solid white;
                border-radius: 50%;
                animation: spin 0.8s linear infinite;
                display: inline-block;
                margin-right: 8px;
            }

            .spinner {
                width: 16px;
                height: 16px;
                border-width: 2px;
            }

            .spinner-large {
                width: 50px;
                height: 50px;
                margin: 0 auto 20px;
            }

            @keyframes spin {
                to { transform: rotate(360deg); }
            }

            .skeleton {
                background: linear-gradient(90deg, #f0f0f0 25%, #e0e0e0 50%, #f0f0f0 75%);
                background-size: 200% 100%;
                animation: skeleton-loading 1.5s ease-in-out infinite;
                border-radius: 8px;
            }

            @keyframes skeleton-loading {
                0% { background-position: 200% 0; }
                100% { background-position: -200% 0; }
            }

            .skeleton-card {
                padding: 20px;
                margin-bottom: 16px;
                background: white;
                border-radius: 12px;
            }

            .skeleton-title {
                height: 24px;
                margin-bottom: 12px;
                width: 60%;
            }

            .skeleton-text {
                height: 16px;
                margin-bottom: 8px;
                width: 100%;
            }

            .skeleton-text.short {
                width: 80%;
            }

            button:disabled {
                opacity: 0.6;
                cursor: not-allowed;
            }
        `;
        document.head.appendChild(style);
    }
};

Loading.addStyles();
window.Loading = Loading;

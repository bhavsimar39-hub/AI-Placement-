// frontend/js/settings.js - Backend Connected Version

const API_BASE = "http://localhost:5000/api";

// Load notification settings on page load
window.onload = loadNotificationSettings;

async function loadNotificationSettings() {
    const token = localStorage.getItem("token");
    
    console.log("🔍 Checking token on page load...");
    console.log("Token exists:", !!token);
    console.log("Token length:", token ? token.length : 0);
    
    // Don't redirect to login - just skip loading notifications if no token
    if (!token || token === "null" || token === "undefined") {
        console.log("⚠️ No token found - skipping notification load");
        return;
    }

    try {
        const res = await fetch(`${API_BASE}/user/notifications`, {
            headers: { 
                "Authorization": `Bearer ${token}`
            }
        });

        if (!res.ok) {
            console.error("Failed to load notification settings");
            return;
        }

        const data = await res.json();

        // Set notification toggles
        document.getElementById("emailNotifications").checked = data.emailNotifications !== false;
        document.getElementById("weeklyDigest").checked = data.weeklyDigest !== false;
        document.getElementById("careerTips").checked = data.careerTips || false;

    } catch (error) {
        console.error("Error loading settings:", error);
    }
}

async function saveNotifications() {
    const token = localStorage.getItem("token");
    
    if (!token || token === "null" || token === "undefined") {
        showError("Please login first");
        return;
    }

    const settings = {
        emailNotifications: document.getElementById("emailNotifications").checked,
        weeklyDigest: document.getElementById("weeklyDigest").checked,
        careerTips: document.getElementById("careerTips").checked
    };

    const btn = event.target;
    const originalText = btn.textContent;
    btn.disabled = true;
    btn.textContent = "Saving...";

    try {
        const res = await fetch(`${API_BASE}/user/notifications`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${token}`
            },
            body: JSON.stringify(settings)
        });

        if (!res.ok) throw new Error("Failed to save settings");

        showSuccess("Notification preferences saved successfully!");

    } catch (error) {
        console.error("Error saving settings:", error);
        showError("Failed to save settings. Please try again.");
    } finally {
        btn.disabled = false;
        btn.textContent = originalText;
    }
}

async function changePassword() {
    const token = localStorage.getItem("token");
    
    console.log("🔐 Change Password - Debug Info:");
    console.log("Token exists:", !!token);
    console.log("Token length:", token ? token.length : 0);
    console.log("Token starts with:", token ? token.substring(0, 20) + "..." : "null");
    
    if (!token || token === "null" || token === "undefined") {
        showError("No token found. Please get a token from: http://localhost:5000/api/test/get-token");
        return;
    }

    const currentPassword = document.getElementById("currentPassword").value.trim();
    const newPassword = document.getElementById("newPassword").value.trim();
    const confirmPassword = document.getElementById("confirmPassword").value.trim();

    // Validation
    if (!currentPassword) {
        showError("Please enter your current password");
        return;
    }

    if (!newPassword) {
        showError("Please enter a new password");
        return;
    }

    if (newPassword.length < 6) {
        showError("New password must be at least 6 characters");
        return;
    }

    if (newPassword !== confirmPassword) {
        showError("New passwords do not match");
        return;
    }

    const btn = event.target;
    const originalText = btn.textContent;
    btn.disabled = true;
    btn.textContent = "Updating...";

    try {
        console.log("📤 Sending request to:", `${API_BASE}/user/change-password`);
        console.log("📤 Authorization header:", `Bearer ${token.substring(0, 20)}...`);
        
        const res = await fetch(`${API_BASE}/user/change-password`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${token}`
            },
            body: JSON.stringify({
                currentPassword,
                newPassword
            })
        });

        console.log("📥 Response status:", res.status);

        const data = await res.json();
        console.log("📥 Response data:", data);

        if (!res.ok) {
            throw new Error(data.message || "Failed to change password");
        }

        showSuccess("Password changed successfully!");
        
        // Clear password fields
        document.getElementById("currentPassword").value = "";
        document.getElementById("newPassword").value = "";
        document.getElementById("confirmPassword").value = "";

    } catch (error) {
        console.error("❌ Error changing password:", error);
        showError(error.message || "Failed to change password. Please try again.");
    } finally {
        btn.disabled = false;
        btn.textContent = originalText;
    }
}

function showSuccess(message) {
    const successMsg = document.getElementById("successMessage");
    const errorMsg = document.getElementById("errorMessage");
    
    if (errorMsg) errorMsg.style.display = "none";
    
    if (successMsg) {
        successMsg.textContent = "✓ " + message;
        successMsg.style.display = "block";
        
        window.scrollTo({ top: 0, behavior: "smooth" });
        
        setTimeout(() => {
            successMsg.style.display = "none";
        }, 3000);
    } else {
        alert(message);
    }
}

function showError(message) {
    const successMsg = document.getElementById("successMessage");
    const errorMsg = document.getElementById("errorMessage");
    
    if (successMsg) successMsg.style.display = "none";
    
    if (errorMsg) {
        errorMsg.textContent = "✗ " + message;
        errorMsg.style.display = "block";
        
        window.scrollTo({ top: 0, behavior: "smooth" });
        
        setTimeout(() => {
            errorMsg.style.display = "none";
        }, 5000);
    } else {
        alert(message);
    }
}
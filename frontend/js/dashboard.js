// ============================================
// DASHBOARD.JS - Perfectly matched to enhanced-dashboard.html
// ============================================

const API_BASE = "http://localhost:5000/api";

// Initialize dashboard on page load
window.addEventListener('DOMContentLoaded', () => {
    console.log('🚀 Dashboard initializing...');
    loadDashboard();
    initializeCharts();
    setupEventListeners();
});

// Load Dashboard Data
async function loadDashboard() {
    const token = localStorage.getItem("token");
    
    if (!token) {
        console.warn('⚠️ No token found, redirecting to login...');
        window.location.href = "/login.html";
        return;
    }

    try {
        const res = await fetch(`${API_BASE}/dashboard/data`, {
            headers: { 
                "Authorization": `Bearer ${token}`,
                "Content-Type": "application/json"
            }
        });

        if (!res.ok) {
            if (res.status === 401 || res.status === 403) {
                console.error('🔒 Unauthorized, redirecting to login...');
                localStorage.clear();
                window.location.href = "/login.html";
                return;
            }
            throw new Error("Failed to load dashboard data");
        }

        const data = await res.json();
        console.log('✅ Dashboard data loaded:', data);

        // Update all dashboard elements
        updateDashboard(data);

    } catch (error) {
        console.error("❌ Dashboard error:", error);
        showError("Failed to load dashboard data");
    }
}

// Update Dashboard Elements
function updateDashboard(data) {
    // 1. Resume Status
    const resumeStatus = document.getElementById("resumeStatus");
    if (resumeStatus) {
        resumeStatus.textContent = data.resumeUploaded ? "Uploaded ✓" : "Not Uploaded";
    }

    // 2. Readiness Score
    const readinessScore = document.getElementById("readinessScore");
    if (readinessScore) {
        readinessScore.textContent = (data.readiness || 0) + "%";
    }

    // 3. Readiness Trend
    const readinessTrend = document.getElementById("readinessTrend");
    const trendText = document.getElementById("trendText");
    if (readinessTrend && trendText && data.readiness) {
        if (data.readiness >= 70) {
            readinessTrend.className = "trend up";
            trendText.textContent = "Excellent progress!";
        } else if (data.readiness >= 50) {
            readinessTrend.className = "trend up";
            trendText.textContent = "Getting better";
        } else {
            readinessTrend.className = "trend down";
            trendText.textContent = "Needs improvement";
        }
    }

    // 4. Matched Jobs
    const matchedJobs = document.getElementById("matchedJobs");
    if (matchedJobs) {
        matchedJobs.textContent = data.jobMatches || 0;
    }

    // 5. Skill Gap
    const skillGap = document.getElementById("skillGap");
    if (skillGap) {
        skillGap.textContent = data.skillGapCount || 0;
    }

    // 6. Skill Gap Trend
    const skillGapTrend = document.getElementById("skillGapTrend");
    if (skillGapTrend && data.skillGapCount !== undefined) {
        if (data.skillGapCount <= 3) {
            skillGapTrend.className = "trend up";
        } else {
            skillGapTrend.className = "trend down";
        }
    }

    // 7. Skills Found Tags
    const skillsFoundTags = document.getElementById("skillsFoundTags");
    if (skillsFoundTags && data.skillsFound) {
        if (data.skillsFound.length > 0) {
            skillsFoundTags.innerHTML = data.skillsFound.map(skill => 
                `<span class="skill-tag">${skill}</span>`
            ).join('');
        } else {
            skillsFoundTags.innerHTML = '<span style="color: #94a3b8;">No skills detected yet</span>';
        }
    }

    // 8. Skills Missing Tags
    const skillsMissingTags = document.getElementById("skillsMissingTags");
    if (skillsMissingTags && data.skillGaps) {
        if (data.skillGaps.length > 0) {
            skillsMissingTags.innerHTML = data.skillGaps.map(skill => 
                `<span class="skill-tag missing">${skill}</span>`
            ).join('');
        } else {
            skillsMissingTags.innerHTML = '<span style="color: #10b981;">All skills covered!</span>';
        }
    }

    // 9. Activity Feed
    const activityFeed = document.getElementById("activityFeed");
    if (activityFeed && data.recentActivity) {
        const activityHTML = data.recentActivity.map(activity => `
            <div class="activity-item">
                <span class="activity-icon">${activity.icon || '📌'}</span>
                <div class="activity-details">
                    <div class="activity-title">${activity.title}</div>
                    <div class="activity-time">${activity.time}</div>
                </div>
            </div>
        `).join('');
        
        activityFeed.innerHTML = activityHTML || '<p style="color: #94a3b8; text-align: center; padding: 20px;">No recent activity</p>';
    }

    // 10. Update Charts
    updateCharts(data);
}

// Initialize Charts
function initializeCharts() {
    // Progress Chart
    const progressCtx = document.getElementById('progressChart');
    if (progressCtx) {
        window.progressChart = new Chart(progressCtx, {
            type: 'line',
            data: {
                labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
                datasets: [{
                    label: 'Progress',
                    data: [65, 70, 68, 75, 80, 78, 85],
                    borderColor: '#0ea5e9',
                    backgroundColor: 'rgba(14, 165, 233, 0.1)',
                    tension: 0.4,
                    fill: true,
                    borderWidth: 2,
                    pointRadius: 2,
                    pointHoverRadius: 4
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: { display: false },
                    tooltip: {
                        mode: 'index',
                        intersect: false,
                        padding: 8,
                        titleFont: { size: 11 },
                        bodyFont: { size: 10 }
                    }
                },
                scales: {
                    y: { 
                        beginAtZero: true, 
                        max: 100,
                        ticks: {
                            font: { size: 9 },
                            maxTicksLimit: 5
                        },
                        grid: {
                            drawBorder: false
                        }
                    },
                    x: {
                        ticks: {
                            font: { size: 9 }
                        },
                        grid: {
                            display: false
                        }
                    }
                }
            }
        });
    }

    // Skills Chart
    const skillsCtx = document.getElementById('skillsChart');
    if (skillsCtx) {
        window.skillsChart = new Chart(skillsCtx, {
            type: 'doughnut',
            data: {
                labels: ['Frontend', 'Backend', 'Database', 'DevOps', 'Soft Skills'],
                datasets: [{
                    data: [30, 25, 20, 15, 10],
                    backgroundColor: [
                        '#0ea5e9',
                        '#10b981',
                        '#f59e0b',
                        '#ef4444',
                        '#8b5cf6'
                    ],
                    borderWidth: 0
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: { 
                        position: 'bottom',
                        labels: {
                            font: { size: 10 },
                            padding: 8,
                            boxWidth: 10,
                            boxHeight: 10
                        }
                    },
                    tooltip: {
                        padding: 8,
                        titleFont: { size: 11 },
                        bodyFont: { size: 10 }
                    }
                }
            }
        });
    }
}

// Update Charts with Real Data
function updateCharts(data) {
    // Update Progress Chart
    if (window.progressChart && data.progressData) {
        window.progressChart.data.datasets[0].data = data.progressData;
        window.progressChart.update();
    }

    // Update Skills Chart
    if (window.skillsChart && data.skillsBreakdown) {
        window.skillsChart.data.datasets[0].data = Object.values(data.skillsBreakdown);
        window.skillsChart.data.labels = Object.keys(data.skillsBreakdown);
        window.skillsChart.update();
    }
}

// Setup Event Listeners
function setupEventListeners() {
    // Refresh Button
    const refreshBtn = document.getElementById("refreshBtn");
    if (refreshBtn) {
        refreshBtn.addEventListener("click", async () => {
            refreshBtn.disabled = true;
            refreshBtn.innerHTML = '<span class="spinner"></span> Refreshing...';
            
            await loadDashboard();
            
            setTimeout(() => {
                refreshBtn.disabled = false;
                refreshBtn.innerHTML = '<span class="icon">🔄</span> Refresh';
                showSuccess('Dashboard refreshed!');
            }, 500);
        });
    }
}

// Show Error Message
function showError(message) {
    console.error('❌', message);
    // If toast.js is available
    if (typeof toast !== 'undefined') {
        toast.error(message);
    } else {
        alert(message);
    }
}

// Show Success Message
function showSuccess(message) {
    console.log('✅', message);
    if (typeof toast !== 'undefined') {
        toast.success(message);
    }
}

// Load user info from localStorage
const user = JSON.parse(localStorage.getItem("user") || "{}");
if (user.name) {
    const welcomeTitle = document.querySelector('.welcome-header h1');
    if (welcomeTitle) {
        const nameSpan = welcomeTitle.querySelector('.user-name');
        if (nameSpan) {
            nameSpan.textContent = user.name;
        }
    }
}

console.log('✅ Dashboard.js loaded successfully');
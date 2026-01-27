// Fixed dashboard.js - Now properly displays job match data

const API_BASE = "http://localhost:5000/api";

window.onload = loadDashboard;

async function loadDashboard() {
    const token = localStorage.getItem("token");
    if (!token) {
        window.location.href = "/login";
        return;
    }

    try {
        const res = await fetch(`${API_BASE}/dashboard/data`, {
            headers: { "Authorization": `Bearer ${token}` }
        });

        if (!res.ok) {
            throw new Error("Failed to load dashboard");
        }

        const data = await res.json();

        // Update dashboard cards
        document.getElementById("resumeStatus").innerHTML = 
            data.resumeUploaded ? "Uploaded ✓" : "Not Uploaded";
        
        document.getElementById("readinessScore").innerHTML = 
            data.readiness + "%";
        
        document.getElementById("jobCount").innerHTML = 
            data.jobMatches; // This now shows real job match count!
        
        document.getElementById("gapCount").innerHTML = 
            data.skillGapCount + " missing skills";

        // Optional: Display matched job details if you have a section for it
        if (data.matchedJobs && data.matchedJobs.length > 0) {
            displayMatchedJobs(data.matchedJobs);
        }

        // Optional: Display skill gaps
        if (data.skillGaps && data.skillGaps.length > 0) {
            displaySkillGaps(data.skillGaps);
        }

    } catch (error) {
        console.error("Dashboard error:", error);
        alert("Error loading dashboard. Please try again.");
    }
}

// Optional: Display matched jobs in a list
function displayMatchedJobs(jobs) {
    const container = document.getElementById("matchedJobsList");
    if (!container) return;

    container.innerHTML = jobs.slice(0, 5).map(job => `
        <div class="job-card">
            <h3>${job.role}</h3>
            <p>Match Score: ${job.matchScore}%</p>
            <p>Matching Skills: ${job.matchingSkills.join(", ")}</p>
        </div>
    `).join("");
}

// Optional: Display skill gaps
function displaySkillGaps(gaps) {
    const container = document.getElementById("skillGapsList");
    if (!container) return;

    container.innerHTML = gaps.map(skill => `
        <span class="skill-badge">${skill}</span>
    `).join("");
}

function logout() {
    localStorage.clear();
    window.location.href = "/login";
}
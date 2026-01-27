// FULL & UPDATED — SKILL GAP ENGINE

const careerTracks = {
    "machine-learning": {
        title: "Machine Learning / AI",
        requiredSkills: ["Python", "NumPy", "Pandas", "TensorFlow", "Algorithms", "Statistics", "ML Models", "Deep Learning"]
    },
    "web-development": {
        title: "Web Development",
        requiredSkills: ["HTML", "CSS", "JavaScript", "React", "Node.js", "APIs", "Databases", "Git"]
    },
    "app-development": {
        title: "Mobile App Development",
        requiredSkills: ["Java", "Kotlin", "Swift", "Flutter", "React Native", "APIs", "UI/UX"]
    },
    "cybersecurity": {
        title: "Cybersecurity",
        requiredSkills: ["Networking", "Linux", "Firewalls", "Threat Analysis", "Ethical Hacking", "Cryptography"]
    },
    "cloud": {
        title: "Cloud Engineering",
        requiredSkills: ["AWS", "Azure", "GCP", "Docker", "Kubernetes", "CI/CD", "Linux"]
    },
    "data-science": {
        title: "Data Science",
        requiredSkills: ["Python", "Statistics", "Pandas", "NumPy", "Machine Learning", "Data Visualization", "SQL"]
    },
    "ui-ux": {
        title: "UI/UX Design",
        requiredSkills: ["Figma", "Wireframing", "Prototyping", "User Testing", "Design Thinking"]
    },
    "digital-marketing": {
        title: "Digital Marketing",
        requiredSkills: ["SEO", "SEM", "Google Ads", "Analytics", "Content Writing", "Social Media Strategy"]
    }
};

// Company → field mapping
const companyMap = {
    "google": "machine-learning",
    "meta": "machine-learning",
    "facebook": "machine-learning",
    "amazon": "cloud",
    "aws": "cloud",
    "microsoft": "cloud",
    "tcs": "web-development",
    "infosys": "web-development",
    "wipro": "web-development",
    "accenture": "cybersecurity",
    "netflix": "data-science",
    "adobe": "ui-ux",
    "spotify": "digital-marketing",
    "zomato": "app-development",
    "swiggy": "app-development"
};

function analyzeGap() {

    const company = document.getElementById("companyInput").value.trim().toLowerCase();
    const known = document.getElementById("knownSkills").value.toLowerCase().split(",");

    const resultBox = document.getElementById("skillResult");

    if (!companyMap[company]) {
        resultBox.innerHTML = `<div class='result-box'>❌ Company not found in our database.</div>`;
        return;
    }

    const field = companyMap[company];
    const required = careerTracks[field].requiredSkills;

    const knownSkills = known.map(s => s.trim().toLowerCase());

    // Find missing skills
    const missing = required.filter(skill => !knownSkills.includes(skill.toLowerCase()));

    resultBox.innerHTML = `
        <div class="result-box">
            <h3>Applying To: <strong>${company.toUpperCase()}</strong></h3>
            <p><strong>Career Track:</strong> ${careerTracks[field].title}</p>

            <h4>Missing Skills</h4>
            <ul>${missing.length ? missing.map(s => `<li>${s}</li>`).join("") : "<li>You have all required skills!</li>"}</ul>

            <h4>Why These Skills Matter</h4>
            <p>These skills are essential for performing strongly in ${careerTracks[field].title}. 
               Improving these areas will increase your job readiness and your hiring chances.</p>
        </div>
    `;
}

// frontend/js/learning-roadmap.js - Professional with Skill Assessment

const API_BASE = "http://localhost:5000/api";

let userSkills = [];
let skillGaps = [];
let learningProgress = {};
let recommendedCourses = [];
let currentFilter = "all";

// Comprehensive skill categories
const skillCategories = {
    "Frontend Development": [
        "HTML", "CSS", "JavaScript", "TypeScript", "React", "Vue", "Angular", 
        "Tailwind CSS", "Bootstrap", "Sass", "jQuery", "Redux"
    ],
    "Backend Development": [
        "Node.js", "Express", "Python", "Django", "Flask", "Java", "Spring Boot",
        "PHP", "Ruby on Rails", "C#", ".NET", "Go"
    ],
    "Databases": [
        "SQL", "MySQL", "PostgreSQL", "MongoDB", "Redis", "Firebase",
        "Cassandra", "DynamoDB", "Oracle"
    ],
    "DevOps & Cloud": [
        "Docker", "Kubernetes", "AWS", "Azure", "GCP", "CI/CD", "Jenkins",
        "Git", "GitHub", "GitLab", "Linux", "Terraform"
    ],
    "Data Science & AI": [
        "Machine Learning", "Deep Learning", "TensorFlow", "PyTorch", "Pandas",
        "NumPy", "Scikit-learn", "Data Analysis", "Statistics", "Python"
    ],
    "Mobile Development": [
        "React Native", "Flutter", "Swift", "Kotlin", "Android", "iOS",
        "Xamarin", "Ionic"
    ],
    "Other Skills": [
        "REST API", "GraphQL", "Microservices", "Testing", "Agile", "Scrum",
        "Problem Solving", "Data Structures", "Algorithms"
    ]
};

// Comprehensive course database
const courseDatabase = {
    "HTML": [
        { title: "HTML Full Course for Beginners", platform: "YouTube", url: "https://www.youtube.com/watch?v=pQN-pnXPaVg", duration: "4 hours", level: "Beginner" },
        { title: "HTML and CSS for Beginners", platform: "Udemy", url: "https://www.udemy.com/course/html-and-css-for-beginners-crash-course/", duration: "5 hours", level: "Beginner" }
    ],
    "CSS": [
        { title: "CSS Tutorial - Zero to Hero", platform: "YouTube", url: "https://www.youtube.com/watch?v=1Rs2ND1ryYc", duration: "6 hours", level: "Beginner" },
        { title: "Advanced CSS and Sass", platform: "Udemy", url: "https://www.udemy.com/course/advanced-css-and-sass/", duration: "28 hours", level: "Advanced" }
    ],
    "JavaScript": [
        { title: "JavaScript Tutorial for Beginners", platform: "YouTube", url: "https://www.youtube.com/watch?v=W6NZfCO5SIk", duration: "1 hour", level: "Beginner" },
        { title: "The Complete JavaScript Course", platform: "Udemy", url: "https://www.udemy.com/course/the-complete-javascript-course/", duration: "69 hours", level: "All Levels" }
    ],
    "TypeScript": [
        { title: "TypeScript Course for Beginners", platform: "YouTube", url: "https://www.youtube.com/watch?v=BwuLxPH8IDs", duration: "1.5 hours", level: "Beginner" },
        { title: "Understanding TypeScript", platform: "Udemy", url: "https://www.udemy.com/course/understanding-typescript/", duration: "15 hours", level: "All Levels" }
    ],
    "React": [
        { title: "React JS Full Course 2024", platform: "YouTube", url: "https://www.youtube.com/watch?v=b9eMGE7QtTk", duration: "5 hours", level: "Beginner" },
        { title: "React - The Complete Guide", platform: "Udemy", url: "https://www.udemy.com/course/react-the-complete-guide-incl-redux/", duration: "48 hours", level: "All Levels" }
    ],
    "Node.js": [
        { title: "Node.js Full Course for Beginners", platform: "YouTube", url: "https://www.youtube.com/watch?v=f2EqECiTBL8", duration: "8 hours", level: "Beginner" },
        { title: "NodeJS - The Complete Guide", platform: "Udemy", url: "https://www.udemy.com/course/nodejs-the-complete-guide/", duration: "36 hours", level: "All Levels" }
    ],
    "Python": [
        { title: "Python for Beginners", platform: "YouTube", url: "https://www.youtube.com/watch?v=rfscVS0vtbw", duration: "4.5 hours", level: "Beginner" },
        { title: "Complete Python Bootcamp", platform: "Udemy", url: "https://www.udemy.com/course/complete-python-bootcamp/", duration: "22 hours", level: "All Levels" }
    ],
    "MongoDB": [
        { title: "MongoDB Crash Course", platform: "YouTube", url: "https://www.youtube.com/watch?v=-56x56UppqQ", duration: "30 mins", level: "Beginner" },
        { title: "MongoDB - The Complete Guide", platform: "Udemy", url: "https://www.udemy.com/course/mongodb-the-complete-developers-guide/", duration: "16 hours", level: "All Levels" }
    ],
    "Docker": [
        { title: "Docker Tutorial for Beginners", platform: "YouTube", url: "https://www.youtube.com/watch?v=fqMOX6JJhGo", duration: "3 hours", level: "Beginner" },
        { title: "Docker Mastery", platform: "Udemy", url: "https://www.udemy.com/course/docker-mastery/", duration: "19 hours", level: "All Levels" }
    ],
    "AWS": [
        { title: "AWS Certified Cloud Practitioner", platform: "YouTube", url: "https://www.youtube.com/watch?v=SOTamWNgDKc", duration: "4 hours", level: "Beginner" },
        { title: "AWS Certified Solutions Architect", platform: "Udemy", url: "https://www.udemy.com/course/aws-certified-solutions-architect-associate/", duration: "24 hours", level: "Intermediate" }
    ],
    "Machine Learning": [
        { title: "Machine Learning Course - Andrew Ng", platform: "Coursera", url: "https://www.coursera.org/learn/machine-learning", duration: "60 hours", level: "Intermediate" },
        { title: "Machine Learning A-Z", platform: "Udemy", url: "https://www.udemy.com/course/machinelearning/", duration: "44 hours", level: "All Levels" }
    ],
    "SQL": [
        { title: "SQL Tutorial - Full Course", platform: "YouTube", url: "https://www.youtube.com/watch?v=HXV3zeQKqGY", duration: "4 hours", level: "Beginner" },
        { title: "The Complete SQL Bootcamp", platform: "Udemy", url: "https://www.udemy.com/course/the-complete-sql-bootcamp/", duration: "9 hours", level: "All Levels" }
    ]
};

window.onload = async function() {
    await loadUserSkills();
    await loadLearningProgress();
    generateRecommendations();
    displayCourses();
    updateStats();
};

async function loadUserSkills() {
    const token = localStorage.getItem("token");
    if (!token) {
        window.location.href = "/login.html";
        return;
    }
    
    try {
        const res = await fetch(`${API_BASE}/learning/user-skills`, {
            headers: { "Authorization": `Bearer ${token}` }
        });
        
        if (res.ok) {
            const data = await res.json();
            userSkills = data.skills || [];
        }
    } catch (error) {
        console.error("Error loading skills:", error);
    }
}

async function loadLearningProgress() {
    const token = localStorage.getItem("token");
    if (!token) return;
    
    try {
        const res = await fetch(`${API_BASE}/learning/progress`, {
            headers: { "Authorization": `Bearer ${token}` }
        });
        
        if (res.ok) {
            const data = await res.json();
            learningProgress = data.progress || {};
        }
    } catch (error) {
        console.error("Error loading progress:", error);
    }
}

function openAssessment() {
    const modal = document.getElementById("assessmentModal");
    const modalBody = document.getElementById("modalBody");
    
    // Generate skill selection UI
    let html = '';
    for (const [category, skills] of Object.entries(skillCategories)) {
        html += `
            <div class="skill-category">
                <div class="category-title">
                    <span>${getCategoryIcon(category)}</span>
                    <span>${category}</span>
                </div>
                <div class="skill-grid">
        `;
        
        skills.forEach(skill => {
            const isChecked = userSkills.includes(skill);
            html += `
                <div class="skill-checkbox ${isChecked ? 'checked' : ''}" onclick="toggleSkill(this, '${skill}')">
                    <input type="checkbox" id="skill-${skill}" ${isChecked ? 'checked' : ''} onclick="event.stopPropagation()">
                    <label for="skill-${skill}">${skill}</label>
                </div>
            `;
        });
        
        html += `
                </div>
            </div>
        `;
    }
    
    modalBody.innerHTML = html;
    modal.style.display = "block";
}

function getCategoryIcon(category) {
    const icons = {
        "Frontend Development": "🎨",
        "Backend Development": "⚙️",
        "Databases": "🗄️",
        "DevOps & Cloud": "☁️",
        "Data Science & AI": "🤖",
        "Mobile Development": "📱",
        "Other Skills": "💡"
    };
    return icons[category] || "📚";
}

function toggleSkill(element, skill) {
    const checkbox = element.querySelector('input[type="checkbox"]');
    checkbox.checked = !checkbox.checked;
    
    if (checkbox.checked) {
        element.classList.add('checked');
        if (!userSkills.includes(skill)) {
            userSkills.push(skill);
        }
    } else {
        element.classList.remove('checked');
        userSkills = userSkills.filter(s => s !== skill);
    }
}

function closeAssessment() {
    document.getElementById("assessmentModal").style.display = "none";
}

async function saveAssessment() {
    const token = localStorage.getItem("token");
    if (!token) return;
    
    try {
        const res = await fetch(`${API_BASE}/learning/save-skills`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${token}`
            },
            body: JSON.stringify({ skills: userSkills })
        });
        
        if (res.ok) {
            closeAssessment();
            generateRecommendations();
            displayCourses();
            updateStats();
            alert(`Great! We found ${recommendedCourses.length} courses to help you grow your skills.`);
        }
    } catch (error) {
        console.error("Error saving skills:", error);
        alert("Failed to save assessment");
    }
}

function generateRecommendations() {
    recommendedCourses = [];
    
    // Get all possible skills
    const allSkills = Object.values(skillCategories).flat();
    
    // Find skill gaps
    skillGaps = allSkills.filter(skill => !userSkills.includes(skill));
    
    // Generate course recommendations for skill gaps
    skillGaps.forEach(skill => {
        const courses = courseDatabase[skill] || [];
        courses.forEach(course => {
            const courseId = `${skill}-${course.title}`;
            const progress = learningProgress[courseId] || {
                status: "Not Started",
                progress: 0
            };
            
            recommendedCourses.push({
                id: courseId,
                skill,
                ...course,
                ...progress
            });
        });
    });
}

function displayCourses() {
    const container = document.getElementById("coursesContainer");
    
    let filteredCourses = recommendedCourses;
    
    if (currentFilter !== "all") {
        filteredCourses = recommendedCourses.filter(c => c.status === currentFilter);
    }
    
    if (filteredCourses.length === 0) {
        container.innerHTML = `
            <div class="empty-state">
                <div class="empty-state-icon">${userSkills.length === 0 ? '🎯' : '🎉'}</div>
                <h3>${userSkills.length === 0 ? 'No Courses Yet' : 'No Courses Match Filter'}</h3>
                <p>${userSkills.length === 0 ? 'Take the skill assessment to get personalized recommendations' : 'Try a different filter or take the assessment again'}</p>
            </div>
        `;
        return;
    }
    
    container.innerHTML = filteredCourses.map(course => `
        <div class="course-card">
            <div class="course-header">
                <div class="course-title">${course.title}</div>
                <span class="platform-badge ${course.platform.toLowerCase()}">${course.platform}</span>
            </div>
            
            <span class="skill-badge">🎯 ${course.skill}</span>
            
            <div class="course-meta">
                <span>⏱️ ${course.duration}</span>
                <span>📊 ${course.level}</span>
            </div>
            
            <a href="${course.url}" target="_blank" class="course-link">
                🔗 Start Learning →
            </a>
            
            <div class="progress-section">
                <div class="progress-bar">
                    <div class="progress-fill" style="width: ${course.progress}%"></div>
                </div>
                <div style="display: flex; justify-content: space-between; font-size: 12px; color: #7f8c8d; margin-bottom: 10px;">
                    <span>${course.progress}% Complete</span>
                    <span>${course.status}</span>
                </div>
                
                <div class="status-controls">
                    <button class="status-btn ${course.status === 'Not Started' ? 'active' : ''}" 
                            onclick="updateStatus('${course.id}', 'Not Started', '${course.skill}', '${course.title}', '${course.url}', '${course.platform}')">
                        Not Started
                    </button>
                    <button class="status-btn ${course.status === 'In Progress' ? 'active' : ''}" 
                            onclick="updateStatus('${course.id}', 'In Progress', '${course.skill}', '${course.title}', '${course.url}', '${course.platform}')">
                        In Progress
                    </button>
                    <button class="status-btn ${course.status === 'Completed' ? 'active' : ''}" 
                            onclick="updateStatus('${course.id}', 'Completed', '${course.skill}', '${course.title}', '${course.url}', '${course.platform}')">
                        Completed
                    </button>
                </div>
            </div>
        </div>
    `).join('');
}

async function updateStatus(courseId, status, skill, title, url, platform) {
    const token = localStorage.getItem("token");
    if (!token) return;
    
    const course = recommendedCourses.find(c => c.id === courseId);
    if (!course) return;
    
    try {
        const res = await fetch(`${API_BASE}/learning/update-status`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${token}`
            },
            body: JSON.stringify({
                courseId,
                status,
                courseTitle: title,
                courseUrl: url,
                platform: platform,
                skill: skill
            })
        });
        
        if (res.ok) {
            course.status = status;
            if (status === "Completed") {
                course.progress = 100;
            } else if (status === "In Progress" && course.progress === 0) {
                course.progress = 10;
            }
            displayCourses();
            updateStats();
        }
    } catch (error) {
        console.error("Error updating status:", error);
    }
}

function filterCourses() {
    currentFilter = document.getElementById("statusFilter").value;
    displayCourses();
}

function updateStats() {
    const total = recommendedCourses.length;
    const inProgress = recommendedCourses.filter(c => c.status === "In Progress").length;
    const completed = recommendedCourses.filter(c => c.status === "Completed").length;
    
    const totalProgress = recommendedCourses.reduce((sum, c) => sum + (c.progress || 0), 0);
    const avgProgress = total > 0 ? Math.round(totalProgress / total) : 0;
    
    document.getElementById("totalCourses").textContent = total;
    document.getElementById("inProgressCourses").textContent = inProgress;
    document.getElementById("completedCourses").textContent = completed;
    document.getElementById("avgProgress").textContent = avgProgress + "%";
}
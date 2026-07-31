// ============================================
// FRONTEND-ONLY RESUME ANALYSIS
// No backend required - works in browser
// ============================================

let selectedFile = null;

// File Selection Handler
document.getElementById('resumeFile')?.addEventListener('change', function (e) {
    const file = e.target.files[0];

    if (!file) return;

    // Validate file type
    const allowedTypes = ['application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'];
    if (!allowedTypes.includes(file.type)) {
        alert('❌ Please upload a PDF or Word document');
        return;
    }

    // Validate file size (max 5MB)
    if (file.size > 5 * 1024 * 1024) {
        alert('❌ File size must be less than 5MB');
        return;
    }

    selectedFile = file;

    // Update UI
    const uploadArea = document.querySelector('.upload-area');
    const fileName = document.getElementById('fileName');
    const fileSize = document.getElementById('fileSize');
    const fileIcon = document.getElementById('fileIcon');
    const analyzeBtn = document.getElementById('analyzeBtn');

    // Update display
    uploadArea.classList.add('has-file');
    fileName.textContent = file.name;
    fileSize.textContent = `✓ Ready to analyze (${(file.size / 1024).toFixed(1)} KB)`;

    // Update icon based on file type
    if (file.type === 'application/pdf') {
        fileIcon.innerHTML = '<i class="bx bxs-file-pdf" style="color:#ef4444; font-size:48px;"></i>';
    } else {
        fileIcon.innerHTML = '<i class="bx bxs-file-doc" style="color:#3b82f6; font-size:48px;"></i>';
    }

    // Enable analyze button
    analyzeBtn.disabled = false;
    analyzeBtn.classList.add('active');
});

// Analyze Resume Function
async function analyzeResume() {
    if (!selectedFile) {
        alert('❌ Please upload a resume first');
        return;
    }

    const analyzeBtn = document.getElementById('analyzeBtn');

    // Hide results, show loading
    document.getElementById('resultsArea').style.display = 'none';
    document.getElementById('loadingState').style.display = 'block';

    // Update button
    analyzeBtn.innerHTML = '<i class="bx bx-loader-alt bx-spin"></i> <span>Analyzing...</span>';
    analyzeBtn.disabled = true;
    analyzeBtn.classList.remove('active');

    try {
        // Read the file content
        const fileContent = await readFileContent(selectedFile);
        
        // Simulate AI analysis (2 second delay for realism)
        await new Promise(resolve => setTimeout(resolve, 2000));
        
        // Analyze the content
        const analysis = analyzeResumeContent(fileContent, selectedFile.name);
        
        // Hide loading
        document.getElementById('loadingState').style.display = 'none';

        // Reset button
        analyzeBtn.innerHTML = '<i class="bx bx-analyse"></i> <span>Analyze Another</span>';
        analyzeBtn.disabled = false;
        analyzeBtn.classList.add('active');

        // Display results
        displayResults(analysis);
        
    } catch (error) {
        console.error('❌ Analysis error:', error);
        document.getElementById('loadingState').style.display = 'none';
        analyzeBtn.innerHTML = '<i class="bx bx-analyse"></i> <span>Analyze Resume</span>';
        analyzeBtn.disabled = false;
        alert("❌ Error analyzing resume. Please try again.");
    }
}

// Read file content
function readFileContent(file) {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        
        reader.onload = function(e) {
            resolve(e.target.result);
        };
        
        reader.onerror = function(e) {
            reject(new Error('Failed to read file'));
        };
        
        // Read as text for simple analysis
        reader.readAsText(file);
    });
}

// Analyze resume content
function analyzeResumeContent(content, fileName) {
    const contentLower = content.toLowerCase();
    
    // Define skill keywords
    const skillCategories = {
        'Programming Languages': ['javascript', 'python', 'java', 'c++', 'c#', 'ruby', 'php', 'swift', 'kotlin', 'go', 'rust', 'typescript', 'scala'],
        'Web Technologies': ['html', 'css', 'react', 'angular', 'vue', 'node.js', 'express', 'django', 'flask', 'spring', 'asp.net', 'jquery', 'bootstrap', 'tailwind'],
        'Databases': ['mysql', 'postgresql', 'mongodb', 'redis', 'oracle', 'sql server', 'dynamodb', 'cassandra', 'firebase', 'sqlite'],
        'Cloud & DevOps': ['aws', 'azure', 'google cloud', 'gcp', 'docker', 'kubernetes', 'jenkins', 'gitlab', 'github actions', 'terraform', 'ansible'],
        'Data Science & AI': ['machine learning', 'deep learning', 'tensorflow', 'pytorch', 'scikit-learn', 'pandas', 'numpy', 'data analysis', 'nlp', 'computer vision'],
        'Mobile Development': ['android', 'ios', 'react native', 'flutter', 'xamarin', 'ionic'],
        'Other Skills': ['git', 'agile', 'scrum', 'rest api', 'graphql', 'microservices', 'testing', 'ci/cd', 'linux', 'security']
    };
    
    // Extract skills
    let foundSkills = [];
    let skillsByCategory = {};
    
    for (let category in skillCategories) {
        skillsByCategory[category] = [];
        skillCategories[category].forEach(skill => {
            if (contentLower.includes(skill.toLowerCase())) {
                foundSkills.push(skill.charAt(0).toUpperCase() + skill.slice(1));
                skillsByCategory[category].push(skill.charAt(0).toUpperCase() + skill.slice(1));
            }
        });
    }
    
    // Remove empty categories
    for (let category in skillsByCategory) {
        if (skillsByCategory[category].length === 0) {
            delete skillsByCategory[category];
        }
    }
    
    // Determine role based on skills
    let suggestedRole = determineRole(foundSkills);
    
    // Calculate score
    let score = calculateScore(foundSkills, contentLower);
    
    // Generate insights
    let insights = generateInsights(foundSkills, skillsByCategory, contentLower);
    
    // Missing skills recommendations
    let missingSkills = getMissingSkills(foundSkills, suggestedRole);
    
    return {
        skills: foundSkills,
        skillsByCategory: skillsByCategory,
        role: suggestedRole,
        score: score,
        insights: insights,
        missingSkills: missingSkills,
        fileName: fileName
    };
}

// Determine role based on skills
function determineRole(skills) {
    const skillsLower = skills.map(s => s.toLowerCase());
    
    const rolePatterns = {
        'Full Stack Developer': ['javascript', 'node.js', 'react', 'mongodb', 'express'],
        'Frontend Developer': ['react', 'angular', 'vue', 'css', 'html', 'javascript'],
        'Backend Developer': ['node.js', 'python', 'java', 'spring', 'django', 'sql'],
        'Data Scientist': ['python', 'machine learning', 'pandas', 'tensorflow', 'data analysis'],
        'DevOps Engineer': ['docker', 'kubernetes', 'aws', 'jenkins', 'terraform'],
        'Mobile Developer': ['react native', 'flutter', 'android', 'ios', 'kotlin'],
        'Machine Learning Engineer': ['machine learning', 'tensorflow', 'pytorch', 'python', 'deep learning']
    };
    
    let maxMatches = 0;
    let bestRole = 'Software Developer';
    
    for (let role in rolePatterns) {
        let matches = rolePatterns[role].filter(skill => 
            skillsLower.some(s => s.includes(skill))
        ).length;
        
        if (matches > maxMatches) {
            maxMatches = matches;
            bestRole = role;
        }
    }
    
    return bestRole;
}

// Calculate score
function calculateScore(skills, content) {
    let score = 50; // Base score
    
    // Skills count (max 30 points)
    score += Math.min(skills.length * 2, 30);
    
    // Experience indicators (max 15 points)
    if (content.includes('experience') || content.includes('work')) score += 5;
    if (content.includes('project')) score += 5;
    if (content.includes('education') || content.includes('degree')) score += 5;
    
    // Professional elements (max 5 points)
    if (content.includes('github') || content.includes('portfolio')) score += 3;
    if (content.includes('certification')) score += 2;
    
    return Math.min(score, 100);
}

// Generate insights
function generateInsights(skills, skillsByCategory, content) {
    let insights = [];
    
    // Positive insights
    if (skills.length > 10) {
        insights.push({
            type: 'positive',
            icon: 'bxs-check-circle',
            color: '#22c55e',
            text: `Strong technical foundation with ${skills.length} identified skills`
        });
    }
    
    if (skillsByCategory['Web Technologies'] && skillsByCategory['Web Technologies'].length > 3) {
        insights.push({
            type: 'positive',
            icon: 'bxs-check-circle',
            color: '#22c55e',
            text: 'Excellent expertise in web development technologies'
        });
    }
    
    if (content.includes('project')) {
        insights.push({
            type: 'positive',
            icon: 'bxs-check-circle',
            color: '#22c55e',
            text: 'Good demonstration of practical project experience'
        });
    }
    
    // Improvement suggestions
    if (!skillsByCategory['Cloud & DevOps'] || skillsByCategory['Cloud & DevOps'].length === 0) {
        insights.push({
            type: 'warning',
            icon: 'bxs-error-circle',
            color: '#f59e0b',
            text: 'Consider adding cloud computing skills (AWS, Azure, or GCP)'
        });
    }
    
    if (skills.length < 8) {
        insights.push({
            type: 'warning',
            icon: 'bxs-error-circle',
            color: '#f59e0b',
            text: 'Expand your skill set to increase job opportunities'
        });
    }
    
    // Additional suggestions
    if (!content.includes('github') && !content.includes('portfolio')) {
        insights.push({
            type: 'info',
            icon: 'bxs-up-arrow-circle',
            color: '#60a5fa',
            text: 'Add GitHub profile or portfolio link to strengthen your resume'
        });
    }
    
    return insights;
}

// Get missing skills
function getMissingSkills(foundSkills, role) {
    const recommendedSkillsByRole = {
        'Full Stack Developer': ['Docker', 'Kubernetes', 'TypeScript', 'GraphQL', 'Redis'],
        'Frontend Developer': ['TypeScript', 'Next.js', 'Redux', 'Webpack', 'Jest'],
        'Backend Developer': ['Docker', 'Microservices', 'Redis', 'GraphQL', 'Kubernetes'],
        'Data Scientist': ['Deep Learning', 'TensorFlow', 'PyTorch', 'R', 'Tableau'],
        'DevOps Engineer': ['Terraform', 'Ansible', 'Prometheus', 'Grafana', 'ELK Stack'],
        'Mobile Developer': ['Firebase', 'Push Notifications', 'App Store Optimization', 'UI/UX'],
        'Software Developer': ['Git', 'Testing', 'CI/CD', 'Agile', 'REST API']
    };
    
    const recommended = recommendedSkillsByRole[role] || recommendedSkillsByRole['Software Developer'];
    const foundSkillsLower = foundSkills.map(s => s.toLowerCase());
    
    return recommended.filter(skill => 
        !foundSkillsLower.some(fs => fs.includes(skill.toLowerCase()))
    );
}

// Display Results
function displayResults(analysis) {
    document.getElementById('resultsArea').style.display = 'block';

    // Display skills by category
    const skillsContainer = document.getElementById('skillsList');
    skillsContainer.innerHTML = '';
    
    if (Object.keys(analysis.skillsByCategory).length > 0) {
        for (let category in analysis.skillsByCategory) {
            const categoryDiv = document.createElement('div');
            categoryDiv.style.marginBottom = '15px';
            
            const categoryTitle = document.createElement('div');
            categoryTitle.style.fontSize = '12px';
            categoryTitle.style.fontWeight = '600';
            categoryTitle.style.color = '#64748b';
            categoryTitle.style.marginBottom = '8px';
            categoryTitle.textContent = category;
            categoryDiv.appendChild(categoryTitle);
            
            const skillsDiv = document.createElement('div');
            skillsDiv.style.display = 'flex';
            skillsDiv.style.flexWrap = 'wrap';
            skillsDiv.style.gap = '8px';
            
            analysis.skillsByCategory[category].forEach(skill => {
                const skillTag = document.createElement('span');
                skillTag.className = 'skill-tag';
                skillTag.textContent = skill;
                skillsDiv.appendChild(skillTag);
            });
            
            categoryDiv.appendChild(skillsDiv);
            skillsContainer.appendChild(categoryDiv);
        }
    } else {
        skillsContainer.innerHTML = '<p style="color: #94a3b8;">No skills detected. Make sure your resume contains technical keywords.</p>';
    }

    // Display role
    document.getElementById('roleMatch').innerText = analysis.role;

    // Display score
    document.getElementById('scoreDisplay').innerText = `${analysis.score}/100`;

    // Display insights
    const insightsList = document.getElementById('insightsList');
    insightsList.innerHTML = '';
    
    analysis.insights.forEach(insight => {
        insightsList.innerHTML += `
            <div class="list-item">
                <i class='bx ${insight.icon}' style="color:${insight.color};"></i>
                <span>${insight.text}</span>
            </div>
        `;
    });

    // Save to localStorage
    localStorage.setItem('resume_status', 'Uploaded');
    localStorage.setItem('skills_found', JSON.stringify(analysis.skills));
    localStorage.setItem('skills_missing', JSON.stringify(analysis.missingSkills));
    localStorage.setItem('readiness_score', analysis.score);
    
    localStorage.setItem('resumeAnalysis', JSON.stringify({
        skills: analysis.skills,
        role: analysis.role,
        score: analysis.score,
        fileName: analysis.fileName
    }));
    
    console.log('✅ Resume analyzed successfully:', analysis);
}

// Drag and Drop Support
const uploadArea = document.querySelector('.upload-area');

if (uploadArea) {
    ['dragenter', 'dragover', 'dragleave', 'drop'].forEach(eventName => {
        uploadArea.addEventListener(eventName, preventDefaults, false);
    });

    function preventDefaults(e) {
        e.preventDefault();
        e.stopPropagation();
    }

    ['dragenter', 'dragover'].forEach(eventName => {
        uploadArea.addEventListener(eventName, () => {
            uploadArea.style.borderColor = '#667eea';
            uploadArea.style.background = '#f8f9ff';
        }, false);
    });

    ['dragleave', 'drop'].forEach(eventName => {
        uploadArea.addEventListener(eventName, () => {
            uploadArea.style.borderColor = '#e0e7ff';
            uploadArea.style.background = 'white';
        }, false);
    });

    uploadArea.addEventListener('drop', (e) => {
        const files = e.dataTransfer.files;
        if (files.length > 0) {
            document.getElementById('resumeFile').files = files;
            document.getElementById('resumeFile').dispatchEvent(new Event('change'));
        }
    }, false);
}
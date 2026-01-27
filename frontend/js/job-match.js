document.getElementById("interestSelect").addEventListener("change", showJobs);

const jobData = {
    "machine-learning": {
        title: "Machine Learning / AI",
        jobs: [
            {
                role: "Machine Learning Engineer",
                salary: "₹8–22 LPA",
                companies: ["Google", "Amazon", "Nvidia", "OpenAI"],
                skills: ["Python", "TensorFlow", "Data Structures", "ML Algorithms"],
                scope: "ML Engineers are in massive demand with 40% YoY job growth."
            },
            {
                role: "AI Researcher",
                salary: "₹10–35 LPA",
                companies: ["DeepMind", "Meta AI", "Microsoft Research"],
                skills: ["Python", "Deep Learning", "Maths", "Research Papers"],
                scope: "Top-tier role with very high salaries and global opportunities."
            }
        ]
    },

    "web-development": {
        title: "Web Development",
        jobs: [
            {
                role: "Full Stack Developer",
                salary: "₹5–18 LPA",
                companies: ["TCS", "Infosys", "Swiggy", "Flipkart"],
                skills: ["HTML", "CSS", "JavaScript", "React", "Node.js"],
                scope: "Most in-demand role in India with stable career growth."
            },
            {
                role: "Frontend Developer",
                salary: "₹4–14 LPA",
                companies: ["Google", "Zomato", "Razorpay"],
                skills: ["JavaScript", "React", "UI/UX Basics"],
                scope: "Great for creative + technical individuals."
            }
        ]
    },

    "app-development": {
        title: "Mobile App Development",
        jobs: [
            {
                role: "Android Developer",
                salary: "₹4–15 LPA",
                companies: ["Samsung", "Paytm", "Meesho"],
                skills: ["Kotlin", "Java", "Android Studio"],
                scope: "Huge demand because India has 700M smartphone users."
            },
            {
                role: "iOS Developer",
                salary: "₹6–20 LPA",
                companies: ["Apple", "Uber", "Cred"],
                skills: ["Swift", "Xcode", "UI Design"],
                scope: "Premium skill → Higher salaries."
            }
        ]
    },

    "cybersecurity": {
        title: "Cybersecurity",
        jobs: [
            {
                role: "Security Analyst",
                salary: "₹6–16 LPA",
                companies: ["Deloitte", "HackerOne", "Cisco"],
                skills: ["Networking", "Linux", "Pen-testing"],
                scope: "Explosive demand — 3.5M open roles globally."
            },
            {
                role: "Ethical Hacker",
                salary: "₹8–30 LPA",
                companies: ["BugCrowd", "Pentester Academy"],
                skills: ["BurpSuite", "Python", "Recon"],
                scope: "High-paying + remote opportunities."
            }
        ]
    },

    "cloud": {
        title: "Cloud Engineering",
        jobs: [
            {
                role: "Cloud Engineer",
                salary: "₹7–22 LPA",
                companies: ["AWS", "Google Cloud", "Azure"],
                skills: ["AWS/GCP", "Linux", "Networking"],
                scope: "Cloud market is growing 25% every year."
            },
            {
                role: "DevOps Engineer",
                salary: "₹6–20 LPA",
                companies: ["Netflix", "RedHat"],
                skills: ["Docker", "Kubernetes", "CI/CD"],
                scope: "Most valuable skill in software industry."
            }
        ]
    },

    "data-science": {
        title: "Data Science",
        jobs: [
            {
                role: "Data Scientist",
                salary: "₹10–28 LPA",
                companies: ["IBM", "Accenture", "Fractal Analytics"],
                skills: ["Python", "Statistics", "ML"],
                scope: "Top-3 highest paying tech job."
            },
            {
                role: "Data Analyst",
                salary: "₹4–12 LPA",
                companies: ["Deloitte", "Tata", "KPMG"],
                skills: ["Excel", "SQL", "Power BI"],
                scope: "Perfect entry role for freshers."
            }
        ]
    },

    "ui-ux": {
        title: "UI/UX Design",
        jobs: [
            {
                role: "UI/UX Designer",
                salary: "₹4–16 LPA",
                companies: ["Adobe", "Swiggy", "Byju’s"],
                skills: ["Figma", "Prototyping", "Creativity"],
                scope: "High demand in startups + MNCs."
            },
            {
                role: "Product Designer",
                salary: "₹6–22 LPA",
                companies: ["Google", "Microsoft"],
                skills: ["Design Thinking", "Wireframes"],
                scope: "One of the most future-proof creative roles."
            }
        ]
    },

    "digital-marketing": {
        title: "Digital Marketing",
        jobs: [
            {
                role: "SEO Specialist",
                salary: "₹3–10 LPA",
                companies: ["Moz", "Zomato"],
                skills: ["SEO", "Content Strategy"],
                scope: "High demand for website ranking professionals."
            },
            {
                role: "Social Media Manager",
                salary: "₹3–12 LPA",
                companies: ["Meesho", "Nykaa"],
                skills: ["Content", "Branding"],
                scope: "Fast-growing creative career."
            }
        ]
    }
};

function showJobs() {
    const interest = document.getElementById("interestSelect").value;
    const container = document.getElementById("jobResults");

    if (!interest) {
        container.innerHTML = "";
        return;
    }

    const data = jobData[interest];
    container.innerHTML = `<h2>${data.title}</h2>`;

    data.jobs.forEach(job => {
        container.innerHTML += `
            <div class="job-card">
                <h3>${job.role}</h3>
                <p><strong>Salary:</strong> ${job.salary}</p>
                <p><strong>Top Companies:</strong> ${job.companies.join(", ")}</p>
                <p><strong>Required Skills:</strong> ${job.skills.join(", ")}</p>
                <p><strong>Future Scope:</strong> ${job.scope}</p>
            </div>
        `;
    });
}

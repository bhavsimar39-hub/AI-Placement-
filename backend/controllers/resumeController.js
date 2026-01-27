// ===============================
// Complete Resume Controller with Debugging
// ===============================

import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import { createRequire } from "module";
import User from "../models/User.js";

// Fix CommonJS import for pdf-parse
const require = createRequire(import.meta.url);
const pdf = require("pdf-parse");

// Fix __dirname in ES Modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// ===============================
// Helper Functions
// ===============================

// Extract skills from resume text
function extractSkills(text) {
    const skillKeywords = [
        "JavaScript", "Python", "Java", "C++", "C#", "Ruby", "PHP", "Swift", "Kotlin",
        "React", "Angular", "Vue", "Node.js", "Express", "Django", "Flask", "Spring",
        "MongoDB", "SQL", "PostgreSQL", "MySQL", "Redis", "Firebase",
        "HTML", "CSS", "TypeScript", "Sass", "Tailwind",
        "Docker", "Kubernetes", "AWS", "Azure", "GCP", "Git", "GitHub",
        "REST", "GraphQL", "API", "Microservices",
        "Machine Learning", "AI", "TensorFlow", "PyTorch", "Data Science",
        "Agile", "Scrum", "CI/CD", "DevOps", "Linux", "Bash"
    ];

    const foundSkills = skillKeywords.filter(skill => 
        text.toLowerCase().includes(skill.toLowerCase())
    );

    return [...new Set(foundSkills)]; // Remove duplicates
}

// Match jobs based on detected skills
function matchJobs(skills) {
    const jobDatabase = [
        { 
            role: "Full Stack Developer", 
            requiredSkills: ["JavaScript", "React", "Node.js", "MongoDB", "Express"],
            description: "Build end-to-end web applications"
        },
        { 
            role: "Frontend Developer", 
            requiredSkills: ["HTML", "CSS", "JavaScript", "React", "TypeScript"],
            description: "Create responsive user interfaces"
        },
        { 
            role: "Backend Developer", 
            requiredSkills: ["Node.js", "Express", "MongoDB", "SQL", "API"],
            description: "Develop server-side applications"
        },
        { 
            role: "Java Developer", 
            requiredSkills: ["Java", "Spring", "SQL", "REST"],
            description: "Enterprise application development"
        },
        { 
            role: "Python Developer", 
            requiredSkills: ["Python", "Django", "Flask", "SQL"],
            description: "Backend and automation development"
        },
        { 
            role: "DevOps Engineer", 
            requiredSkills: ["Docker", "Kubernetes", "AWS", "CI/CD", "Linux"],
            description: "Infrastructure and deployment automation"
        },
        { 
            role: "Data Scientist", 
            requiredSkills: ["Python", "Machine Learning", "TensorFlow", "Data Science"],
            description: "Analyze data and build ML models"
        },
        { 
            role: "Mobile Developer", 
            requiredSkills: ["React", "JavaScript", "Swift", "Kotlin"],
            description: "Build mobile applications"
        },
        { 
            role: "Cloud Engineer", 
            requiredSkills: ["AWS", "Azure", "Docker", "Kubernetes"],
            description: "Design cloud infrastructure"
        },
        { 
            role: "ML Engineer", 
            requiredSkills: ["Python", "TensorFlow", "PyTorch", "AI"],
            description: "Deploy machine learning models"
        }
    ];

    const matches = jobDatabase.map(job => {
        const matchingSkills = job.requiredSkills.filter(skill => 
            skills.some(userSkill => userSkill.toLowerCase() === skill.toLowerCase())
        );
        
        const matchScore = Math.round((matchingSkills.length / job.requiredSkills.length) * 100);
        
        return {
            role: job.role,
            description: job.description,
            matchScore,
            matchingSkills,
            requiredSkills: job.requiredSkills
        };
    })
    .filter(job => job.matchScore > 0) // Only jobs with at least 1 matching skill
    .sort((a, b) => b.matchScore - a.matchScore); // Sort by best match first

    return matches;
}

// Analyze resume content
function analyzeResume(text) {
    const analysis = {
        strengths: [],
        weaknesses: [],
        experienceLevel: "Entry Level",
        projects: [],
        skills: []
    };

    // Detect skills
    analysis.skills = extractSkills(text);

    // Check for experience indicators
    const experienceKeywords = ["years of experience", "year of experience", "senior", "lead", "manager", "architect"];
    const hasExperience = experienceKeywords.some(keyword => 
        text.toLowerCase().includes(keyword)
    );
    
    // Check for years mentioned (1-10+)
    const yearsMatch = text.match(/(\d+)\+?\s*years?/i);
    if (yearsMatch) {
        const years = parseInt(yearsMatch[1]);
        if (years >= 5) {
            analysis.experienceLevel = "Senior";
        } else if (years >= 2) {
            analysis.experienceLevel = "Mid-level";
        } else {
            analysis.experienceLevel = "Junior";
        }
    } else if (hasExperience) {
        analysis.experienceLevel = "Experienced";
    }

    // Detect projects
    const projectKeywords = ["project", "developed", "built", "created", "implemented", "designed"];
    const projectMatches = projectKeywords.filter(keyword => 
        text.toLowerCase().includes(keyword)
    );
    if (projectMatches.length > 0) {
        analysis.projects.push(`${projectMatches.length} project indicator(s) found`);
    }

    // Analyze strengths
    if (analysis.skills.length >= 8) {
        analysis.strengths.push("Strong technical skill set with " + analysis.skills.length + " skills");
    } else if (analysis.skills.length >= 5) {
        analysis.strengths.push("Good technical skills identified");
    }
    
    if (text.length > 1500) {
        analysis.strengths.push("Detailed resume with comprehensive information");
    }
    
    if (text.toLowerCase().includes("achievement") || text.toLowerCase().includes("improved") || text.toLowerCase().includes("increased")) {
        analysis.strengths.push("Includes quantifiable achievements");
    }
    
    if (text.toLowerCase().includes("github") || text.toLowerCase().includes("portfolio")) {
        analysis.strengths.push("Includes portfolio/GitHub links");
    }

    // Analyze weaknesses
    if (analysis.skills.length < 3) {
        analysis.weaknesses.push("Limited technical skills - consider adding more relevant skills");
    }
    
    if (text.length < 500) {
        analysis.weaknesses.push("Resume is brief - add more details about experience and projects");
    }
    
    if (!text.toLowerCase().includes("summary") && !text.toLowerCase().includes("objective")) {
        analysis.weaknesses.push("Consider adding a professional summary at the top");
    }
    
    if (!text.toLowerCase().includes("education")) {
        analysis.weaknesses.push("Educational background not clearly mentioned");
    }

    // Add default messages if empty
    if (analysis.strengths.length === 0) {
        analysis.strengths.push("Resume processed successfully");
    }
    
    if (analysis.weaknesses.length === 0) {
        analysis.weaknesses.push("Keep adding more achievements and quantifiable results");
    }

    return analysis;
}

// ===============================
// Main Upload Handler
// ===============================

export const uploadResume = async (req, res) => {
    console.log("\n🔥 ===== RESUME UPLOAD STARTED =====");
    
    try {
        // Check authentication
        if (!req.userId) {
            console.log("❌ No user ID found - authentication failed");
            return res.status(401).json({
                success: false,
                message: "Authentication required"
            });
        }
        
        console.log("✅ User authenticated - ID:", req.userId);

        // Check file upload
        if (!req.file) {
            console.log("❌ No file uploaded");
            return res.status(400).json({
                success: false,
                message: "No file uploaded"
            });
        }

        console.log("✅ File received:", req.file.filename);
        console.log("📄 File size:", (req.file.size / 1024).toFixed(2), "KB");

        const filePath = path.join(__dirname, "..", "uploads", req.file.filename);
        console.log("📁 File path:", filePath);

        // Extract text from PDF
        console.log("📖 Extracting text from PDF...");
        const pdfBuffer = fs.readFileSync(filePath);
        const result = await pdf(pdfBuffer);
        const extractedText = result.text;
        
        console.log("✅ Text extracted - Length:", extractedText.length, "characters");
        console.log("📝 Preview:", extractedText.substring(0, 100) + "...");

        // Analyze resume
        console.log("\n🔍 Analyzing resume...");
        const analysis = analyzeResume(extractedText);
        console.log("✅ Skills detected:", analysis.skills);
        console.log("✅ Experience level:", analysis.experienceLevel);
        console.log("✅ Strengths:", analysis.strengths.length);
        console.log("✅ Weaknesses:", analysis.weaknesses.length);

        // Match jobs
        console.log("\n💼 Matching jobs...");
        const jobMatches = matchJobs(analysis.skills);
        console.log("✅ Jobs matched:", jobMatches.length);
        
        if (jobMatches.length > 0) {
            console.log("\n🎯 Top 3 Job Matches:");
            jobMatches.slice(0, 3).forEach((job, index) => {
                console.log(`   ${index + 1}. ${job.role} - ${job.matchScore}% match`);
            });
        }

        // Calculate readiness score (0-100)
        const readinessScore = Math.min(
            100,
            Math.round(
                (analysis.skills.length * 8) + // Skills contribute 8 points each
                (jobMatches.length * 3) + // Job matches contribute 3 points each
                (extractedText.length / 100) // Text length contributes
            )
        );
        console.log("📊 Readiness score calculated:", readinessScore);

        // Find skill gaps from top job matches
        console.log("\n🔍 Finding skill gaps...");
        const allRequiredSkills = new Set();
        jobMatches.slice(0, 5).forEach(job => {
            job.requiredSkills.forEach(skill => allRequiredSkills.add(skill));
        });
        
        const skillGaps = [...allRequiredSkills].filter(skill => 
            !analysis.skills.some(userSkill => 
                userSkill.toLowerCase() === skill.toLowerCase()
            )
        );
        console.log("✅ Skill gaps identified:", skillGaps.length);
        console.log("📋 Missing skills:", skillGaps.join(", "));

        // Save to database
        console.log("\n💾 Saving to database...");
        const updatedUser = await User.findByIdAndUpdate(
            req.userId,
            {
                resume: {
                    filename: req.file.filename,
                    uploadedAt: new Date(),
                    extractedText,
                    skills: analysis.skills,
                    experienceLevel: analysis.experienceLevel
                },
                readinessScore,
                jobMatches: jobMatches.map(j => ({
                    role: j.role,
                    matchScore: j.matchScore,
                    matchingSkills: j.matchingSkills,
                    requiredSkills: j.requiredSkills
                })),
                skillGaps
            },
            { new: true } // Return updated document
        );

        if (!updatedUser) {
            console.log("❌ User not found in database");
            return res.status(404).json({
                success: false,
                message: "User not found"
            });
        }

        console.log("✅ Database updated successfully!");
        console.log("✅ User:", updatedUser.email);
        
        console.log("\n🎉 ===== RESUME UPLOAD COMPLETED =====\n");

        // Send response
        return res.json({
            success: true,
            message: "Resume processed successfully",
            analysis,
            jobMatches,
            readinessScore,
            skillGaps: skillGaps.length
        });

    } catch (error) {
        console.error("\n❌ ===== RESUME UPLOAD FAILED =====");
        console.error("Error:", error.message);
        console.error("Stack:", error.stack);
        console.error("=====================================\n");
        
        return res.status(500).json({
            success: false,
            message: "Resume processing failed",
            error: error.message
        });
    }
};
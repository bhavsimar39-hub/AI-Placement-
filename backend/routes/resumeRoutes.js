import express from "express";
import multer from "multer";

const router = express.Router();

// Setup Multer for memory storage (no file saved to disk, just RAM)
const storage = multer.memoryStorage();
const upload = multer({ storage: storage });

router.post("/analyze", upload.single("resume"), async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({ success: false, message: "No file uploaded" });
        }

        console.log("📄 Analyzing Resume:", req.file.originalname);

        // ---------------------------------------------------------
        // MOCK AI DATA GENERATOR
        // In a real app, this data comes from OpenAI/Gemini API
        // ---------------------------------------------------------
        const mockResponse = {
            success: true,
            score: 85,
            
            // Data for the "Resume Upload" Page
            ai_analysis: {
                skills: ["React.js", "Node.js", "MongoDB", "Express", "Python"],
                role_match: "Full Stack Developer"
            },
            instant_results: {
                summary: "Strong Full Stack profile with good project experience.",
                strengths: ["Clean Code", "Modern Tech Stack (MERN)"],
                weaknesses: ["Cloud Architecture", "Containerization"]
            },

            // Data specifically for the "Skill Gap" Page
            skill_gap_profile: {
                current_skills: [
                    { name: "React.js", level: 90 },
                    { name: "Node.js", level: 75 },
                    { name: "Python", level: 60 },
                    { name: "MongoDB", level: 80 }
                ],
                missing_skills: [
                    { name: "Docker & Kubernetes", priority: "High" },
                    { name: "AWS / Cloud", priority: "High" },
                    { name: "System Design", priority: "Medium" },
                    { name: "Redis", priority: "Medium" }
                ],
                learning_path: [
                    { title: "Docker for Beginners", platform: "Udemy", hours: "10 hours" },
                    { title: "AWS Solutions Architect", platform: "A Cloud Guru", hours: "40 hours" },
                    { title: "System Design Interview", platform: "Educative", hours: "15 hours" }
                ]
            }
        };

        // Simulate a 2-second AI processing delay
        setTimeout(() => {
            res.json(mockResponse);
        }, 2000);

    } catch (error) {
        console.error("❌ Error:", error);
        res.status(500).json({ success: false, message: "Server error during analysis" });
    }
});

export default router;
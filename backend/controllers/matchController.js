// backend/controllers/matchController.js

export const jobMatchController = async (req, res) => {
    try {
        const { skills } = req.body;

        if (!skills || skills.length === 0) {
            return res.status(400).json({
                success: false,
                message: "Skills are required",
            });
        }

        // Dummy job match logic
        const jobs = [
            { role: "Java Developer", requiredSkills: ["Java", "Spring"] },
            { role: "Full Stack Developer", requiredSkills: ["JavaScript", "React", "Node.js"] },
            { role: "Backend Developer", requiredSkills: ["Node.js", "Express", "MongoDB"] },
        ];

        const matchedJobs = jobs.filter(job =>
            job.requiredSkills.some(skill => skills.includes(skill))
        );

        res.json({
            success: true,
            matchedJobs,
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Job matching failed",
        });
    }
};

// backend/controllers/readinessController.js

export const calculateReadiness = async (req, res) => {
    try {
        const { skillMatch, resumeQuality, cgpa, projects } = req.body;

        if (
            skillMatch === undefined ||
            resumeQuality === undefined ||
            cgpa === undefined ||
            projects === undefined
        ) {
            return res.status(400).json({
                success: false,
                message: "Missing values for readiness calculation",
            });
        }

        // Readiness formula
        const readinessScore =
            skillMatch * 0.4 +
            resumeQuality * 0.3 +
            cgpa * 0.2 +
            projects * 0.1;

        res.json({
            success: true,
            readinessScore,
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Failed to calculate readiness score",
        });
    }
};

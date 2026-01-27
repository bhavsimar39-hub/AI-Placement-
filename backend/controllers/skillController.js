// backend/controllers/skillController.js

export const getSkillGap = async (req, res) => {
    try {
        const { userSkills, requiredSkills } = req.body;

        const missingSkills = requiredSkills.filter(
            (skill) => !userSkills.includes(skill)
        );

        res.json({
            success: true,
            missingSkills,
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Skill gap calculation failed",
        });
    }
};

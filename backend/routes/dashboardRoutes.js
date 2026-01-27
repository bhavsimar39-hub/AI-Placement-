// Fixed dashboardRoutes.js - Now pulls real data from database

import express from "express";
import authMiddleware from "../middleware/authMiddleware.js";
import User from "../models/User.js";

const router = express.Router();

router.get("/data", authMiddleware, async (req, res) => {
    try {
        const userId = req.userId; // From auth middleware

        // Fetch user data from database
        const user = await User.findById(userId);

        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            });
        }

        // Build dashboard data from real user data
        const dashboardData = {
            resumeUploaded: !!user.resume?.filename,
            readiness: user.readinessScore || 0,
            jobMatches: user.jobMatches?.length || 0,
            skillGapCount: user.skillGaps?.length || 0,
            
            // For skill chart (top skills with dummy proficiency values)
            skillLabels: user.resume?.skills?.slice(0, 6) || [],
            skillValues: user.resume?.skills?.slice(0, 6).map(() => 
                Math.floor(Math.random() * 30) + 60 // Random 60-90 for visualization
            ) || [],

            // Additional useful data
            matchedJobs: user.jobMatches || [],
            skillGaps: user.skillGaps || [],
            experienceLevel: user.resume?.experienceLevel || "Entry Level"
        };

        res.json(dashboardData);

    } catch (err) {
        console.error("Dashboard error:", err);
        res.status(500).json({
            success: false,
            message: "Error loading dashboard data",
            error: err.message
        });
    }
});

export default router;
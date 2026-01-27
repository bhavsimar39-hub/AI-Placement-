// backend/routes/userRoutes.js

import express from "express";
import bcrypt from "bcryptjs";
import authMiddleware from "../middleware/authMiddleware.js";
import User from "../models/User.js";

const router = express.Router();

// Get notification settings
router.get("/notifications", authMiddleware, async (req, res) => {
    try {
        console.log("📥 GET /notifications - User ID:", req.userId);
        
        const user = await User.findById(req.userId).select("notifications");
        
        if (!user) {
            console.log("❌ User not found");
            return res.status(404).json({
                success: false,
                message: "User not found"
            });
        }

        console.log("✅ Notifications loaded:", user.notifications);

        res.json({
            success: true,
            emailNotifications: user.notifications?.email !== false,
            weeklyDigest: user.notifications?.weeklyDigest !== false,
            careerTips: user.notifications?.careerTips || false
        });

    } catch (error) {
        console.error("❌ Get notifications error:", error);
        res.status(500).json({
            success: false,
            message: "Failed to load notification settings",
            error: error.message
        });
    }
});

// Update notification settings
router.put("/notifications", authMiddleware, async (req, res) => {
    try {
        console.log("📝 PUT /notifications - User ID:", req.userId);
        console.log("📝 Request body:", req.body);
        
        const { emailNotifications, weeklyDigest, careerTips } = req.body;

        const updatedUser = await User.findByIdAndUpdate(
            req.userId,
            {
                notifications: {
                    email: emailNotifications,
                    weeklyDigest: weeklyDigest,
                    careerTips: careerTips
                }
            },
            { new: true }
        );

        if (!updatedUser) {
            console.log("❌ User not found");
            return res.status(404).json({
                success: false,
                message: "User not found"
            });
        }

        console.log("✅ Notifications updated successfully");

        res.json({
            success: true,
            message: "Notification preferences updated successfully"
        });

    } catch (error) {
        console.error("❌ Update notifications error:", error);
        res.status(500).json({
            success: false,
            message: "Failed to update notification settings",
            error: error.message
        });
    }
});

// Change password
router.put("/change-password", authMiddleware, async (req, res) => {
    try {
        console.log("🔐 PUT /change-password - User ID:", req.userId);
        
        const { currentPassword, newPassword } = req.body;

        // Validation
        if (!currentPassword || !newPassword) {
            console.log("❌ Missing password fields");
            return res.status(400).json({
                success: false,
                message: "Current password and new password are required"
            });
        }

        if (newPassword.length < 6) {
            console.log("❌ New password too short");
            return res.status(400).json({
                success: false,
                message: "New password must be at least 6 characters"
            });
        }

        // Get user with password
        const user = await User.findById(req.userId);

        if (!user) {
            console.log("❌ User not found");
            return res.status(404).json({
                success: false,
                message: "User not found"
            });
        }

        console.log("✅ User found:", user.email);

        // Verify current password
        console.log("🔍 Verifying current password...");
        const isPasswordValid = await bcrypt.compare(currentPassword, user.password);

        if (!isPasswordValid) {
            console.log("❌ Current password incorrect");
            return res.status(401).json({
                success: false,
                message: "Current password is incorrect"
            });
        }

        console.log("✅ Current password verified");

        // Hash new password
        console.log("🔒 Hashing new password...");
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(newPassword, salt);

        // Update password
        user.password = hashedPassword;
        await user.save();

        console.log("✅ Password changed successfully");

        res.json({
            success: true,
            message: "Password changed successfully"
        });

    } catch (error) {
        console.error("❌ Change password error:", error);
        console.error("Error stack:", error.stack);
        res.status(500).json({
            success: false,
            message: "Failed to change password",
            error: error.message
        });
    }
});

export default router;
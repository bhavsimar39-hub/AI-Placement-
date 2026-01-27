// Fixed resumeRoutes.js - Added auth middleware

import express from "express";
import multer from "multer";
import { uploadResume } from "../controllers/resumeController.js";
import authMiddleware from "../middleware/authMiddleware.js"; // IMPORTANT: Add this

const router = express.Router();

// Multer setup
const storage = multer.diskStorage({
    destination: "uploads/",
    filename: (req, file, cb) => {
        cb(null, Date.now() + "-" + file.originalname);
    }
});

const upload = multer({ 
    storage,
    fileFilter: (req, file, cb) => {
        // Only accept PDF files
        if (file.mimetype === "application/pdf") {
            cb(null, true);
        } else {
            cb(new Error("Only PDF files are allowed!"), false);
        }
    },
    limits: {
        fileSize: 5 * 1024 * 1024 // 5MB limit
    }
});

// Route with auth middleware - CRITICAL FIX
router.post("/upload", authMiddleware, upload.single("resume"), uploadResume);

export default router;
// backend/middleware/authMiddleware.js

import jwt from "jsonwebtoken";

const authMiddleware = (req, res, next) => {
    try {
        console.log("\n🔐 Auth Middleware Running...");
        
        // Get token from header
        const authHeader = req.headers.authorization;
        console.log("📥 Auth Header:", authHeader ? "Present" : "Missing");
        
        if (!authHeader || !authHeader.startsWith("Bearer ")) {
            console.log("❌ No Bearer token in header");
            return res.status(401).json({
                success: false,
                message: "No authentication token provided"
            });
        }

        // Extract token
        const token = authHeader.split(" ")[1];
        console.log("🎫 Token extracted:", token ? "Yes" : "No");
        console.log("📏 Token length:", token ? token.length : 0);

        if (!token || token === "null" || token === "undefined") {
            console.log("❌ Token is empty or invalid");
            return res.status(401).json({
                success: false,
                message: "Invalid token format"
            });
        }

        console.log("🔍 JWT_SECRET exists:", !!process.env.JWT_SECRET);
        console.log("🔍 JWT_SECRET length:", process.env.JWT_SECRET?.length || 0);

        // Verify token
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        console.log("✅ Token decoded successfully");
        console.log("👤 User ID from token:", decoded.userId || decoded.id);
        
        // Add user ID to request
        req.userId = decoded.userId || decoded.id;
        
        if (!req.userId) {
            console.log("❌ No userId in decoded token");
            return res.status(401).json({
                success: false,
                message: "Invalid token payload"
            });
        }

        console.log("✅ Auth successful - User ID:", req.userId);
        next();

    } catch (error) {
        console.error("❌ Auth Middleware Error:", error.message);
        console.error("Error name:", error.name);
        
        if (error.name === "TokenExpiredError") {
            return res.status(401).json({
                success: false,
                message: "Token expired - Please login again"
            });
        }
        
        if (error.name === "JsonWebTokenError") {
            console.error("JWT Error Details:", error);
            return res.status(401).json({
                success: false,
                message: "Invalid token - jwt malformed"
            });
        }
        
        return res.status(401).json({
            success: false,
            message: "Authentication failed: " + error.message
        });
    }
};

export default authMiddleware;
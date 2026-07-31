import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import jwt from "jsonwebtoken";
import nodemailer from "nodemailer";
import path from "path";
import { fileURLToPath } from "url";

// Database and Models
import connectDB from "./config/db.js";
import User from "./models/User.js";

// Routes Import
import authRoutes from "./routes/authRoutes.js";
import resumeRoutes from "./routes/resumeRoutes.js";
import analysisRoutes from "./routes/analysisRoutes.js";
import dashboardRoutes from "./routes/dashboardRoutes.js";
import userRoutes from "./routes/userRoutes.js";
import interviewRoutes from "./routes/interviewRoutes.js";
import learningRoutes from "./routes/learningRoutes.js";

// ==========================================
// 1. CONFIGURATION
// ==========================================
dotenv.config();
connectDB();

const app = express();

// Get directory name for ES modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// ==========================================
// 2. MIDDLEWARE
// ==========================================

// CORS - Allow requests from any origin (for development)
app.use(cors({
    origin: ["http://localhost:3000", "http://localhost:5000"], // Allow both ports
    methods: ["GET", "POST", "PUT", "DELETE", "PATCH"],
    credentials: true,
    allowedHeaders: ["Content-Type", "Authorization", "x-auth-token"]
}));

// Body Parsers
app.use(express.json({ limit: '10mb' })); // Parse JSON
app.use(express.urlencoded({ extended: true, limit: '10mb' })); // Parse URL-encoded data

// Request Logger (helps with debugging)
app.use((req, res, next) => {
    console.log(`${req.method} ${req.path}`);
    next();
});

// ==========================================
// 3. STATIC FILES (Serve Frontend)
// ==========================================
// This must come BEFORE API routes to serve HTML files
app.use(express.static(path.join(__dirname, "../frontend")));

// ==========================================
// 4. API ROUTES
// ==========================================
app.use("/api/auth", authRoutes);
app.use("/api/resume", resumeRoutes);
app.use("/api/analysis", analysisRoutes);
app.use("/api/dashboard", dashboardRoutes);
app.use("/api/user", userRoutes);
app.use("/api/interview", interviewRoutes);
app.use("/api/learning", learningRoutes);

// ==========================================
// 5. ROOT ROUTE & HEALTH CHECK
// ==========================================
app.get("/", (req, res) => {
    res.json({
        success: true,
        message: "✅ AI Placement Backend Running!",
        version: "1.0.0",
        endpoints: {
            auth: "/api/auth",
            resume: "/api/resume",
            analysis: "/api/analysis",
            dashboard: "/api/dashboard",
            user: "/api/user",
            interview: "/api/interview",
            learning: "/api/learning"
        }
    });
});

app.get("/health", (req, res) => {
    res.json({
        success: true,
        status: "healthy",
        database: "connected",
        timestamp: new Date().toISOString()
    });
});

// ==========================================
// 6. DEBUG & TEST TOOLS
// ==========================================

// Test Email Route
app.get("/test-email", async (req, res) => {
    const transporter = nodemailer.createTransport({
        service: "gmail",
        auth: {
            user: process.env.EMAIL_USER,
            pass: process.env.EMAIL_PASSWORD
        },
        tls: { rejectUnauthorized: false }
    });

    console.log("📧 Testing email with:", process.env.EMAIL_USER);

    try {
        await transporter.sendMail({
            from: `"AI Placement" <${process.env.EMAIL_USER}>`,
            to: process.env.EMAIL_USER,
            subject: "Test Email from AI Placement ✅",
            html: `
                <div style="font-family: Arial; padding: 40px; background: #f4f6fa;">
                    <div style="max-width: 600px; margin: 0 auto; background: white; padding: 40px; border-radius: 12px;">
                        <h1 style="color: #22c55e;">✅ Email is Working!</h1>
                        <p style="font-size: 16px; color: #4a5568;">Your email configuration is correct.</p>
                        <p style="font-size: 14px; color: #718096;">Sent at: ${new Date().toLocaleString()}</p>
                    </div>
                </div>
            `
        });
        console.log("✅ Test email sent successfully!");
        res.send(`
            <html>
            <head><style>
                body { font-family: Arial; padding: 50px; text-align: center; background: #f0fdf4; }
                .success { background: white; padding: 40px; border-radius: 12px; max-width: 600px; margin: 0 auto; }
                h1 { color: #22c55e; }
            </style></head>
            <body>
                <div class="success">
                    <h1>✅ Email Sent Successfully!</h1>
                    <p>Check your inbox: <strong>${process.env.EMAIL_USER}</strong></p>
                    <p>If you received the email, your configuration is working!</p>
                </div>
            </body>
            </html>
        `);
    } catch (error) {
        console.error("❌ Email error:", error);
        res.send(`
            <html>
            <head><style>
                body { font-family: Arial; padding: 50px; background: #fff5f5; }
                .error { background: white; padding: 40px; border-radius: 12px; max-width: 600px; margin: 0 auto; }
                h1 { color: #ef4444; }
            </style></head>
            <body>
                <div class="error">
                    <h1>❌ Email Error</h1>
                    <p><strong>Error:</strong> ${error.message}</p>
                    <ul style="text-align: left;">
                        <li>Check EMAIL_USER in .env: ${process.env.EMAIL_USER || 'NOT SET'}</li>
                        <li>Check EMAIL_PASSWORD length: ${process.env.EMAIL_PASSWORD?.length || 0} chars</li>
                        <li>Use Gmail App Password, not regular password</li>
                    </ul>
                </div>
            </body>
            </html>
        `);
    }
});

// Token Debugger Page
app.get("/api/test/debug-token", (req, res) => {
    res.send(`
        <html>
        <head>
            <title>Token Debugger</title>
            <style>
                body { font-family: Arial; padding: 50px; max-width: 800px; margin: 0 auto; }
                .box { background: #f5f5f5; padding: 20px; margin: 20px 0; border-radius: 8px; }
                button { padding: 12px 24px; background: #3498db; color: white; border: none; border-radius: 5px; cursor: pointer; margin: 5px; }
                button:hover { background: #2980b9; }
                .success { color: green; }
                .error { color: red; }
            </style>
        </head>
        <body>
            <h1>🔑 Token Debugger</h1>
            <div class="box">
                <h3>Current Token:</h3>
                <div id="token" style="word-break: break-all; font-size: 11px;">Checking...</div>
                <p>Length: <span id="length">0</span> characters</p>
            </div>
            <div class="box">
                <button onclick="clearToken()">🗑️ Clear Token</button>
                <button onclick="window.location.href='/api/test/get-token'">🔄 Generate New Token</button>
                <div id="status"></div>
            </div>
            <script>
                const token = localStorage.getItem("token");
                document.getElementById("token").innerHTML = token || "<span class='error'>No token found</span>";
                document.getElementById("length").innerHTML = token ? token.length : 0;
                
                function clearToken() {
                    localStorage.removeItem("token");
                    document.getElementById("status").innerHTML = "<p class='success'>✅ Token cleared!</p>";
                    setTimeout(() => location.reload(), 1000);
                }
            </script>
        </body>
        </html>
    `);
});

// Auto-Generate Test Token
app.get("/api/test/get-token", async (req, res) => {
    try {
        console.log("🔑 Generating test token...");

        const user = await User.findOne();
        if (!user) {
            return res.send(`
                <html>
                <head><title>Error</title></head>
                <body style="font-family: Arial; padding: 50px; text-align: center;">
                    <h1>❌ No Users Found</h1>
                    <p>Please signup first at <a href="/signup.html">Signup Page</a></p>
                </body>
                </html>
            `);
        }

        console.log("✅ User found:", user.email);

        const token = jwt.sign(
            { userId: user._id, email: user.email, role: user.role },
            process.env.JWT_SECRET || 'your_jwt_secret_key',
            { expiresIn: "30d" }
        );

        console.log("✅ Token generated successfully");

        res.send(`
            <html>
            <head>
                <title>Token Generated</title>
                <style>
                    body { font-family: Arial; padding: 50px; text-align: center; background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; }
                    .container { background: white; color: #333; padding: 40px; border-radius: 15px; max-width: 700px; margin: 0 auto; box-shadow: 0 10px 40px rgba(0,0,0,0.2); }
                    h1 { color: #22c55e; }
                    .token { background: #f8f9fa; padding: 15px; border-radius: 8px; word-break: break-all; font-size: 11px; margin: 20px 0; max-height: 150px; overflow-y: auto; }
                    .user-info { background: #e3f2fd; padding: 15px; border-radius: 8px; margin: 20px 0; }
                    .btn { background: #3498db; color: white; padding: 15px 30px; border: none; border-radius: 8px; cursor: pointer; text-decoration: none; display: inline-block; margin: 10px; }
                    .btn:hover { background: #2980b9; }
                    .success { color: #22c55e; font-size: 18px; margin: 10px 0; }
                </style>
            </head>
            <body>
                <div class="container">
                    <h1>✅ Token Generated!</h1>
                    <div class="user-info">
                        <strong>Logged in as:</strong><br>
                        ${user.name} (${user.email})
                    </div>
                    <div class="token">
                        <strong>Token (${token.length} chars):</strong><br>
                        ${token}
                    </div>
                    <div class="success" id="status">💾 Saving token...</div>
                    <a href="/dashboard.html" class="btn">Go to Dashboard</a>
                    <a href="/api/test/debug-token" class="btn" style="background: #e74c3c;">🔍 Debug Token</a>
                    <br><small style="color: #666; margin-top: 20px; display: block;">Token expires in 30 days</small>
                </div>
                <script>
                    localStorage.setItem("token", "${token}");
                    setTimeout(() => {
                        const saved = localStorage.getItem("token");
                        if (saved === "${token}") {
                            document.getElementById("status").innerHTML = "✅ Token saved successfully!";
                        } else {
                            document.getElementById("status").innerHTML = "❌ Token save failed!";
                            document.getElementById("status").style.color = "#ef4444";
                        }
                    }, 500);
                </script>
            </body>
            </html>
        `);
    } catch (error) {
        console.error("❌ Token generation error:", error);
        res.send(`
            <html>
            <head><title>Error</title></head>
            <body style="font-family: Arial; padding: 50px; text-align: center;">
                <h1>❌ Error</h1>
                <p>${error.message}</p>
            </body>
            </html>
        `);
    }
});

// ==========================================
// 7. 404 HANDLER
// ==========================================
app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: "Route not found",
        path: req.path
    });
});

// ==========================================
// 8. ERROR HANDLER
// ==========================================
app.use((err, req, res, next) => {
    console.error("Error:", err.stack);
    res.status(err.status || 500).json({
        success: false,
        message: err.message || "Something went wrong!",
        error: process.env.NODE_ENV === 'development' ? err.stack : undefined
    });
});

// ==========================================
// 9. START SERVER
// ==========================================
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`🚀 Server is running on port ${PORT}`);
    console.log(`🌐 Frontend: http://localhost:${PORT}`);
    console.log(`📡 API: http://localhost:${PORT}/api`);
    console.log(`🔑 Test Token: http://localhost:${PORT}/api/test/get-token`);
    console.log(`📧 Test Email: http://localhost:${PORT}/test-email`);
});

// Handle unhandled promise rejections
process.on('unhandledRejection', (err) => {
    console.error('❌ Unhandled Promise Rejection:', err);
    process.exit(1);
});

// Handle SIGTERM
process.on('SIGTERM', () => {
    console.log('👋 SIGTERM received, shutting down gracefully...');
    process.exit(0);
});
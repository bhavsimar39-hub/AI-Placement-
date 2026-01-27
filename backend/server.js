import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import jwt from "jsonwebtoken";
import nodemailer from "nodemailer";
import connectDB from "./config/db.js";
import User from "./models/User.js";

dotenv.config();
connectDB();

const app = express();
app.use(cors());
app.use(express.json());

// ROUTES IMPORT
import authRoutes from "./routes/authRoutes.js";
import resumeRoutes from "./routes/resumeRoutes.js";
import analysisRoutes from "./routes/analysisRoutes.js";
import dashboardRoutes from "./routes/dashboardRoutes.js";
import userRoutes from "./routes/userRoutes.js";
import interviewRoutes from "./routes/interviewRoutes.js";
import learningRoutes from "./routes/learningRoutes.js";

// ROUTES REGISTER
app.use("/api/auth", authRoutes);
app.use("/api/resume", resumeRoutes);
app.use("/api/analysis", analysisRoutes);
app.use("/api/dashboard", dashboardRoutes);
app.use("/api/user", userRoutes);
app.use("/api/interview", interviewRoutes);
app.use("/api/learning", learningRoutes);

// DEFAULT ROUTE
app.get("/", (req, res) => {
    res.send("Backend Running Successfully!");
});

// TEST EMAIL ROUTE - NEW
app.get("/test-email", async (req, res) => {
    const transporter = nodemailer.createTransport({
        service: "gmail",
        auth: {
            user: process.env.EMAIL_USER,
            pass: process.env.EMAIL_PASSWORD
        },
        tls: {
            rejectUnauthorized: false  // Fix for certificate error
        }
    });

    console.log("📧 Testing email with:", process.env.EMAIL_USER);
    console.log("📧 Password length:", process.env.EMAIL_PASSWORD?.length || 0);

    try {
        await transporter.sendMail({
            from: `"AI Placement" <${process.env.EMAIL_USER}>`,
            to: process.env.EMAIL_USER, // Send to yourself
            subject: "Test Email from AI Placement ✅",
            html: `
                <div style="font-family: Arial; padding: 40px; background: #f4f6fa;">
                    <div style="max-width: 600px; margin: 0 auto; background: white; padding: 40px; border-radius: 12px;">
                        <h1 style="color: #2563eb;">✅ Email is Working!</h1>
                        <p style="font-size: 16px; color: #4a5568;">Your email configuration is correct and working perfectly.</p>
                        <p style="font-size: 14px; color: #718096;">Sent at: ${new Date().toLocaleString()}</p>
                    </div>
                </div>
            `
        });
        console.log("✅ Test email sent successfully!");
        res.send(`
            <html>
            <head>
                <style>
                    body { font-family: Arial; padding: 50px; text-align: center; background: #f4f6fa; }
                    .success { background: white; padding: 40px; border-radius: 12px; max-width: 600px; margin: 0 auto; box-shadow: 0 4px 12px rgba(0,0,0,0.1); }
                    h1 { color: #28a745; }
                </style>
            </head>
            <body>
                <div class="success">
                    <h1>✅ Email Sent Successfully!</h1>
                    <p>Check your inbox: <strong>${process.env.EMAIL_USER}</strong></p>
                    <p>If you received the email, your configuration is working!</p>
                    <a href="/api/auth/signup" style="color: #2563eb;">← Back to Auth</a>
                </div>
            </body>
            </html>
        `);
    } catch (error) {
        console.error("❌ Email error:", error);
        res.send(`
            <html>
            <head>
                <style>
                    body { font-family: Arial; padding: 50px; background: #fff5f5; }
                    .error { background: white; padding: 40px; border-radius: 12px; max-width: 600px; margin: 0 auto; box-shadow: 0 4px 12px rgba(0,0,0,0.1); }
                    h1 { color: #e53e3e; }
                    .details { background: #f7fafc; padding: 15px; border-radius: 8px; margin: 20px 0; text-align: left; }
                </style>
            </head>
            <body>
                <div class="error">
                    <h1>❌ Email Error</h1>
                    <p><strong>Error Message:</strong></p>
                    <div class="details">${error.message}</div>
                    <p><strong>Check:</strong></p>
                    <ul style="text-align: left;">
                        <li>EMAIL_USER in .env: ${process.env.EMAIL_USER || 'NOT SET'}</li>
                        <li>EMAIL_PASSWORD length: ${process.env.EMAIL_PASSWORD?.length || 0} chars (should be 16)</li>
                        <li>Make sure you're using Gmail App Password, not regular password</li>
                    </ul>
                </div>
            </body>
            </html>
        `);
    }
});

// DEBUG PAGE - Check and set token manually
app.get("/api/test/debug-token", (req, res) => {
    res.send(`
        <html>
        <head>
            <title>Token Debug</title>
            <style>
                body { font-family: Arial; padding: 50px; max-width: 800px; margin: 0 auto; }
                .box { background: #f5f5f5; padding: 20px; margin: 20px 0; border-radius: 8px; }
                button { padding: 12px 24px; background: #3498db; color: white; border: none; border-radius: 5px; cursor: pointer; margin: 5px; }
                button:hover { background: #2980b9; }
                input { width: 100%; padding: 10px; margin: 10px 0; box-sizing: border-box; }
                .success { color: green; }
                .error { color: red; }
            </style>
        </head>
        <body>
            <h1>🔍 Token Debugger</h1>
            
            <div class="box">
                <h3>Current Token in localStorage:</h3>
                <div id="currentToken" style="word-break: break-all; font-size: 12px;">Checking...</div>
                <p>Length: <span id="tokenLength">0</span> characters</p>
            </div>
            
            <div class="box">
                <h3>Paste Token Here:</h3>
                <input type="text" id="tokenInput" placeholder="Paste your token here">
                <button onclick="saveToken()">💾 Save Token</button>
                <button onclick="clearToken()">🗑️ Clear Token</button>
                <div id="saveStatus"></div>
            </div>
            
            <div class="box">
                <h3>Test Token:</h3>
                <button onclick="testToken()">🧪 Test Current Token</button>
                <div id="testResult"></div>
            </div>
            
            <div class="box">
                <button onclick="window.location.href='/settings.html'">⚙️ Go to Settings</button>
            </div>
            
            <script>
                function checkCurrentToken() {
                    const token = localStorage.getItem("token");
                    document.getElementById("currentToken").innerHTML = token || "<span class='error'>No token found</span>";
                    document.getElementById("tokenLength").innerHTML = token ? token.length : 0;
                }
                
                function saveToken() {
                    const token = document.getElementById("tokenInput").value.trim();
                    if (!token) {
                        document.getElementById("saveStatus").innerHTML = "<p class='error'>❌ Please paste a token first</p>";
                        return;
                    }
                    
                    localStorage.setItem("token", token);
                    document.getElementById("saveStatus").innerHTML = "<p class='success'>✅ Token saved! Length: " + token.length + "</p>";
                    checkCurrentToken();
                    document.getElementById("tokenInput").value = "";
                }
                
                function clearToken() {
                    localStorage.removeItem("token");
                    document.getElementById("saveStatus").innerHTML = "<p class='success'>✅ Token cleared</p>";
                    checkCurrentToken();
                }
                
                async function testToken() {
                    const token = localStorage.getItem("token");
                    const resultDiv = document.getElementById("testResult");
                    
                    if (!token) {
                        resultDiv.innerHTML = "<p class='error'>❌ No token to test</p>";
                        return;
                    }
                    
                    resultDiv.innerHTML = "<p>Testing...</p>";
                    
                    try {
                        const res = await fetch("http://localhost:5000/api/user/notifications", {
                            headers: { "Authorization": "Bearer " + token }
                        });
                        
                        if (res.ok) {
                            resultDiv.innerHTML = "<p class='success'>✅ Token is VALID! You can now use Settings.</p>";
                        } else {
                            const data = await res.json();
                            resultDiv.innerHTML = "<p class='error'>❌ Token is INVALID: " + data.message + "</p>";
                        }
                    } catch (error) {
                        resultDiv.innerHTML = "<p class='error'>❌ Test failed: " + error.message + "</p>";
                    }
                }
                
                // Check on load
                checkCurrentToken();
            </script>
        </body>
        </html>
    `);
});

// TEST TOKEN GENERATOR - AUTO-SAVE TOKEN
app.get("/api/test/get-token", async (req, res) => {
    try {
        console.log("🔑 Generating test token...");
        
        // Find any user from database
        const user = await User.findOne();
        
        if (!user) {
            return res.send(`
                <html>
                <head><title>Error</title></head>
                <body style="font-family: Arial; padding: 50px; text-align: center;">
                    <h1>❌ No Users Found</h1>
                    <p>Please signup first in your app, then come back here.</p>
                </body>
                </html>
            `);
        }
        
        console.log("✅ User found:", user.email);
        
        // Generate JWT token
        const token = jwt.sign(
            { userId: user._id },
            process.env.JWT_SECRET,
            { expiresIn: "30d" }
        );
        
        console.log("✅ Token generated successfully");
        console.log("📏 Token length:", token.length);
        
        // Return HTML page that auto-saves token
        res.send(`
            <html>
            <head>
                <title>Token Saved!</title>
                <style>
                    body {
                        font-family: Arial, sans-serif;
                        padding: 50px;
                        text-align: center;
                        background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
                        color: white;
                    }
                    .container {
                        background: white;
                        color: #333;
                        padding: 40px;
                        border-radius: 15px;
                        max-width: 600px;
                        margin: 0 auto;
                        box-shadow: 0 10px 40px rgba(0,0,0,0.2);
                    }
                    h1 { color: #28a745; }
                    .token { 
                        background: #f8f9fa; 
                        padding: 15px; 
                        border-radius: 8px; 
                        word-break: break-all;
                        font-size: 11px;
                        margin: 20px 0;
                        max-height: 150px;
                        overflow-y: auto;
                    }
                    .user-info {
                        background: #e3f2fd;
                        padding: 15px;
                        border-radius: 8px;
                        margin: 20px 0;
                    }
                    .btn {
                        background: #3498db;
                        color: white;
                        padding: 15px 30px;
                        border: none;
                        border-radius: 8px;
                        font-size: 16px;
                        cursor: pointer;
                        text-decoration: none;
                        display: inline-block;
                        margin: 10px;
                    }
                    .btn:hover { background: #2980b9; }
                    .btn-test { background: #e74c3c; }
                    .btn-test:hover { background: #c0392b; }
                    .success { color: #28a745; font-size: 18px; margin: 10px 0; }
                    .debug { 
                        background: #fff3cd; 
                        padding: 15px; 
                        border-radius: 8px; 
                        margin: 20px 0;
                        font-size: 12px;
                        text-align: left;
                    }
                </style>
            </head>
            <body>
                <div class="container">
                    <h1>✅ Token Generated!</h1>
                    
                    <div class="user-info">
                        <strong>Logged in as:</strong><br>
                        ${user.name}<br>
                        ${user.email}
                    </div>
                    
                    <div class="token">
                        <strong>Token (${token.length} chars):</strong><br>
                        ${token}
                    </div>
                    
                    <div class="success" id="status">⏳ Saving token...</div>
                    
                    <div class="debug" id="debug">
                        <strong>Debug Info:</strong><br>
                        <div id="debugInfo">Checking localStorage...</div>
                    </div>
                    
                    <button class="btn btn-test" onclick="testToken()">🧪 Test Token Now</button>
                    <a href="http://localhost:3000/settings.html" class="btn" target="_blank">Go to Settings</a>
                    
                    <br>
                    <small style="color: #666; margin-top: 20px; display: block;">
                        Token will expire in 30 days
                    </small>
                </div>
                
                <script>
                    const fullToken = "${token}";
                    
                    // Clear old token first
                    localStorage.removeItem("token");
                    
                    // Save new token
                    localStorage.setItem("token", fullToken);
                    
                    // Verify it was saved correctly
                    setTimeout(() => {
                        const savedToken = localStorage.getItem("token");
                        const statusEl = document.getElementById("status");
                        const debugEl = document.getElementById("debugInfo");
                        
                        if (savedToken === fullToken) {
                            statusEl.innerHTML = "✅ Token saved successfully!";
                            debugEl.innerHTML = 
                                "✅ Token length: " + savedToken.length + " chars<br>" +
                                "✅ Starts with: " + savedToken.substring(0, 20) + "...<br>" +
                                "✅ Matches generated token: Yes";
                        } else {
                            statusEl.innerHTML = "❌ Token save failed!";
                            statusEl.style.color = "#e74c3c";
                            debugEl.innerHTML = 
                                "❌ Expected length: ${token.length}<br>" +
                                "❌ Actual length: " + (savedToken ? savedToken.length : 0) + "<br>" +
                                "❌ Saved token: " + (savedToken || "null");
                        }
                    }, 500);
                    
                    // Test function
                    async function testToken() {
                        const token = localStorage.getItem("token");
                        const debugEl = document.getElementById("debugInfo");
                        
                        debugEl.innerHTML = "🧪 Testing token...<br>";
                        
                        try {
                            const res = await fetch("http://localhost:5000/api/user/notifications", {
                                headers: {
                                    "Authorization": "Bearer " + token
                                }
                            });
                            
                            const data = await res.json();
                            
                            if (res.ok) {
                                debugEl.innerHTML += "✅ Token is VALID!<br>";
                                debugEl.innerHTML += "✅ API Response: " + JSON.stringify(data);
                                alert("✅ Token works! You can now go to Settings and change password.");
                            } else {
                                debugEl.innerHTML += "❌ Token test failed<br>";
                                debugEl.innerHTML += "❌ Error: " + data.message;
                            }
                        } catch (error) {
                            debugEl.innerHTML += "❌ Network error: " + error.message;
                        }
                    }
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

// Serve frontend files from backend (so token works!)
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Serve static files from frontend folder
app.use(express.static(path.join(__dirname, "../frontend")));

// START SERVER
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`🚀 Backend running on port ${PORT}`);
    console.log(`🔗 Test token: http://localhost:${PORT}/api/test/get-token`);
    console.log(`📧 Test email: http://localhost:${PORT}/test-email`);
});
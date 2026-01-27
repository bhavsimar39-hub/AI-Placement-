import express from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import nodemailer from "nodemailer";
import User from "../models/User.js";

const router = express.Router();

// -------------------- EMAIL CONFIGURATION --------------------
// Function to send email
async function sendEmail(to, subject, html) {
  try {
    // Create transporter inside function to ensure env vars are loaded
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASSWORD
      },
      tls: {
        rejectUnauthorized: false
      }
    });

    await transporter.sendMail({
      from: `"AI Placement" <${process.env.EMAIL_USER}>`,
      to,
      subject,
      html
    });
    console.log(`✅ Email sent successfully to ${to}`);
  } catch (error) {
    console.error("❌ Email error:", error.message);
  }
}

// -------------------- SIGNUP --------------------
router.post("/signup", async (req, res) => {
  try {
    const { name, email, password } = req.body;

    const userExists = await User.findOne({ email });
    if (userExists) {
      return res.status(400).json({ 
        success: false,
        message: "User already exists!" 
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await User.create({
      name,
      email,
      password: hashedPassword,
    });

    // Generate JWT token
    const token = jwt.sign(
      { userId: user._id },
      process.env.JWT_SECRET,
      { expiresIn: "30d" }
    );

    // Send Welcome Email
    const emailHTML = `
      <!DOCTYPE html>
      <html>
      <head>
        <style>
          body { font-family: Arial, sans-serif; background: #f4f6fa; padding: 20px; margin: 0; }
          .container { max-width: 600px; margin: 0 auto; background: white; border-radius: 12px; overflow: hidden; box-shadow: 0 4px 12px rgba(0,0,0,0.1); }
          .header { background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); padding: 40px; text-align: center; color: white; }
          .header h1 { margin: 0; font-size: 28px; }
          .content { padding: 40px; }
          .content h2 { color: #1a202c; margin-bottom: 20px; }
          .content p { color: #4a5568; line-height: 1.6; margin-bottom: 15px; }
          .content ul { color: #4a5568; line-height: 1.8; }
          .button { display: inline-block; background: #2563eb; color: white; padding: 14px 32px; text-decoration: none; border-radius: 8px; margin: 20px 0; font-weight: 600; }
          .footer { background: #f7fafc; padding: 30px; text-align: center; color: #718096; font-size: 14px; }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <h1>🎯 Welcome to AI Placement!</h1>
          </div>
          <div class="content">
            <h2>Hi ${name}! 👋</h2>
            <p>Thank you for signing up! Your account has been successfully created.</p>
            <p><strong>Account Details:</strong></p>
            <p>📧 Email: ${email}<br>
            📅 Registered: ${new Date().toLocaleDateString()}</p>
            <p>You can now access all features including:</p>
            <ul>
              <li>Resume Analysis</li>
              <li>Job Matching</li>
              <li>Skill Gap Analysis</li>
              <li>Readiness Score</li>
            </ul>
            <a href="http://localhost:3000/dashboard" class="button">Go to Dashboard</a>
          </div>
          <div class="footer">
            <p>This is an automated message. Please do not reply to this email.</p>
            <p>&copy; 2025 AI Placement. All rights reserved.</p>
          </div>
        </div>
      </body>
      </html>
    `;

    // Send email asynchronously (don't wait for it)
    sendEmail(email, "Welcome to AI Placement! 🎉", emailHTML);

    console.log("✅ Signup successful - User:", user.email);
    console.log("✅ Token generated - Length:", token.length);

    return res.json({
      success: true,
      message: "Signup successful! Check your email.",
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
      },
    });
  } catch (error) {
    console.error("Signup error:", error);
    return res.status(500).json({ 
      success: false,
      message: "Signup error", 
      error: error.message 
    });
  }
});

// -------------------- LOGIN --------------------
router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({ 
        success: false,
        message: "Invalid email!" 
      });
    }

    const match = await bcrypt.compare(password, user.password);
    if (!match) {
      return res.status(400).json({ 
        success: false,
        message: "Wrong password!" 
      });
    }

    // Generate JWT token
    const token = jwt.sign(
      { userId: user._id },
      process.env.JWT_SECRET,
      { expiresIn: "30d" }
    );

    // Get user's device info
    const loginTime = new Date().toLocaleString();
    const userAgent = req.headers['user-agent'] || 'Unknown device';

    // Send Login Notification Email
    const emailHTML = `
      <!DOCTYPE html>
      <html>
      <head>
        <style>
          body { font-family: Arial, sans-serif; background: #f4f6fa; padding: 20px; margin: 0; }
          .container { max-width: 600px; margin: 0 auto; background: white; border-radius: 12px; overflow: hidden; box-shadow: 0 4px 12px rgba(0,0,0,0.1); }
          .header { background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); padding: 40px; text-align: center; color: white; }
          .header h1 { margin: 0; font-size: 28px; }
          .content { padding: 40px; }
          .content h2 { color: #1a202c; margin-bottom: 20px; }
          .content p { color: #4a5568; line-height: 1.6; margin-bottom: 15px; }
          .info-box { background: #f7fafc; padding: 20px; border-radius: 8px; margin: 20px 0; border-left: 4px solid #2563eb; }
          .warning { background: #fff5f5; border-left: 4px solid #e53e3e; padding: 15px; border-radius: 8px; margin: 20px 0; }
          .footer { background: #f7fafc; padding: 30px; text-align: center; color: #718096; font-size: 14px; }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <h1>🔐 Login Notification</h1>
          </div>
          <div class="content">
            <h2>Hi ${user.name}!</h2>
            <p>We detected a login to your AI Placement account.</p>
            
            <div class="info-box">
              <p><strong>Login Details:</strong></p>
              <p>🕐 Time: ${loginTime}<br>
              💻 Device: ${userAgent.substring(0, 100)}...</p>
            </div>

            <p>If this was you, you can safely ignore this email.</p>
            
            <div class="warning">
              <p><strong>⚠️ Didn't log in?</strong></p>
              <p>If you didn't make this login, please change your password immediately and contact support.</p>
            </div>
          </div>
          <div class="footer">
            <p>This is an automated security notification.</p>
            <p>&copy; 2025 AI Placement. All rights reserved.</p>
          </div>
        </div>
      </body>
      </html>
    `;

    // Send email asynchronously (don't wait for it)
    sendEmail(email, "🔐 New Login to Your Account", emailHTML);

    console.log("✅ Login successful - User:", user.email);
    console.log("✅ Token generated - Length:", token.length);
    console.log("📧 Login notification email sent to:", email);

    return res.json({
      success: true,
      message: "Login successful!",
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
      },
    });

  } catch (error) {
    console.error("Login error:", error);
    return res.status(500).json({ 
      success: false,
      message: "Login error", 
      error: error.message 
    });
  }
});

export default router;
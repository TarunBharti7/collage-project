import express from "express";
import jwt from "jsonwebtoken";
import bcrypt from "bcrypt";
import cookieParser from "cookie-parser";
import { db } from "../config/db.js";
import { verifyAdmin } from "../utils/adminAuth.js"

const saltRounds = 10;
const router = express.Router();
router.use(cookieParser());

// Register new user
router.post("/register", async (req, res) => {
  try {
    const { name, email, password, phone_num, address, pincode } = req.body;

    console.log("📝 Registration attempt for:", email);

    // Validate required fields
    if (!name || !email || !password) {
      return res.status(400).json({ 
        status: "Error",
        error: "Name, email, and password are required" 
      });
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return res.status(400).json({ 
        status: "Error",
        error: "Invalid email format" 
      });
    }

    // Check if user exists
    const checkQuery = "SELECT user_id FROM users WHERE email = ?";
    const [existingUsers] = await db.query(checkQuery, [email]);
    
    if (existingUsers.length > 0) {
      return res.status(409).json({ 
        status: "Error",
        error: "Email already registered" 
      });
    }

    // Hash the password
    const hashedPassword = await bcrypt.hash(password.toString(), saltRounds);
    console.log("✅ Password hashed successfully");

    // Insert new user
    const insertQuery = `
      INSERT INTO users 
      (name, email, password, phone_num, address, pincode) 
      VALUES (?, ?, ?, ?, ?, ?)
    `;

    const values = [name, email, hashedPassword, phone_num || null, address || null, pincode || null];
    const [insertResult] = await db.query(insertQuery, values);
    
    console.log("✅ User registered with ID:", insertResult.insertId);

    return res.status(201).json({ 
      status: "Success", 
      message: "User registered successfully",
      user_id: insertResult.insertId
    });
  } catch (error) {
    console.error("❌ Registration error:", error);
    return res.status(500).json({ 
      status: "Error",
      error: "Registration failed",
      message: "Something went wrong while registering"
    });
  }
});

// User login
router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    console.log("🔑 Login attempt for:", email);

    // Validate required fields
    if (!email || !password) {
      return res.status(400).json({ 
        status: "Error",
        error: "Email and password are required" 
      });
    }

    const query = "SELECT * FROM users WHERE email = ?";
    const [result] = await db.query(query, [email]);

    if (result.length === 0) {
      return res.status(401).json({ 
        status: "Error",
        error: "Invalid email or password" 
      });
    }

    // Compare passwords
    const isPasswordValid = await bcrypt.compare(password.toString(), result[0].password);

    if (!isPasswordValid) {
      return res.status(401).json({ 
        status: "Error",
        error: "Invalid email or password" 
      });
    }

    // Generate JWT token
    // ✅ Use JWT_SECRET_KEY for users (not JWT_ADMIN_SECRET_KEY)
    const secretKey = process.env.JWT_SECRET_KEY || "default-user-secret-key";
    const token = jwt.sign(
      { 
        email: result[0].email, 
        user_id: result[0].user_id 
      }, 
      secretKey, 
      { expiresIn: "1d" }
    );

    // Set cookie
    res.cookie("token", token, {
      httpOnly: true,
      maxAge: 24 * 60 * 60 * 1000, // 1 day
      sameSite: 'Lax',
      secure: process.env.NODE_ENV === 'production' // Only secure in production
    });

    console.log("✅ Login successful for:", email);

    return res.json({ 
      status: "Success", 
      message: "Login successful",
      token,
      user: {
        user_id: result[0].user_id,
        name: result[0].name,
        email: result[0].email
      }
    });
  } catch (error) {
    console.error("❌ Login error:", error);
    return res.status(500).json({ 
      status: "Error",
      error: "Login failed. Please try again."
    });
  }
});

// Get all users (Admin only)
router.get("/", verifyAdmin, async (req, res) => {
  try {
    const query = `SELECT user_id, name, email, phone_num, address, pincode, created_at FROM users`;
    const [result] = await db.query(query);
    
    res.json({ 
      status: "Success", 
      data: result, 
      count: result.length 
    });
  } catch (error) {
    console.error("Get users error:", error);
    res.status(500).json({ 
      status: "Error",
      error: "Failed to fetch users"
    });
  }
});

// Get user by token
router.get("/user-by-token", async (req, res) => {
  try {
    const token = req.cookies.token;

    if (!token) {
      return res.status(401).json({ 
        status: "Error",
        error: "Token not provided" 
      });
    }

    // Verify with user secret key
    const decoded = jwt.verify(
      token, 
      process.env.JWT_SECRET_KEY || "default-user-secret-key"
    );
    const email = decoded.email;

    if (!email) {
      return res.status(400).json({ 
        status: "Error",
        error: "Invalid token payload" 
      });
    }

    const query = `SELECT user_id, name, email, phone_num, address, pincode, created_at FROM users WHERE email = ?`;
    const [result] = await db.query(query, [email]);

    if (result.length === 0) {
      return res.status(404).json({ 
        status: "Error",
        error: "User not found" 
      });
    }

    res.json({ 
      status: "Success", 
      data: result[0] 
    });
  } catch (error) {
    console.error("Token verification error:", error);
    
    if (error.name === 'JsonWebTokenError') {
      return res.status(401).json({ 
        status: "Error",
        error: "Invalid token" 
      });
    }
    if (error.name === 'TokenExpiredError') {
      return res.status(401).json({ 
        status: "Error",
        error: "Token expired" 
      });
    }
    
    res.status(401).json({ 
      status: "Error",
      error: "Invalid or expired token" 
    });
  }
});

// Logout
router.get("/logout", (req, res) => {
  res.clearCookie("token", {
    httpOnly: true,
    sameSite: 'Lax',
    secure: process.env.NODE_ENV === 'production'
  });
  
  return res.json({ 
    status: "Success", 
    message: "Logged out successfully" 
  });
});

export default router;
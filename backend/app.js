import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import "./config/db.js";
import userRoutes from "./routes/user.route.js";
import adminRoutes from "./routes/admin.route.js";
import productRoutes from "./routes/product.route.js";
import orderRoutes from "./routes/order.route.js"
import cookieParser from "cookie-parser";
import nodemailer from 'nodemailer';
import bodyParser from 'body-parser';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 8000;
const NODE_ENV = process.env.NODE_ENV || 'development';

// CORS configuration from environment
const corsOrigins = process.env.CORS_ORIGINS 
    ? process.env.CORS_ORIGINS.split(',').map(url => url.trim())
    : ["http://localhost:5173"];

// Middleware
app.use(cors({
    origin: corsOrigins,
    methods: ["GET", "POST", "PATCH", "DELETE"],
    credentials: true
}));

app.use(cookieParser());
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));
app.use(bodyParser.json());

// Routes
app.use('/api/users', userRoutes);
app.use('/api/admin', adminRoutes);
app.use('/api/products', productRoutes);
app.use('/api/orders', orderRoutes);

// Email route
app.post("/send-email", async (req, res) => {
  const { to, subject, html } = req.body;

  if (!to || !subject || !html) {
    return res.status(400).json({ error: "Missing required fields: to, subject, html" });
  }

  try {
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });

    await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to,
      subject,
      html,
    });
    
    res.json({ message: "Email sent successfully!" });
  } catch (err) {
    console.error('Email send error:', err);
    res.status(500).json({ message: "Email sending failed", error: err.message });
  }
});

// Health check route
app.get("/health", (req, res) => {
    res.json({ status: "Server is running", timestamp: new Date().toISOString() });
});

// Root route
app.get("/", (req, res) => {
    res.json({ message: "E-Commerce API Backend", version: "1.0.0", environment: NODE_ENV });
});

// 404 handler
app.use((req, res) => {
    res.status(404).json({
        error: 'Route not found',
        status: 404,
        path: req.path,
        method: req.method
    });
});

// Error handling middleware
app.use((err, req, res, next) => {
    console.error('Error:', err);
    
    const status = err.status || 500;
    const message = err.message || 'Internal Server Error';
    
    res.status(status).json({
        error: message,
        status,
        timestamp: new Date().toISOString()
    });
});

// Start server
app.listen(PORT, () => {
    console.log(`✅ Server running on port ${PORT} in ${NODE_ENV} mode`);
    console.log(`📧 CORS enabled for: ${corsOrigins.join(', ')}`);
});
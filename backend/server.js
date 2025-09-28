const express = require("express");
const cors = require("cors");
const nodemailer = require("nodemailer");
require("dotenv/config");

const app = express();

// Use cors package - simple and effective
app.use(cors({
  origin: true,
  credentials: false
}));

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Remove any CSP headers - they're causing the issue
// app.use((req, res, next) => {
//   res.setHeader('Content-Security-Policy', ...); // REMOVE THIS
//   next();
// });

// Log requests
app.use((req, res, next) => {
  console.log(`${req.method} ${req.url}`);
  next();
});

// Routes
app.get('/', (req, res) => {
  res.json({
    message: 'Urban Farm Roots Backend API',
    status: 'running'
  });
});

app.get('/test', (req, res) => {
  res.json({
    message: "Backend is working!",
    time: new Date().toISOString(),
  });
});

app.post("/api/contact", async (req, res) => {
  console.log("📩 Contact form received:", req.body);

  try {
    const { name, email, phone, subject, message } = req.body;

    if (!name || !email || !subject || !message) {
      return res.status(400).json({ 
        success: false, 
        message: "Missing required fields" 
      });
    }

    // Email logic (add back when CSP is fixed)
    console.log("✅ Contact form validation passed");
    res.json({ 
      success: true, 
      message: "Thank you for your message! We'll get back to you soon." 
    });

  } catch (error) {
    console.error("❌ Error:", error);
    res.status(500).json({ 
      success: false, 
      message: "Server error" 
    });
  }
});

app.listen(3000, () => {
  console.log("🚀 Backend running at http://localhost:3000");
  console.log("🌐 CORS enabled, CSP disabled");
});

// import express from 'express';
// import bcrypt from 'bcryptjs';
// import jwt from 'jsonwebtoken';
// import Employee from '../models/Employee.js';
// import { authMiddleware, employeeOnly } from '../middleware/auth.js';

// const router = express.Router();

// // Employee Login
// router.post('/login', async (req, res) => {
//   try {
//     const { email, password } = req.body;

//     console.log('Login attempt:', email); // ADD THIS

//     // Check for admin credentials
//     if (email === 'admin@company.com' && password === 'admin123') {
//       console.log('Admin login successful'); // ADD THIS
      
//       const token = jwt.sign(
//         { userId: 'admin', role: 'admin', email: 'admin@company.com', name: 'Admin User' },
//         process.env.JWT_SECRET,
//         { expiresIn: '24h' }
//       );

//       return res.json({
//         token,
//         user: {
//           _id: 'admin',
//           name: 'Admin User',
//           email: 'admin@company.com',
//           role: 'admin',
//         },
//       });
//     }

//     // Check for employee in database
//     console.log('Looking for employee:', email); // ADD THIS
//     const employee = await Employee.findOne({ email });
    
//     if (!employee) {
//       console.log('Employee not found'); // ADD THIS
//       return res.status(401).json({ message: 'Invalid credentials' });
//     }

//     console.log('Employee found:', employee.name); // ADD THIS
//     console.log('Password in DB:', employee.password ? 'exists' : 'missing'); // ADD THIS

//     // Check if password exists
//     if (!employee.password) {
//       console.error('Employee has no password!'); // ADD THIS
//       return res.status(401).json({ message: 'Invalid credentials' });
//     }

//     const isPasswordValid = await bcrypt.compare(password, employee.password);
//     console.log('Password valid:', isPasswordValid); // ADD THIS
    
//     if (!isPasswordValid) {
//       return res.status(401).json({ message: 'Invalid credentials' });
//     }

//     const token = jwt.sign(
//       { userId: employee._id, role: 'employee' },
//       process.env.JWT_SECRET,
//       { expiresIn: '24h' }
//     );

//     console.log('Employee login successful'); // ADD THIS

//     res.json({
//       token,
//       user: {
//         _id: employee._id,
//         name: employee.name,
//         email: employee.email,
//         role: 'employee',
//       },
//     });
//   } catch (error) {
//     console.error('LOGIN ERROR:', error); // ADD THIS
//     res.status(500).json({ message: error.message });
//   }
// });

// // Get current user profile (Employee only)
// router.get('/profile', authMiddleware, employeeOnly, async (req, res) => {
//   try {
//     const employee = await Employee.findById(req.user._id).select('-password');
//     if (!employee) {
//       return res.status(404).json({ message: 'Employee not found' });
//     }
//     res.json(employee);
//   } catch (error) {
//     res.status(500).json({ message: error.message });
//   }
// });

// // Update current user profile (Employee only)
// router.put('/profile', authMiddleware, employeeOnly, async (req, res) => {
//   try {
//     const { phone, address } = req.body;
    
//     const employee = await Employee.findByIdAndUpdate(
//       req.user._id,
//       { phone, address },
//       { new: true, runValidators: true }
//     ).select('-password');
    
//     if (!employee) {
//       return res.status(404).json({ message: 'Employee not found' });
//     }
    
//     res.json(employee);
//   } catch (error) {
//     res.status(400).json({ message: error.message });
//   }
// });

// export default router;



// import express from "express";
// import bcrypt from "bcryptjs";
// import jwt from "jsonwebtoken";
// import Admin from "../models/Admin.js";
// import Employee from "../models/Employee.js";
// import authMiddleware from "../middleware/auth.js";

// const router = express.Router();

// // Login Route
// router.post("/login", async (req, res) => {
//   try {
//     const { email, password } = req.body;

//     let user = await Admin.findOne({ email });
//     let role = "admin";

//     if (!user) {
//       user = await Employee.findOne({ email });
//       role = "employee";
//     }

//     if (!user) {
//       return res.status(400).json({ error: "Invalid credentials" });
//     }

//     const isPasswordValid = await bcrypt.compare(password, user.password);
//     if (!isPasswordValid) {
//       return res.status(400).json({ error: "Invalid credentials" });
//     }

//     // ✅ Check if employee needs to change password
//     if (role === "employee" && user.isFirstLogin) {
//       const token = jwt.sign(
//         { userId: user._id, role, email: user.email, name: user.name },
//         process.env.JWT_SECRET,
//         { expiresIn: "30m" }
//       );

//       return res.json({
//         requirePasswordChange: true,
//         token,
//         user: { name: user.name, email: user.email, role }
//       });
//     }

//     // Normal login
//     const token = jwt.sign(
//       { userId: user._id, role, email: user.email, name: user.name },
//       process.env.JWT_SECRET,
//       { expiresIn: "1d" }
//     );

//     res.json({
//       token,
//       user: { name: user.name, email: user.email, role }
//     });
//   } catch (error) {
//     res.status(500).json({ error: error.message });
//   }
// });

// // ✅ Change Password Route
// router.post("/change-password", authMiddleware, async (req, res) => {
//   try {
//     const { currentPassword, newPassword } = req.body;

//     // Validation
//     if (!currentPassword || !newPassword) {
//       return res.status(400).json({ error: "All fields are required" });
//     }

//     if (newPassword.length < 6) {
//       return res.status(400).json({ error: "Password must be at least 6 characters" });
//     }

//     // Verify current password
//     const isValid = await bcrypt.compare(currentPassword, req.user.password);
//     if (!isValid) {
//       return res.status(400).json({ error: "Current password is incorrect" });
//     }

//     // Update password
//     const hashedPassword = await bcrypt.hash(newPassword, 10);
//     req.user.password = hashedPassword;
//     req.user.isFirstLogin = false;
//     await req.user.save();

//     res.json({ message: "Password changed successfully" });
//   } catch (error) {
//     res.status(500).json({ error: error.message });
//   }
// });

// export default router;



// const express = require("express");
// const bcrypt = require("bcryptjs");
// const jwt = require("jsonwebtoken");
// const Admin = require("../models/Admin");
// const Employee = require("../models/Employee");
// const authMiddleware = require("../middleware/auth");

// const router = express.Router();

// // Login Route
// router.post("/login", async (req, res) => {
//   try {
//     const { email, password } = req.body;

//     let user = await Admin.findOne({ email });
//     let role = "admin";

//     if (!user) {
//       user = await Employee.findOne({ email });
//       role = "employee";
//     }

//     if (!user) {
//       return res.status(400).json({ error: "Invalid credentials" });
//     }

//     const isPasswordValid = await bcrypt.compare(password, user.password);
//     if (!isPasswordValid) {
//       return res.status(400).json({ error: "Invalid credentials" });
//     }

//     // ✅ Check if employee needs to change password
//     if (role === "employee" && user.isFirstLogin) {
//       const token = jwt.sign(
//         { userId: user._id, role, email: user.email, name: user.name },
//         process.env.JWT_SECRET,
//         { expiresIn: "30m" }
//       );

//       return res.json({
//         requirePasswordChange: true,
//         token,
//         user: { name: user.name, email: user.email, role }
//       });
//     }

//     // Normal login
//     const token = jwt.sign(
//       { userId: user._id, role, email: user.email, name: user.name },
//       process.env.JWT_SECRET,
//       { expiresIn: "1d" }
//     );

//     res.json({
//       token,
//       user: { name: user.name, email: user.email, role }
//     });
//   } catch (error) {
//     res.status(500).json({ error: error.message });
//   }
// });

// // ✅ NEW: Change Password Route
// router.post("/change-password", authMiddleware, async (req, res) => {
//   try {
//     const { currentPassword, newPassword } = req.body;

//     // Validation
//     if (!currentPassword || !newPassword) {
//       return res.status(400).json({ error: "All fields are required" });
//     }

//     if (newPassword.length < 6) {
//       return res.status(400).json({ error: "Password must be at least 6 characters" });
//     }

//     // Verify current password
//     const isValid = await bcrypt.compare(currentPassword, req.user.password);
//     if (!isValid) {
//       return res.status(400).json({ error: "Current password is incorrect" });
//     }

//     // Update password
//     const hashedPassword = await bcrypt.hash(newPassword, 10);
//     req.user.password = hashedPassword;
//     req.user.isFirstLogin = false;
//     await req.user.save();

//     res.json({ message: "Password changed successfully" });
//   } catch (error) {
//     res.status(500).json({ error: error.message });
//   }
// });

// export default router;


// import express from "express";
// import bcrypt from "bcryptjs";
// import jwt from "jsonwebtoken";
// import Employee from "../models/Employee.js";
// import { authMiddleware } from "../middleware/auth.js";

// const router = express.Router();

// // Login Route
// router.post("/login", async (req, res) => {
//   try {
//     const { email, password } = req.body;

//     const user = await Employee.findOne({ email });

//     if (!user) {
//       return res.status(400).json({ error: "Invalid credentials" });
//     }

//     const isPasswordValid = await bcrypt.compare(password, user.password);
//     if (!isPasswordValid) {
//       return res.status(400).json({ error: "Invalid credentials" });
//     }

//     const role = user.role;

//     // Check if employee needs to change password
//     if (role === "employee" && user.isFirstLogin) {
//       const token = jwt.sign(
//         { userId: user._id, role, email: user.email, name: user.name },
//         process.env.JWT_SECRET,
//         { expiresIn: "30m" }
//       );

//       return res.json({
//         requirePasswordChange: true,
//         token,
//         user: { name: user.name, email: user.email, role }
//       });
//     }

//     // Normal login
//     const token = jwt.sign(
//       { userId: user._id, role, email: user.email, name: user.name },
//       process.env.JWT_SECRET,
//       { expiresIn: "1d" }
//     );

//     res.json({
//       token,
//       user: { name: user.name, email: user.email, role }
//     });
//   } catch (error) {
//     res.status(500).json({ error: error.message });
//   }
// });

// // Change Password Route
// router.post("/change-password", authMiddleware, async (req, res) => {
//   try {
//     const { currentPassword, newPassword } = req.body;

//     if (!currentPassword || !newPassword) {
//       return res.status(400).json({ error: "All fields are required" });
//     }

//     if (newPassword.length < 6) {
//       return res.status(400).json({ error: "Password must be at least 6 characters" });
//     }

//     const isValid = await bcrypt.compare(currentPassword, req.user.password);
//     if (!isValid) {
//       return res.status(400).json({ error: "Current password is incorrect" });
//     }

//     const hashedPassword = await bcrypt.hash(newPassword, 10);
//     req.user.password = hashedPassword;
//     req.user.isFirstLogin = false;
//     await req.user.save();

//     res.json({ message: "Password changed successfully" });
//   } catch (error) {
//     res.status(500).json({ error: error.message });
//   }
// });

// export default router;
import express from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import Employee from "../models/Employee.js";
import { authMiddleware } from "../middleware/auth.js";

const router = express.Router();

// Login Route
router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await Employee.findOne({ email });

    if (!user) {
      return res.status(400).json({ error: "Invalid credentials" });
    }

    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
      return res.status(400).json({ error: "Invalid credentials" });
    }

    const role = user.role;

    // Check if employee needs to change password
    if (role === "employee" && user.isFirstLogin) {
      const token = jwt.sign(
        { userId: user._id, role, email: user.email, name: user.name },
        process.env.JWT_SECRET,
        { expiresIn: "30m" }
      );

      return res.json({
        requirePasswordChange: true,
        token,
        user: { name: user.name, email: user.email, role }
      });
    }

    // Normal login
    const token = jwt.sign(
      { userId: user._id, role, email: user.email, name: user.name },
      process.env.JWT_SECRET,
      { expiresIn: "1d" }
    );

    res.json({
      token,
      user: { name: user.name, email: user.email, role }
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Change Password Route
router.post("/change-password", authMiddleware, async (req, res) => {
  try {
    const { currentPassword, newPassword } = req.body;

    if (!currentPassword || !newPassword) {
      return res.status(400).json({ error: "All fields are required" });
    }

    if (newPassword.length < 6) {
      return res.status(400).json({ error: "Password must be at least 6 characters" });
    }

    const isValid = await bcrypt.compare(currentPassword, req.user.password);
    if (!isValid) {
      return res.status(400).json({ error: "Current password is incorrect" });
    }

    const hashedPassword = await bcrypt.hash(newPassword, 10);
    req.user.password = hashedPassword;
    req.user.isFirstLogin = false;
    await req.user.save();

    res.json({ message: "Password changed successfully" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get User Profile
router.get("/profile", authMiddleware, async (req, res) => {
  try {
    res.json({
      _id: req.user._id,
      name: req.user.name,
      email: req.user.email,
      role: req.user.role,
      department: req.user.department,
      designation: req.user.designation,
      phone: req.user.phone,
      salary: req.user.salary,
      joiningDate: req.user.joiningDate,
      address: req.user.address,
      status: req.user.status,
      employeeId: req.user.employeeId
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ✅ NEW: Update User Profile
router.put("/profile", authMiddleware, async (req, res) => {
  try {
    const { phone, address } = req.body;

    // Validate phone
    if (!phone) {
      return res.status(400).json({ error: "Phone number is required" });
    }

    // Update only allowed fields
    req.user.phone = phone;
    if (address !== undefined) {
      req.user.address = address;
    }

    await req.user.save();

    res.json({
      message: "Profile updated successfully",
      user: {
        _id: req.user._id,
        name: req.user.name,
        email: req.user.email,
        phone: req.user.phone,
        address: req.user.address,
        department: req.user.department,
        designation: req.user.designation,
        salary: req.user.salary,
        joiningDate: req.user.joiningDate,
        role: req.user.role,
        status: req.user.status
      }
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default router;

// import jwt from 'jsonwebtoken';
// import Employee from '../models/Employee.js';

// export const authMiddleware = async (req, res, next) => {
//   try {
//     const token = req.header('Authorization')?.replace('Bearer ', '');
    
//     if (!token) {
//       return res.status(401).json({ message: 'Access denied. No token provided.' });
//     }

//     const decoded = jwt.verify(token, process.env.JWT_SECRET);
    
//     // Check if user is admin (from login) or employee (from database)
//     if (decoded.role === 'admin') {
//       req.user = {
//         _id: decoded.userId,
//         role: 'admin',
//         email: decoded.email,
//         name: decoded.name || 'Admin'
//       };
//     } else {
//       // For employees, fetch from database
//       const employee = await Employee.findById(decoded.userId).select('-password');
      
//       if (!employee) {
//         return res.status(401).json({ message: 'Employee not found' });
//       }
      
//       req.user = employee;
//     }
    
//     next();
//   } catch (error) {
//     console.error('Auth middleware error:', error);
//     res.status(401).json({ message: 'Invalid token' });
//   }
// };

// // Middleware to check if user is admin
// export const adminOnly = (req, res, next) => {
//   if (req.user.role !== 'admin') {
//     return res.status(403).json({ message: 'Access denied. Admin only.' });
//   }
//   next();
// };

// // Middleware to check if user is employee
// export const employeeOnly = (req, res, next) => {
//   if (req.user.role !== 'employee') {
//     return res.status(403).json({ message: 'Access denied. Employee only.' });
//   }
//   next();
// };
import jwt from "jsonwebtoken";
import Employee from "../models/Employee.js";

// Main authentication middleware
export const authMiddleware = async (req, res, next) => {
  try {
    const token = req.header("Authorization")?.replace("Bearer ", "");

    if (!token) {
      return res.status(401).json({ error: "Access denied. No token provided." });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // Find user in Employee model (includes both admin and employee)
    const user = await Employee.findById(decoded.userId);
    
    if (!user) {
      return res.status(404).json({ error: "User not found" });
    }

    if (user.status === 'inactive') {
      return res.status(403).json({ error: "Account is inactive" });
    }

    req.user = user;
    req.user.role = user.role; // 'admin' or 'employee'
    
    next();
  } catch (error) {
    res.status(401).json({ error: "Invalid token" });
  }
};

// Admin-only middleware
export const adminOnly = (req, res, next) => {
  if (req.user.role !== 'admin') {
    return res.status(403).json({ error: "Access denied. Admin only." });
  }
  next();
};

// Employee-only middleware
export const employeeOnly = (req, res, next) => {
  if (req.user.role !== 'employee') {
    return res.status(403).json({ error: "Access denied. Employee only." });
  }
  next();
};

// Default export (for backward compatibility)
export default authMiddleware;

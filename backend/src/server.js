// import express from 'express';
// import cors from 'cors';
// import dotenv from 'dotenv';
// import connectDB from './config/db.js';
// import employeeRoutes from './routes/employeeRoutes.js';
// import authRoutes from './routes/authRoutes.js';
// import leaveRoutes from './routes/leaveRoutes.js';

// dotenv.config();

// const app = express();

// // Middleware
// app.use(cors());
// app.use(express.json());

// // Connect to MongoDB
// connectDB();

// // Debug middleware
// app.use((req, res, next) => {
//   console.log(`${req.method} ${req.path}`);
//   next();
// });

// // Routes
// app.use('/api/employees', employeeRoutes);
// app.use('/api/auth', authRoutes);
// app.use('/api/leaves', leaveRoutes);

// // Test route
// app.get('/', (req, res) => {
//   res.json({ message: 'Employee Management API' });
// });

// const PORT = process.env.PORT || 5000;

// app.listen(PORT, () => {
//   console.log(`Server running on port ${PORT}`);
// });

import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import dotenv from 'dotenv';
import authRoutes from './routes/authRoutes.js';        // ✅ Default import
import employeeRoutes from './routes/employeeRoutes.js'; // ✅ Default import
import leaveRoutes from './routes/leaveRoutes.js';       // ✅ Default import (if exists)

dotenv.config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/auth', authRoutes);
app.use('/employees', employeeRoutes);
app.use('/leaves', leaveRoutes);  // if exists

// Database connection
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('✅ MongoDB Connected'))
  .catch(err => console.error('❌ MongoDB Error:', err));

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});

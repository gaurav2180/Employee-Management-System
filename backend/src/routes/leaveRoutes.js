// import express from 'express';
// import Leave from '../models/Leave.js';
// import { authMiddleware, adminOnly, employeeOnly } from '../middleware/auth.js';

// const router = express.Router();

// // Get leave balance for current employee
// router.get('/balance', authMiddleware, employeeOnly, async (req, res) => {
//   try {
//     const leaves = await Leave.find({
//       employee: req.user._id,
//       status: 'Approved'
//     });

//     const balance = {
//       casualLeave: 12,
//       sickLeave: 7,
//       earnedLeave: 15
//     };

//     const used = {
//       casualLeave: 0,
//       sickLeave: 0,
//       earnedLeave: 0
//     };

//     leaves.forEach(leave => {
//       const type = leave.leaveType.replace(' ', '');
//       const key = type.charAt(0).toLowerCase() + type.slice(1);
//       if (used[key] !== undefined) {
//         used[key] += leave.numberOfDays;
//       }
//     });

//     res.json({
//       casualLeave: balance.casualLeave - used.casualLeave,
//       sickLeave: balance.sickLeave - used.sickLeave,
//       earnedLeave: balance.earnedLeave - used.earnedLeave
//     });
//   } catch (error) {
//     res.status(500).json({ message: error.message });
//   }
// });

// // Get current employee's leaves
// router.get('/my-leaves', authMiddleware, employeeOnly, async (req, res) => {
//   try {
//     const leaves = await Leave.find({ employee: req.user._id })
//       .sort({ createdAt: -1 });
//     res.json(leaves);
//   } catch (error) {
//     res.status(500).json({ message: error.message });
//   }
// });

// // Apply for leave
// router.post('/apply', authMiddleware, employeeOnly, async (req, res) => {
//   try {
//     const { leaveType, startDate, endDate, reason } = req.body;

//     const start = new Date(startDate);
//     const end = new Date(endDate);
//     const numberOfDays = Math.ceil((end - start) / (1000 * 60 * 60 * 24)) + 1;

//     const leave = new Leave({
//       employee: req.user._id,
//       employeeName: req.user.name,
//       employeeEmail: req.user.email,
//       leaveType,
//       startDate,
//       endDate,
//       numberOfDays,
//       reason,
//       status: 'Pending'
//     });

//     await leave.save();
//     res.status(201).json(leave);
//   } catch (error) {
//     res.status(400).json({ message: error.message });
//   }
// });

// // Cancel leave application (only if pending)
// router.delete('/:id', authMiddleware, employeeOnly, async (req, res) => {
//   try {
//     const leave = await Leave.findOne({
//       _id: req.params.id,
//       employee: req.user._id,
//       status: 'Pending'
//     });

//     if (!leave) {
//       return res.status(404).json({ message: 'Leave application not found or cannot be cancelled' });
//     }

//     await Leave.findByIdAndDelete(req.params.id);
//     res.json({ message: 'Leave application cancelled successfully' });
//   } catch (error) {
//     res.status(500).json({ message: error.message });
//   }
// });

// // Get all leave applications (Admin only)
// router.get('/all', authMiddleware, adminOnly, async (req, res) => {
//   try {
//     const leaves = await Leave.find().sort({ createdAt: -1 });
//     res.json(leaves);
//   } catch (error) {
//     res.status(500).json({ message: error.message });
//   }
// });

// // Review leave application (Admin only)
// router.put('/:id/review', authMiddleware, adminOnly, async (req, res) => {
//   try {
//     const { status, adminComments } = req.body;

//     if (!['Approved', 'Rejected'].includes(status)) {
//       return res.status(400).json({ message: 'Invalid status' });
//     }

//     const leave = await Leave.findByIdAndUpdate(
//       req.params.id,
//       {
//         status,
//         adminComments,
//         reviewedBy: req.user.name,
//         reviewedDate: new Date()
//       },
//       { new: true }
//     );

//     if (!leave) {
//       return res.status(404).json({ message: 'Leave application not found' });
//     }

//     res.json(leave);
//   } catch (error) {
//     res.status(400).json({ message: error.message });
//   }
// });

// export default router;

// import express from 'express';
// import Leave from '../models/Leave.js';
// import { authMiddleware, adminOnly, employeeOnly } from '../middleware/auth.js';

// const router = express.Router();

// // Get leave balance for current employee
// router.get('/balance', authMiddleware, employeeOnly, async (req, res) => {
//   try {
//     const leaves = await Leave.find({
//       employee: req.user._id,
//       status: 'Approved'
//     });

//     // Total leave entitlements
//     const balance = {
//       casualLeave: 12,
//       sickLeave: 7,
//       earnedLeave: 15
//     };

//     // Calculate used leaves
//     const used = {
//       casualLeave: 0,
//       sickLeave: 0,
//       earnedLeave: 0
//     };

//     leaves.forEach(leave => {
//       const type = leave.leaveType;
      
//       if (type === 'Casual Leave') {
//         used.casualLeave += leave.numberOfDays || 0;
//       } else if (type === 'Sick Leave') {
//         used.sickLeave += leave.numberOfDays || 0;
//       } else if (type === 'Earned Leave') {
//         used.earnedLeave += leave.numberOfDays || 0;
//       }
//     });

//     // Return remaining balance
//     res.json({
//       casualLeave: Math.max(0, balance.casualLeave - used.casualLeave),
//       sickLeave: Math.max(0, balance.sickLeave - used.sickLeave),
//       earnedLeave: Math.max(0, balance.earnedLeave - used.earnedLeave)
//     });
//   } catch (error) {
//     console.error('Balance calculation error:', error);
//     res.status(500).json({ message: error.message });
//   }
// });

// // Get current employee's leaves
// router.get('/my-leaves', authMiddleware, employeeOnly, async (req, res) => {
//   try {
//     const leaves = await Leave.find({ employee: req.user._id })
//       .sort({ createdAt: -1 });
//     res.json(leaves);
//   } catch (error) {
//     res.status(500).json({ message: error.message });
//   }
// });

// // Apply for leave
// router.post('/apply', authMiddleware, employeeOnly, async (req, res) => {
//   try {
//     const { leaveType, startDate, endDate, reason } = req.body;

//     const start = new Date(startDate);
//     const end = new Date(endDate);
//     const numberOfDays = Math.ceil((end - start) / (1000 * 60 * 60 * 24)) + 1;

//     const leave = new Leave({
//       employee: req.user._id,
//       employeeName: req.user.name,
//       employeeEmail: req.user.email,
//       leaveType,
//       startDate,
//       endDate,
//       numberOfDays,
//       reason,
//       status: 'Pending'
//     });

//     await leave.save();
//     res.status(201).json(leave);
//   } catch (error) {
//     res.status(400).json({ message: error.message });
//   }
// });

// // Cancel leave application (only if pending)
// router.delete('/:id', authMiddleware, employeeOnly, async (req, res) => {
//   try {
//     const leave = await Leave.findOne({
//       _id: req.params.id,
//       employee: req.user._id,
//       status: 'Pending'
//     });

//     if (!leave) {
//       return res.status(404).json({ message: 'Leave application not found or cannot be cancelled' });
//     }

//     await Leave.findByIdAndDelete(req.params.id);
//     res.json({ message: 'Leave application cancelled successfully' });
//   } catch (error) {
//     res.status(500).json({ message: error.message });
//   }
// });

// // Get all leave applications (Admin only)
// router.get('/all', authMiddleware, adminOnly, async (req, res) => {
//   try {
//     const leaves = await Leave.find().sort({ createdAt: -1 });
//     res.json(leaves);
//   } catch (error) {
//     res.status(500).json({ message: error.message });
//   }
// });
// // Get leaves for logged-in employee
// router.get("/my-leaves", authMiddleware, async (req, res) => {
//   try {
//     const leaves = await Leave.find({ employeeId: req.user._id })
//       .sort({ createdAt: -1 });
//     res.json(leaves);
//   } catch (error) {
//     res.status(500).json({ error: error.message });
//   }
// });


// // Review leave application (Admin only)
// router.put('/:id/review', authMiddleware, adminOnly, async (req, res) => {
//   try {
//     const { status, adminComments } = req.body;

//     if (!['Approved', 'Rejected'].includes(status)) {
//       return res.status(400).json({ message: 'Invalid status' });
//     }

//     const leave = await Leave.findByIdAndUpdate(
//       req.params.id,
//       {
//         status,
//         adminComments,
//         reviewedBy: req.user.name,
//         reviewedDate: new Date()
//       },
//       { new: true }
//     );

//     if (!leave) {
//       return res.status(404).json({ message: 'Leave application not found' });
//     }

//     res.json(leave);
//   } catch (error) {
//     res.status(400).json({ message: error.message });
//   }
// });

// export default router;


// import express from "express";
// import Leave from "../models/Leave.js";
// import { authMiddleware } from "../middleware/auth.js";

// const router = express.Router();

// // Get all leaves (Admin only)
// router.get("/", authMiddleware, async (req, res) => {
//   try {
//     if (req.user.role !== "admin") {
//       return res.status(403).json({ error: "Access denied" });
//     }

//     const leaves = await Leave.find()
//       .populate("employeeId", "name email department designation")
//       .sort({ createdAt: -1 });
    
//     res.json(leaves);
//   } catch (error) {
//     res.status(500).json({ error: error.message });
//   }
// });

// // Get leaves for logged-in employee
// router.get("/my-leaves", authMiddleware, async (req, res) => {
//   try {
//     const leaves = await Leave.find({ employeeId: req.user._id })
//       .sort({ createdAt: -1 });
    
//     res.json(leaves);
//   } catch (error) {
//     res.status(500).json({ error: error.message });
//   }
// });

// // Create new leave request
// router.post("/", authMiddleware, async (req, res) => {
//   try {
//     const { leaveType, startDate, endDate, reason } = req.body;

//     // Validate required fields
//     if (!leaveType || !startDate || !endDate || !reason) {
//       return res.status(400).json({ error: "All fields are required" });
//     }

//     // Validate dates
//     const start = new Date(startDate);
//     const end = new Date(endDate);
    
//     if (start > end) {
//       return res.status(400).json({ error: "End date must be after start date" });
//     }

//     const leave = new Leave({
//       employeeId: req.user._id,
//       leaveType,
//       startDate: start,
//       endDate: end,
//       reason,
//       status: "pending"
//     });

//     await leave.save();

//     res.status(201).json({
//       message: "Leave request submitted successfully",
//       leave
//     });
//   } catch (error) {
//     res.status(500).json({ error: error.message });
//   }
// });

// // Update leave status (Admin only)
// router.put("/:id", authMiddleware, async (req, res) => {
//   try {
//     if (req.user.role !== "admin") {
//       return res.status(403).json({ error: "Access denied" });
//     }

//     const { status } = req.body;

//     if (!["approved", "rejected"].includes(status)) {
//       return res.status(400).json({ error: "Invalid status" });
//     }

//     const leave = await Leave.findByIdAndUpdate(
//       req.params.id,
//       { status },
//       { new: true }
//     ).populate("employeeId", "name email department");

//     if (!leave) {
//       return res.status(404).json({ error: "Leave not found" });
//     }

//     res.json({
//       message: `Leave ${status} successfully`,
//       leave
//     });
//   } catch (error) {
//     res.status(500).json({ error: error.message });
//   }
// });

// // Delete leave (Admin only)
// router.delete("/:id", authMiddleware, async (req, res) => {
//   try {
//     if (req.user.role !== "admin") {
//       return res.status(403).json({ error: "Access denied" });
//     }

//     const leave = await Leave.findByIdAndDelete(req.params.id);

//     if (!leave) {
//       return res.status(404).json({ error: "Leave not found" });
//     }

//     res.json({ message: "Leave deleted successfully" });
//   } catch (error) {
//     res.status(500).json({ error: error.message });
//   }
// });

// export default router;


import express from "express";
import Leave from "../models/Leave.js";
import { authMiddleware } from "../middleware/auth.js";

const router = express.Router();

// Get all leaves (Admin only)
router.get("/", authMiddleware, async (req, res) => {
  try {
    if (req.user.role !== "admin") {
      return res.status(403).json({ error: "Access denied" });
    }

    const leaves = await Leave.find()
      .populate({
        path: "employeeId",
        select: "name email department designation"
      })
      .sort({ createdAt: -1 });
    
    res.json(leaves);
  } catch (error) {
    console.error("Error fetching leaves:", error);
    res.status(500).json({ error: error.message });
  }
});

// Get leaves for logged-in employee
router.get("/my-leaves", authMiddleware, async (req, res) => {
  try {
    const leaves = await Leave.find({ employeeId: req.user._id })
      .sort({ createdAt: -1 });
    
    res.json(leaves);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Create new leave request
router.post("/", authMiddleware, async (req, res) => {
  try {
    const { leaveType, startDate, endDate, reason } = req.body;

    // Validate required fields
    if (!leaveType || !startDate || !endDate || !reason) {
      return res.status(400).json({ error: "All fields are required" });
    }

    // Validate dates
    const start = new Date(startDate);
    const end = new Date(endDate);
    
    if (start > end) {
      return res.status(400).json({ error: "End date must be after start date" });
    }

    const leave = new Leave({
      employeeId: req.user._id,
      leaveType,
      startDate: start,
      endDate: end,
      reason,
      status: "pending"
    });

    await leave.save();

    res.status(201).json({
      message: "Leave request submitted successfully",
      leave
    });
  } catch (error) {
    console.error("Error creating leave:", error);
    res.status(500).json({ error: error.message });
  }
});

// Update leave status (Admin only)
router.put("/:id", authMiddleware, async (req, res) => {
  try {
    if (req.user.role !== "admin") {
      return res.status(403).json({ error: "Access denied" });
    }

    const { status } = req.body;

    if (!["approved", "rejected"].includes(status)) {
      return res.status(400).json({ error: "Invalid status" });
    }

    const leave = await Leave.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    ).populate({
      path: "employeeId",
      select: "name email department designation"
    });

    if (!leave) {
      return res.status(404).json({ error: "Leave not found" });
    }

    res.json({
      message: `Leave ${status} successfully`,
      leave
    });
  } catch (error) {
    console.error("Error updating leave:", error);
    res.status(500).json({ error: error.message });
  }
});

// Delete leave (Admin only)
router.delete("/:id", authMiddleware, async (req, res) => {
  try {
    if (req.user.role !== "admin") {
      return res.status(403).json({ error: "Access denied" });
    }

    const leave = await Leave.findByIdAndDelete(req.params.id);

    if (!leave) {
      return res.status(404).json({ error: "Leave not found" });
    }

    res.json({ message: "Leave deleted successfully" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default router;

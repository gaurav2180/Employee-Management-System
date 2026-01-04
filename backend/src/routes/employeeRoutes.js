import express from 'express';
import Employee from '../models/Employee.js';
import { authMiddleware, adminOnly } from '../middleware/auth.js';

const router = express.Router();

// Get all employees (Admin only)
router.get('/', authMiddleware, adminOnly, async (req, res) => {
  try {
    const employees = await Employee.find().select('-password');
    res.json(employees);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get single employee (Admin only)
router.get('/:id', authMiddleware, adminOnly, async (req, res) => {
  try {
    const employee = await Employee.findById(req.params.id).select('-password');
    if (!employee) {
      return res.status(404).json({ message: 'Employee not found' });
    }
    res.json(employee);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Create employee (Admin only)
router.post('/', authMiddleware, adminOnly, async (req, res) => {
  try {
    const employee = new Employee(req.body);
    const newEmployee = await employee.save();
    res.status(201).json(newEmployee);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Update employee (Admin only)
router.put('/:id', authMiddleware, adminOnly, async (req, res) => {
  try {
    const employee = await Employee.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    ).select('-password');
    
    if (!employee) {
      return res.status(404).json({ message: 'Employee not found' });
    }
    res.json(employee);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Delete employee (Admin only)
router.delete('/:id', authMiddleware, adminOnly, async (req, res) => {
  try {
    const employee = await Employee.findByIdAndDelete(req.params.id);
    if (!employee) {
      return res.status(404).json({ message: 'Employee not found' });
    }
    res.json({ message: 'Employee deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get employee stats (Admin only)
router.get('/stats/overview', authMiddleware, adminOnly, async (req, res) => {
  try {
    const totalEmployees = await Employee.countDocuments();
    const departments = await Employee.distinct('department');
    const employees = await Employee.find().select('salary');
    const totalSalary = employees.reduce((sum, emp) => sum + emp.salary, 0);
    const averageSalary = totalEmployees > 0 ? totalSalary / totalEmployees : 0;

    res.json({
      totalEmployees,
      departments: departments.length,
      averageSalary: Math.round(averageSalary),
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get department distribution (Admin only)
router.get('/stats/departments', authMiddleware, adminOnly, async (req, res) => {
  try {
    const departments = await Employee.aggregate([
      { $group: { _id: '$department', count: { $sum: 1 } } },
      { $project: { department: '$_id', count: 1, _id: 0 } }
    ]);
    res.json(departments);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get salary distribution (Admin only)
router.get('/stats/salary-distribution', authMiddleware, adminOnly, async (req, res) => {
  try {
    const employees = await Employee.find().select('salary');
    const salaryRanges = {
      'Below 5L': 0,
      '5L-7.5L': 0,
      'Above 7.5L': 0
    };

    employees.forEach(emp => {
      if (emp.salary < 500000) salaryRanges['Below 5L']++;
      else if (emp.salary <= 750000) salaryRanges['5L-7.5L']++;
      else salaryRanges['Above 7.5L']++;
    });

    res.json(salaryRanges);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

export default router;

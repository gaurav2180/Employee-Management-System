import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Employee from './src/models/Employee.js';
import bcrypt from 'bcryptjs';

dotenv.config();

mongoose.connect(process.env.MONGO_URI)
  .then(async () => {
    console.log('✅ Connected to MongoDB\n');
    
    // Check if admin already exists
    const existingAdmin = await Employee.findOne({ email: 'admin@company.com' });
    
    if (existingAdmin) {
      console.log('⚠️  Admin already exists!');
      console.log('Email:', existingAdmin.email);
      console.log('Role:', existingAdmin.role);
      process.exit(0);
      return;
    }
    
    // Create admin with manual employeeId
    const hashedPassword = await bcrypt.hash('admin123', 10);
    
    const admin = new Employee({
      employeeId: 'ADMIN001',  // ✅ Manual unique ID for admin
      name: 'Admin User',
      email: 'admin@company.com',
      password: hashedPassword,
      phone: '9999999999',
      department: 'Management',
      designation: 'System Administrator',
      role: 'admin',
      salary: 100000,
      joiningDate: new Date(),
      address: 'Company HQ',
      status: 'active',
      isFirstLogin: false
    });
    
    await admin.save();
    
    console.log('✅ Admin created successfully!\n');
    console.log('🆔 Employee ID: ADMIN001');
    console.log('📧 Email: admin@company.com');
    console.log('🔑 Password: admin123');
    console.log('👤 Role: admin');
    console.log('\n✅ You can now login as admin!');
    
    process.exit(0);
  })
  .catch(err => {
    console.error('❌ Error:', err);
    process.exit(1);
  });

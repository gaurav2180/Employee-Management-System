import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Employee from './src/models/Employee.js';
import bcrypt from 'bcryptjs';

dotenv.config();

mongoose.connect(process.env.MONGO_URI)
  .then(async () => {
    console.log('✅ Connected to MongoDB\n');
    
    // ✅ CHECK IF YOU HAVE ADMIN
    console.log('🔍 Checking for Admins...\n');
    const admins = await Employee.find({ role: 'admin' });
    console.log(`Found ${admins.length} admin(s):\n`);
    
    admins.forEach(admin => {
      console.log(`Name: ${admin.name}`);
      console.log(`Email: ${admin.email}`);
      console.log(`Role: ${admin.role}`);
      console.log(`Has Password: ${!!admin.password}`);
      console.log('---');
    });
    
    // Test admin password
    if (admins.length > 0) {
      const admin = admins[0];
      console.log(`\n🔐 Testing passwords for ${admin.email}:\n`);
      
      const testPasswords = ['admin123', 'password', '123456', 'admin'];
      
      for (const pwd of testPasswords) {
        const isValid = await bcrypt.compare(pwd, admin.password);
        console.log(`"${pwd}" - ${isValid ? '✅ CORRECT' : '❌ Wrong'}`);
      }
    }
    
    // Check employees
    console.log('\n\n🔍 Checking Employees...\n');
    const employees = await Employee.find({ role: 'employee' }).limit(3);
    console.log(`Showing first 3 employees:\n`);
    
    for (const emp of employees) {
      console.log(`Name: ${emp.name}`);
      console.log(`Email: ${emp.email}`);
      console.log(`Testing password "employee123"...`);
      const isValid = await bcrypt.compare('employee123', emp.password);
      console.log(`Result: ${isValid ? '✅ CORRECT' : '❌ Wrong'}`);
      console.log('---');
    }
    
    process.exit(0);
  })
  .catch(err => {
    console.error('❌ Error:', err);
    process.exit(1);
  });

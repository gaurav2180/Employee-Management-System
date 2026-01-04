import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Employee from './src/models/Employee.js';

dotenv.config();

const finalFixRoles = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('📦 Connected to MongoDB\n');

    const employees = await Employee.find();
    console.log(`Found ${employees.length} employees\n`);

    let updated = 0;

    for (const emp of employees) {
      const updates = {};

      // If designation is empty but role exists, copy role to designation
      if (!emp.designation && emp.role && emp.role !== 'employee' && emp.role !== 'admin') {
        updates.designation = emp.role;
      }
      
      // If designation is still empty, set default
      if (!emp.designation && !updates.designation) {
        updates.designation = 'Employee';
      }

      // Ensure role is always 'employee' for system access
      if (emp.role !== 'employee') {
        updates.role = 'employee';
      }

      if (Object.keys(updates).length > 0) {
        await Employee.updateOne({ _id: emp._id }, { $set: updates });
        console.log(`✅ ${emp.name}: designation="${updates.designation || emp.designation}", role="${updates.role || emp.role}"`);
        updated++;
      } else {
        console.log(`✓ ${emp.name}: Already correct`);
      }
    }

    console.log('\n' + '='.repeat(60));
    console.log(`🎉 Updated ${updated} employees!`);
    console.log('='.repeat(60));

    // Show sample
    const sample = await Employee.findOne({ email: 'john@company.com' });
    console.log('\n🔍 Sample (John):');
    console.log('- Name:', sample.name);
    console.log('- Designation (Job Title):', sample.designation);
    console.log('- Role (System Access):', sample.role);

    process.exit(0);
  } catch (error) {
    console.error('❌ Error:', error);
    process.exit(1);
  }
};

finalFixRoles();

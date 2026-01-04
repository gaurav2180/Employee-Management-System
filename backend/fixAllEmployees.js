import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import dotenv from 'dotenv';
import Employee from './src/models/Employee.js';

dotenv.config();

const fixAllEmployees = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('📦 Connected to MongoDB\n');

    // Get all employees
    const employees = await Employee.find();
    console.log(`Found ${employees.length} employees\n`);

    const hashedPassword = await bcrypt.hash('employee123', 10);
    console.log('🔐 Password hashed for all employees: employee123\n');

    let fixed = 0;
    let skipped = 0;

    for (const emp of employees) {
      try {
        // Update password and ensure consistent data
        const updateData = {
          password: hashedPassword
        };

        await Employee.updateOne(
          { _id: emp._id },
          { $set: updateData }
        );

        console.log(`✅ Fixed: ${emp.name} (${emp.email})`);
        fixed++;
      } catch (error) {
        console.log(`⚠️  Skipped: ${emp.name} - ${error.message}`);
        skipped++;
      }
    }

    console.log('\n' + '='.repeat(50));
    console.log(`🎉 Done! Fixed ${fixed} employees, Skipped ${skipped}`);
    console.log('='.repeat(50));
    console.log('\n📝 All employees can now login with password: employee123');
    console.log('📧 Example: john@company.com / employee123\n');

    process.exit(0);
  } catch (error) {
    console.error('❌ Error:', error);
    process.exit(1);
  }
};

fixAllEmployees();

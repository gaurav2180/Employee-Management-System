import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import dotenv from 'dotenv';
import Employee from './src/models/Employee.js';

dotenv.config();

const fixPasswords = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('📦 Connected to MongoDB');

    // Get all employees
    const employees = await Employee.find();
    console.log(`Found ${employees.length} employees`);

    // Update each employee with hashed password
    for (const emp of employees) {
      // Check if password exists and is not hashed
      if (!emp.password || !emp.password.startsWith('$2a$')) {
        const hashedPassword = await bcrypt.hash('john123', 10);
        await Employee.updateOne(
          { _id: emp._id },
          { password: hashedPassword }
        );
        console.log(`✅ Fixed password for ${emp.name} (${emp.email})`);
      } else {
        console.log(`✓ ${emp.name} password already hashed`);
      }
    }

    console.log('🎉 All passwords fixed!');
    console.log('\n📝 All employees can now login with password: john123');
    process.exit(0);
  } catch (error) {
    console.error('❌ Error:', error);
    process.exit(1);
  }
};

fixPasswords();

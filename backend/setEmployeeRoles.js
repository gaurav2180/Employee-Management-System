import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Employee from './src/models/Employee.js';

dotenv.config();

const setEmployeeRoles = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('📦 Connected to MongoDB\n');

    // Get all employees
    const employees = await Employee.find();
    console.log(`Found ${employees.length} employees\n`);

    let updated = 0;

    for (const emp of employees) {
      // Copy current role to designation if designation doesn't exist
      const updateData = {
        designation: emp.designation || emp.role || 'Developer',
        role: 'employee'
      };

      await Employee.updateOne(
        { _id: emp._id },
        { $set: updateData }
      );

      console.log(`✅ ${emp.name}: designation="${updateData.designation}", role="employee"`);
      updated++;
    }

    console.log('\n' + '='.repeat(60));
    console.log(`🎉 Updated ${updated} employees!`);
    console.log('='.repeat(60));
    
    // Verify
    const sample = await Employee.findOne({ email: 'john@company.com' });
    console.log('\n🔍 Verification (John):');
    console.log('- Name:', sample.name);
    console.log('- Email:', sample.email);
    console.log('- Designation (job):', sample.designation);
    console.log('- Role (system):', sample.role);
    console.log('- Password exists:', sample.password ? 'YES ✅' : 'NO ❌');
    console.log('\n📝 All employees now have role="employee" for authentication');

    process.exit(0);
  } catch (error) {
    console.error('❌ Error:', error);
    process.exit(1);
  }
};

setEmployeeRoles();

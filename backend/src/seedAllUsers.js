import mongoose from 'mongoose';
import dotenv from 'dotenv';
import User from './models/User.js';
import Employee from './models/Employee.js';

dotenv.config();

const seedAllUsers = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/emps_db');
    console.log('MongoDB Connected to emps_db');

    // Get all employees
    const employees = await Employee.find();
    console.log(`Found ${employees.length} employees`);

    // Clear existing users
    await User.deleteMany({});
    console.log('Cleared existing users');

    // Create admin user
    const adminUser = new User({
      name: "Admin User",
      email: "admin@company.com",
      password: "admin123",
      role: "admin"
    });
    await adminUser.save();
    console.log('✅ Created admin user');

    // Create user accounts for all employees
    let count = 0;
    for (const emp of employees) {
      // Skip admin email to avoid duplicate
      if (emp.email === 'admin@company.com') continue;

      // Generate simple password from name
      // Example: "Rahul Sharma" → password: "rahul123"
      const firstName = emp.name.split(' ')[0].toLowerCase();
      const password = `${firstName}123`;

      const user = new User({
        name: emp.name,
        email: emp.email,
        password: password,
        role: "employee"
      });

      await user.save();
      count++;
      console.log(`✅ Created user: ${emp.email} / ${password}`);
    }

    console.log(`\n🎉 Successfully created ${count} employee users + 1 admin!`);
    console.log('\n📋 Login Pattern:');
    console.log('   Email: Use employee email from database');
    console.log('   Password: firstname123 (e.g., "Rahul Sharma" → "rahul123")');
    console.log('\n🔑 Admin Credentials:');
    console.log('   Email: admin@company.com');
    console.log('   Password: admin123\n');

    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding users:', error);
    process.exit(1);
  }
};

seedAllUsers();

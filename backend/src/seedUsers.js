import mongoose from 'mongoose';
import dotenv from 'dotenv';
import User from './models/User.js';

dotenv.config();

const users = [
  {
    name: "Admin User",
    email: "admin@company.com",
    password: "admin123",
    role: "admin"
  },
  {
    name: "John Doe",
    email: "john@company.com",
    password: "john123",
    role: "employee"
  }
];

const seedUsers = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/emps_db');
    console.log('MongoDB Connected to emps_db');

    // Clear existing users
    await User.deleteMany({});
    console.log('Cleared existing users');

    // Insert new users (password will be hashed automatically by User model)
    for (const userData of users) {
      const user = new User(userData);
      await user.save();
      console.log(`✅ Created user: ${userData.email}`);
    }

    console.log('\n🎉 Users seeded successfully!');
    console.log('\n🔑 Login Credentials:');
    console.log('   Admin: admin@company.com / admin123');
    console.log('   Employee: john@company.com / john123\n');
    
    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding users:', error);
    process.exit(1);
  }
};

seedUsers();

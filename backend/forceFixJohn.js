import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import dotenv from 'dotenv';
import Employee from './src/models/Employee.js';

dotenv.config();

const forceFixJohn = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('📦 Connected to MongoDB');

    // Find John first
    const john = await Employee.findOne({ email: 'john@company.com' });
    
    if (!john) {
      console.log('❌ John not found in database');
      process.exit(1);
    }

    console.log('Found John:', john.name);
    console.log('Current password field:', john.password);

    // Hash the password
    const hashedPassword = await bcrypt.hash('john123', 10);
    console.log('🔐 Password hashed:', hashedPassword.substring(0, 20) + '...');

    // Update using the document directly
    john.password = hashedPassword;
    await john.save();

    console.log('✅ John saved!');

    // Verify it worked
    const updatedJohn = await Employee.findOne({ email: 'john@company.com' });
    console.log('\n🔍 Verification:');
    console.log('- Name:', updatedJohn.name);
    console.log('- Email:', updatedJohn.email);
    console.log('- Password exists:', updatedJohn.password ? 'YES ✅' : 'NO ❌');
    console.log('- Password value:', updatedJohn.password ? updatedJohn.password.substring(0, 20) + '...' : 'NONE');
    console.log('- Password is hashed:', updatedJohn.password?.startsWith('$2a$') ? 'YES ✅' : 'NO ❌');

    process.exit(0);
  } catch (error) {
    console.error('❌ Error:', error);
    process.exit(1);
  }
};

forceFixJohn();

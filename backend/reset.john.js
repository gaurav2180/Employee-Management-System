import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Employee from './src/models/Employee.js';
import bcrypt from 'bcryptjs';

dotenv.config();

mongoose.connect(process.env.MONGO_URI)
  .then(async () => {
    console.log('✅ Connected to MongoDB');
    
    const john = await Employee.findOne({ email: 'john@company.com' });
    
    if (john) {
      john.password = await bcrypt.hash('employee123', 10);
      john.isFirstLogin = true;
      await john.save();
      
      console.log('✅ Reset john@company.com password to: employee123');
      console.log('✅ Set isFirstLogin to: true');
    } else {
      console.log('❌ john@company.com not found');
    }
    
    process.exit(0);
  })
  .catch(err => {
    console.error('❌ Error:', err);
    process.exit(1);
  });

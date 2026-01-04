import mongoose from "mongoose";

const employeeSchema = new mongoose.Schema(
  {
    employeeId: { 
      type: String, 
      unique: true 
    },
    name: { 
      type: String, 
      required: true 
    },
    email: { 
      type: String, 
      required: true, 
      unique: true 
    },
    password: {
      type: String,
      required: true
    },
    phone: { 
      type: String, 
      required: true 
    },
    department: { 
      type: String, 
      required: true 
    },
    designation: {
      type: String, 
      required: true 
    },
    role: {
      type: String,
      enum: ['employee', 'admin'],
      default: 'employee'
    },
    salary: { 
      type: Number, 
      required: true 
    },
    joiningDate: { 
      type: Date, 
      required: true 
    },
    address: { 
      type: String 
    },
    status: { 
      type: String, 
      enum: ['active', 'inactive'], 
      default: 'active' 
    },
    // ✅ ADD THIS FIELD
    isFirstLogin: {
      type: Boolean,
      default: true
    }
  },
  { timestamps: true }
);

// Auto-generate employee ID before saving
employeeSchema.pre('save', async function() {
  if (!this.employeeId) {
    const count = await mongoose.model('Employee').countDocuments();
    this.employeeId = `EMP${String(count + 1).padStart(4, '0')}`;
  }
  
  // Set default role if not set
  if (!this.role) {
    this.role = 'employee';
  }
});

export default mongoose.model("Employee", employeeSchema);

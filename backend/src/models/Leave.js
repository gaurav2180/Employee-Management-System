// import mongoose from 'mongoose';

// const leaveSchema = new mongoose.Schema({
//   employee: {
//     type: mongoose.Schema.Types.ObjectId,
//     ref: 'Employee',
//     required: true
//   },
//   employeeName: {
//     type: String,
//     required: true
//   },
//   employeeEmail: {
//     type: String,
//     required: true
//   },
//   leaveType: {
//     type: String,
//     required: true,
//     enum: ['Casual Leave', 'Sick Leave', 'Earned Leave']
//   },
//   startDate: {
//     type: Date,
//     required: true
//   },
//   endDate: {
//     type: Date,
//     required: true
//   },
//   numberOfDays: {
//     type: Number,
//     required: true
//   },
//   reason: {
//     type: String,
//     required: true
//   },
//   status: {
//     type: String,
//     enum: ['Pending', 'Approved', 'Rejected'],
//     default: 'Pending'
//   },
//   adminComments: {
//     type: String
//   },
//   reviewedBy: {
//     type: String
//   },
//   reviewedDate: {
//     type: Date
//   }
// }, {
//   timestamps: true
// });

// export default mongoose.model('Leave', leaveSchema);


import mongoose from "mongoose";

const leaveSchema = new mongoose.Schema({
  employeeId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Employee",
    required: true
  },
  leaveType: {
    type: String,
    enum: ["sick", "casual", "earned", "unpaid"],
    required: true
  },
  startDate: {
    type: Date,
    required: true
  },
  endDate: {
    type: Date,
    required: true
  },
  reason: {
    type: String,
    required: true
  },
  status: {
    type: String,
    enum: ["pending", "approved", "rejected"],
    default: "pending"
  }
}, {
  timestamps: true
});

export default mongoose.model("Leave", leaveSchema);

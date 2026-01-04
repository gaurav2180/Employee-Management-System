// import { useState, useEffect } from "react";
// import { useNavigate } from "react-router-dom";
// import axios from "axios";
// import toast from "react-hot-toast";
// import { PlusIcon, CalendarIcon, ClockIcon } from "@heroicons/react/24/outline";

// export default function MyLeaves() {
//   const [leaves, setLeaves] = useState([]);
//   const [leaveBalance, setLeaveBalance] = useState(null);
//   const [loading, setLoading] = useState(true);
//   const [filter, setFilter] = useState('All');
//   const navigate = useNavigate();

//   useEffect(() => {
//     fetchLeaves();
//     fetchBalance();
//   }, []);

//   const fetchLeaves = async () => {
//     try {
//       const token = localStorage.getItem('token');
//       const response = await axios.get('http://localhost:5000/api/leaves/my-leaves', {
//         headers: { Authorization: `Bearer ${token}` }
//       });
//       setLeaves(response.data);
//     } catch (error) {
//       console.error(error);
//       toast.error('Failed to load leaves');
//     } finally {
//       setLoading(false);
//     }
//   };

//   const fetchBalance = async () => {
//     try {
//       const token = localStorage.getItem('token');
//       const response = await axios.get('http://localhost:5000/api/leaves/balance', {
//         headers: { Authorization: `Bearer ${token}` }
//       });
//       setLeaveBalance(response.data);
//     } catch (error) {
//       console.error(error);
//     }
//   };

//   const handleDelete = async (id) => {
//     if (!window.confirm('Are you sure you want to cancel this leave application?')) {
//       return;
//     }

//     const token = localStorage.getItem('token');
//     const deletePromise = axios.delete(`http://localhost:5000/api/leaves/${id}`, {
//       headers: { Authorization: `Bearer ${token}` }
//     });

//     toast.promise(deletePromise, {
//       loading: 'Cancelling leave...',
//       success: () => {
//         fetchLeaves();
//         fetchBalance();
//         return 'Leave cancelled successfully';
//       },
//       error: (err) => err.response?.data?.message || 'Failed to cancel leave',
//     });
//   };

//   const getStatusBadge = (status) => {
//     const styles = {
//       Pending: 'bg-yellow-100 text-yellow-800 border-yellow-200',
//       Approved: 'bg-green-100 text-green-800 border-green-200',
//       Rejected: 'bg-red-100 text-red-800 border-red-200'
//     };
//     return `px-3 py-1 rounded-full text-xs font-semibold border ${styles[status]}`;
//   };

//   const filteredLeaves = filter === 'All' 
//     ? leaves 
//     : leaves.filter(leave => leave.status === filter);

//   if (loading) {
//     return (
//       <div className="flex items-center justify-center min-h-[400px]">
//         <div className="text-center">
//           <div className="w-16 h-16 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
//           <p className="text-slate-600">Loading your leaves...</p>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div className="space-y-6">
//       {/* Header */}
//       <div className="flex items-center justify-between">
//         <div>
//           <h1 className="text-3xl font-bold text-slate-900">My Leaves</h1>
//           <p className="text-slate-600 mt-1">Manage your leave applications</p>
//         </div>
//         <button
//           onClick={() => navigate("/apply-leave")}
//           className="bg-gradient-to-r from-blue-500 to-blue-600 text-white px-6 py-3 rounded-xl hover:from-blue-600 hover:to-blue-700 font-medium shadow-lg shadow-blue-500/30 hover:shadow-xl transition-all inline-flex items-center"
//         >
//           <PlusIcon className="h-5 w-5 mr-2" />
//           Apply Leave
//         </button>
//       </div>

//       {/* Leave Balance Cards */}
//       {leaveBalance && (
//         <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
//           {Object.entries(leaveBalance).map(([type, data]) => (
//             <div key={type} className="bg-white/80 backdrop-blur-sm p-6 rounded-2xl border border-slate-200/60 shadow-lg">
//               <h3 className="text-sm font-semibold text-slate-600 mb-2">{type}</h3>
//               <div className="flex items-end justify-between">
//                 <div>
//                   <p className="text-3xl font-bold text-slate-900">
//                     {data.total - data.used}
//                   </p>
//                   <p className="text-sm text-slate-500">
//                     Available of {data.total}
//                   </p>
//                 </div>
//                 <div className="text-right">
//                   <p className="text-lg font-semibold text-red-600">{data.used}</p>
//                   <p className="text-xs text-slate-500">Used</p>
//                 </div>
//               </div>
//               <div className="mt-3 bg-slate-100 rounded-full h-2">
//                 <div 
//                   className="bg-gradient-to-r from-blue-500 to-blue-600 h-2 rounded-full transition-all"
//                   style={{ width: `${(data.used / data.total) * 100}%` }}
//                 />
//               </div>
//             </div>
//           ))}
//         </div>
//       )}

//       {/* Filter Tabs */}
//       <div className="flex space-x-2 bg-white/80 backdrop-blur-sm p-2 rounded-xl border border-slate-200/60 inline-flex">
//         {['All', 'Pending', 'Approved', 'Rejected'].map(status => (
//           <button
//             key={status}
//             onClick={() => setFilter(status)}
//             className={`px-4 py-2 rounded-lg font-medium transition-all ${
//               filter === status
//                 ? 'bg-gradient-to-r from-blue-500 to-blue-600 text-white shadow-lg'
//                 : 'text-slate-600 hover:bg-slate-100'
//             }`}
//           >
//             {status}
//           </button>
//         ))}
//       </div>

//       {/* Leaves List */}
//       <div className="bg-white/80 backdrop-blur-sm rounded-2xl border border-slate-200/60 shadow-lg overflow-hidden">
//         {filteredLeaves.length === 0 ? (
//           <div className="text-center py-12">
//             <CalendarIcon className="h-16 w-16 text-slate-300 mx-auto mb-4" />
//             <p className="text-slate-600 font-medium">No {filter.toLowerCase()} leave applications</p>
//             <button
//               onClick={() => navigate("/apply-leave")}
//               className="mt-4 text-blue-600 hover:text-blue-700 font-medium"
//             >
//               Apply for leave →
//             </button>
//           </div>
//         ) : (
//           <div className="overflow-x-auto">
//             <table className="w-full">
//               <thead className="bg-gradient-to-r from-slate-50 to-slate-100">
//                 <tr>
//                   <th className="px-6 py-4 text-left text-xs font-semibold text-slate-700 uppercase">Type</th>
//                   <th className="px-6 py-4 text-left text-xs font-semibold text-slate-700 uppercase">Duration</th>
//                   <th className="px-6 py-4 text-left text-xs font-semibold text-slate-700 uppercase">Days</th>
//                   <th className="px-6 py-4 text-left text-xs font-semibold text-slate-700 uppercase">Status</th>
//                   <th className="px-6 py-4 text-left text-xs font-semibold text-slate-700 uppercase">Applied</th>
//                   <th className="px-6 py-4 text-left text-xs font-semibold text-slate-700 uppercase">Actions</th>
//                 </tr>
//               </thead>
//               <tbody className="divide-y divide-slate-200">
//                 {filteredLeaves.map((leave) => (
//                   <tr key={leave._id} className="hover:bg-slate-50 transition-colors">
//                     <td className="px-6 py-4">
//                       <p className="font-semibold text-slate-900">{leave.leaveType}</p>
//                       <p className="text-sm text-slate-500">{leave.reason.substring(0, 50)}...</p>
//                     </td>
//                     <td className="px-6 py-4">
//                       <p className="text-sm text-slate-900">
//                         {new Date(leave.startDate).toLocaleDateString('en-IN', { day: '2-digit', month: 'short' })}
//                         {' → '}
//                         {new Date(leave.endDate).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' })}
//                       </p>
//                     </td>
//                     <td className="px-6 py-4">
//                       <span className="text-lg font-bold text-slate-900">{leave.numberOfDays}</span>
//                     </td>
//                     <td className="px-6 py-4">
//                       <span className={getStatusBadge(leave.status)}>
//                         {leave.status}
//                       </span>
//                       {leave.reviewedBy && (
//                         <p className="text-xs text-slate-500 mt-1">by {leave.reviewedBy}</p>
//                       )}
//                     </td>
//                     <td className="px-6 py-4 text-sm text-slate-600">
//                       {new Date(leave.appliedDate).toLocaleDateString('en-IN')}
//                     </td>
//                     <td className="px-6 py-4">
//                       {leave.status === 'Pending' && (
//                         <button
//                           onClick={() => handleDelete(leave._id)}
//                           className="text-red-600 hover:text-red-700 font-medium text-sm"
//                         >
//                           Cancel
//                         </button>
//                       )}
//                       {leave.adminComments && (
//                         <button
//                           onClick={() => toast(leave.adminComments, { icon: '💬' })}
//                           className="text-blue-600 hover:text-blue-700 font-medium text-sm ml-3"
//                         >
//                           View Comments
//                         </button>
//                       )}
//                     </td>
//                   </tr>
//                 ))}
//               </tbody>
//             </table>
//           </div>
//         )}
//       </div>
//     </div>
//   );
// // }
// import { useState, useEffect } from "react";
// import { useNavigate } from "react-router-dom";
// import axios from "axios";
// import toast from "react-hot-toast";
// import { PlusIcon, CalendarIcon, XMarkIcon } from "@heroicons/react/24/outline";

// export default function MyLeaves() {
//   const [leaves, setLeaves] = useState([]);
//   const [balance, setBalance] = useState({
//     casualLeave: 0,
//     sickLeave: 0,
//     earnedLeave: 0
//   });
//   const [filter, setFilter] = useState("All");
//   const [loading, setLoading] = useState(true);
//   const navigate = useNavigate();

//   useEffect(() => {
//     fetchData();
//   }, []);

//   const fetchData = async () => {
//     try {
//       const [leavesRes, balanceRes] = await Promise.all([
//         axios.get("http://localhost:5000/api/leaves/my-leaves"),
//         axios.get("http://localhost:5000/api/leaves/balance")
//       ]);

//       console.log("Leaves Response:", leavesRes.data);
//       console.log("Balance Response:", balanceRes.data);

//       setLeaves(leavesRes.data);
//       setBalance({
//         casualLeave: balanceRes.data.casualLeave || 0,
//         sickLeave: balanceRes.data.sickLeave || 0,
//         earnedLeave: balanceRes.data.earnedLeave || 0
//       });
//     } catch (error) {
//       console.error("Fetch error:", error);
//       toast.error("Failed to load leave data");
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleCancelLeave = async (id) => {
//     if (window.confirm("Are you sure you want to cancel this leave application?")) {
//       const cancelPromise = axios.delete(`http://localhost:5000/api/leaves/${id}`);

//       toast.promise(cancelPromise, {
//         loading: "Cancelling leave...",
//         success: () => {
//           fetchData();
//           return "Leave cancelled successfully!";
//         },
//         error: (err) => err.response?.data?.message || "Failed to cancel leave",
//       });
//     }
//   };

//   const filteredLeaves = filter === "All" 
//     ? leaves 
//     : leaves.filter(leave => leave.status === filter);

//   const getStatusBadge = (status) => {
//     const styles = {
//       Pending: "bg-yellow-100 text-yellow-800 border-yellow-200",
//       Approved: "bg-green-100 text-green-800 border-green-200",
//       Rejected: "bg-red-100 text-red-800 border-red-200"
//     };
//     return styles[status] || styles.Pending;
//   };

//   if (loading) {
//     return (
//       <div className="flex items-center justify-center min-h-[400px]">
//         <div className="text-center">
//           <div className="w-16 h-16 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
//           <p className="text-slate-600">Loading your leaves...</p>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div className="space-y-6">
//       {/* Header */}
//       <div className="flex flex-col md:flex-row md:items-center md:justify-between">
//         <div>
//           <h1 className="text-3xl font-bold text-slate-900">My Leaves</h1>
//           <p className="text-slate-600 mt-1">Manage your leave applications</p>
//         </div>
//         <button
//           onClick={() => navigate("/apply-leave")}
//           className="mt-4 md:mt-0 inline-flex items-center bg-gradient-to-r from-blue-500 to-blue-600 text-white px-6 py-3 rounded-xl hover:from-blue-600 hover:to-blue-700 font-medium shadow-lg shadow-blue-500/30 hover:shadow-xl hover:-translate-y-0.5 transition-all"
//         >
//           <PlusIcon className="h-5 w-5 mr-2" />
//           Apply Leave
//         </button>
//       </div>
// {/* Leave Balance Cards */}
// <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
//   {/* Casual Leave */}
//   <div className="bg-white/80 backdrop-blur-sm p-6 rounded-2xl border border-slate-200/60 shadow-lg">
//     <p className="text-sm font-semibold text-slate-600 mb-2">Casual Leave</p>
//     <div className="flex items-baseline space-x-2 mb-2">
//       <p className="text-4xl font-bold text-slate-900">
//         {balance.casualLeave}
//       </p>
//       <span className="text-lg text-slate-600">/ 12</span>
//     </div>
//     <div className="flex items-center justify-between text-sm mb-3">
//       <span className="text-slate-600">Available</span>
//       <span className="font-semibold text-slate-900">
//         {12 - balance.casualLeave} Used
//       </span>
//     </div>
//     <div className="bg-slate-200 rounded-full h-2 overflow-hidden">
//       <div 
//         className="bg-gradient-to-r from-blue-400 to-blue-500 h-full transition-all"
//         style={{ width: `${((12 - balance.casualLeave) / 12) * 100}%` }}
//       ></div>
//     </div>
//   </div>

//   {/* Sick Leave */}
//   <div className="bg-white/80 backdrop-blur-sm p-6 rounded-2xl border border-slate-200/60 shadow-lg">
//     <p className="text-sm font-semibold text-slate-600 mb-2">Sick Leave</p>
//     <div className="flex items-baseline space-x-2 mb-2">
//       <p className="text-4xl font-bold text-slate-900">
//         {balance.sickLeave}
//       </p>
//       <span className="text-lg text-slate-600">/ 7</span>
//     </div>
//     <div className="flex items-center justify-between text-sm mb-3">
//       <span className="text-slate-600">Available</span>
//       <span className="font-semibold text-slate-900">
//         {7 - balance.sickLeave} Used
//       </span>
//     </div>
//     <div className="bg-slate-200 rounded-full h-2 overflow-hidden">
//       <div 
//         className="bg-gradient-to-r from-green-400 to-green-500 h-full transition-all"
//         style={{ width: `${((7 - balance.sickLeave) / 7) * 100}%` }}
//       ></div>
//     </div>
//   </div>

//   {/* Earned Leave */}
//   <div className="bg-white/80 backdrop-blur-sm p-6 rounded-2xl border border-slate-200/60 shadow-lg">
//     <p className="text-sm font-semibold text-slate-600 mb-2">Earned Leave</p>
//     <div className="flex items-baseline space-x-2 mb-2">
//       <p className="text-4xl font-bold text-slate-900">
//         {balance.earnedLeave}
//       </p>
//       <span className="text-lg text-slate-600">/ 15</span>
//     </div>
//     <div className="flex items-center justify-between text-sm mb-3">
//       <span className="text-slate-600">Available</span>
//       <span className="font-semibold text-slate-900">
//         {15 - balance.earnedLeave} Used
//       </span>
//     </div>
//     <div className="bg-slate-200 rounded-full h-2 overflow-hidden">
//       <div 
//         className="bg-gradient-to-r from-purple-400 to-purple-500 h-full transition-all"
//         style={{ width: `${((15 - balance.earnedLeave) / 15) * 100}%` }}
//       ></div>
//     </div>
//   </div>
// </div>

//       {/* Filter Tabs */}
//       <div className="flex space-x-2 bg-white/80 backdrop-blur-sm p-2 rounded-xl border border-slate-200/60 w-fit">
//         {["All", "Pending", "Approved", "Rejected"].map((status) => (
//           <button
//             key={status}
//             onClick={() => setFilter(status)}
//             className={`px-6 py-2 rounded-lg font-medium transition-all ${
//               filter === status
//                 ? "bg-gradient-to-r from-blue-500 to-blue-600 text-white shadow-lg"
//                 : "text-slate-600 hover:bg-slate-100"
//             }`}
//           >
//             {status}
//           </button>
//         ))}
//       </div>

//       {/* Leave Applications */}
//       {filteredLeaves.length === 0 ? (
//         <div className="bg-white/80 backdrop-blur-sm rounded-2xl border border-slate-200/60 shadow-lg p-12 text-center">
//           <CalendarIcon className="h-16 w-16 text-slate-300 mx-auto mb-4" />
//           <h3 className="text-xl font-semibold text-slate-900 mb-2">
//             No {filter.toLowerCase()} leave applications
//           </h3>
//           <p className="text-slate-600 mb-6">
//             {filter === "All" 
//               ? "You haven't applied for any leaves yet"
//               : `You don't have any ${filter.toLowerCase()} leave applications`}
//           </p>
//           <button
//             onClick={() => navigate("/apply-leave")}
//             className="inline-flex items-center text-blue-600 hover:text-blue-700 font-medium"
//           >
//             Apply for leave →
//           </button>
//         </div>
//       ) : (
//         <div className="grid grid-cols-1 gap-4">
//           {filteredLeaves.map((leave) => (
//             <div
//               key={leave._id}
//               className="bg-white/80 backdrop-blur-sm rounded-2xl border border-slate-200/60 shadow-lg p-6 hover:shadow-xl transition-all"
//             >
//               <div className="flex items-start justify-between">
//                 <div className="flex-1">
//                   <div className="flex items-center space-x-3 mb-3">
//                     <h3 className="text-xl font-bold text-slate-900">
//                       {leave.leaveType}
//                     </h3>
//                     <span className={`px-3 py-1 rounded-full text-xs font-semibold border ${getStatusBadge(leave.status)}`}>
//                       {leave.status}
//                     </span>
//                   </div>

//                   <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
//                     <div>
//                       <p className="text-sm text-slate-600">Start Date</p>
//                       <p className="font-semibold text-slate-900">
//                         {new Date(leave.startDate).toLocaleDateString("en-IN")}
//                       </p>
//                     </div>
//                     <div>
//                       <p className="text-sm text-slate-600">End Date</p>
//                       <p className="font-semibold text-slate-900">
//                         {new Date(leave.endDate).toLocaleDateString("en-IN")}
//                       </p>
//                     </div>
//                     <div>
//                       <p className="text-sm text-slate-600">Duration</p>
//                       <p className="font-semibold text-slate-900">
//                         {leave.numberOfDays} {leave.numberOfDays === 1 ? "day" : "days"}
//                       </p>
//                     </div>
//                   </div>

//                   <div className="mb-3">
//                     <p className="text-sm text-slate-600 mb-1">Reason</p>
//                     <p className="text-slate-900">{leave.reason}</p>
//                   </div>

//                   {leave.adminComments && (
//                     <div className="bg-slate-50 p-3 rounded-lg">
//                       <p className="text-sm text-slate-600 mb-1">Admin Comments</p>
//                       <p className="text-slate-900">{leave.adminComments}</p>
//                       {leave.reviewedBy && (
//                         <p className="text-xs text-slate-500 mt-1">
//                           Reviewed by {leave.reviewedBy}
//                         </p>
//                       )}
//                     </div>
//                   )}
//                 </div>

//                 {leave.status === "Pending" && (
//                   <button
//                     onClick={() => handleCancelLeave(leave._id)}
//                     className="ml-4 p-2 text-red-600 hover:bg-red-50 rounded-lg transition-all"
//                     title="Cancel Leave"
//                   >
//                     <XMarkIcon className="h-5 w-5" />
//                   </button>
//                 )}
//               </div>
//             </div>
//           ))}
//         </div>
//       )}
//     </div>
//   );
// }

import { useState, useEffect } from "react";
import axios from "axios";
import toast from "react-hot-toast";
import {
  PlusIcon,
  ClockIcon,
  CheckCircleIcon,
  XCircleIcon,
  CalendarIcon,
} from "@heroicons/react/24/outline";

export default function MyLeaves() {
  const [leaves, setLeaves] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({
    leaveType: "sick",
    startDate: "",
    endDate: "",
    reason: "",
  });

  useEffect(() => {
    fetchLeaves();
  }, []);

  const fetchLeaves = async () => {
    try {
      setLoading(true);
      // ✅ FIXED: Removed /api prefix
      const response = await axios.get("http://localhost:5000/leaves/my-leaves", {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      });
      setLeaves(response.data);
    } catch (error) {
      console.error("Error fetching leaves:", error);
      toast.error("Failed to load your leaves");
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Validate dates
    if (new Date(formData.startDate) > new Date(formData.endDate)) {
      toast.error("End date must be after start date");
      return;
    }

    try {
      // ✅ FIXED: Removed /api prefix
      await axios.post("http://localhost:5000/leaves", formData, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      });
      toast.success("Leave request submitted successfully! ✅");
      fetchLeaves();
      closeModal();
    } catch (error) {
      console.error("Error submitting leave:", error);
      toast.error(error.response?.data?.error || "Failed to submit leave request");
    }
  };

  const closeModal = () => {
    setShowModal(false);
    setFormData({
      leaveType: "sick",
      startDate: "",
      endDate: "",
      reason: "",
    });
  };

  const getStatusBadge = (status) => {
    const badges = {
      pending: {
        bg: "bg-amber-100",
        text: "text-amber-700",
        icon: ClockIcon,
      },
      approved: {
        bg: "bg-green-100",
        text: "text-green-700",
        icon: CheckCircleIcon,
      },
      rejected: {
        bg: "bg-red-100",
        text: "text-red-700",
        icon: XCircleIcon,
      },
    };

    const badge = badges[status] || badges.pending;
    const Icon = badge.icon;

    return (
      <span
        className={`inline-flex items-center space-x-1 px-3 py-1 rounded-full text-xs font-semibold ${badge.bg} ${badge.text}`}
      >
        <Icon className="h-4 w-4" />
        <span className="capitalize">{status}</span>
      </span>
    );
  };

  const calculateDays = (start, end) => {
    const startDate = new Date(start);
    const endDate = new Date(end);
    const diffTime = Math.abs(endDate - startDate);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)) + 1;
    return diffDays;
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">My Leaves</h1>
          <p className="text-slate-600 mt-1">View and manage your leave requests</p>
        </div>
        <button
          onClick={() => setShowModal(true)}
          className="flex items-center space-x-2 bg-gradient-to-r from-blue-500 to-blue-600 text-white px-6 py-3 rounded-xl font-semibold hover:shadow-lg transition-all"
        >
          <PlusIcon className="h-5 w-5" />
          <span>Request Leave</span>
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-600 font-medium">Total Leaves</p>
              <p className="text-3xl font-bold text-slate-900 mt-2">{leaves.length}</p>
            </div>
            <CalendarIcon className="h-10 w-10 text-slate-400" />
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-600 font-medium">Pending</p>
              <p className="text-3xl font-bold text-amber-600 mt-2">
                {leaves.filter((l) => l.status === "pending").length}
              </p>
            </div>
            <ClockIcon className="h-10 w-10 text-amber-400" />
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-600 font-medium">Approved</p>
              <p className="text-3xl font-bold text-green-600 mt-2">
                {leaves.filter((l) => l.status === "approved").length}
              </p>
            </div>
            <CheckCircleIcon className="h-10 w-10 text-green-400" />
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-600 font-medium">Rejected</p>
              <p className="text-3xl font-bold text-red-600 mt-2">
                {leaves.filter((l) => l.status === "rejected").length}
              </p>
            </div>
            <XCircleIcon className="h-10 w-10 text-red-400" />
          </div>
        </div>
      </div>

      {/* Leaves Table */}
      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-slate-50 border-b border-slate-200">
              <tr>
                <th className="px-6 py-4 text-left text-sm font-semibold text-slate-700">
                  Leave Type
                </th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-slate-700">
                  Start Date
                </th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-slate-700">
                  End Date
                </th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-slate-700">
                  Days
                </th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-slate-700">
                  Reason
                </th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-slate-700">
                  Status
                </th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-slate-700">
                  Applied On
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {leaves.length === 0 ? (
                <tr>
                  <td colSpan="7" className="px-6 py-12 text-center">
                    <div className="flex flex-col items-center justify-center">
                      <CalendarIcon className="h-12 w-12 text-slate-300 mb-3" />
                      <p className="text-slate-600 font-medium">No leave requests yet</p>
                      <p className="text-slate-400 text-sm mt-1">
                        Click "Request Leave" to submit your first request
                      </p>
                    </div>
                  </td>
                </tr>
              ) : (
                leaves.map((leave) => (
                  <tr key={leave._id} className="hover:bg-slate-50 transition-colors">
                    <td className="px-6 py-4">
                      <span className="capitalize font-semibold text-slate-900">
                        {leave.leaveType}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-slate-700">
                      {new Date(leave.startDate).toLocaleDateString("en-IN")}
                    </td>
                    <td className="px-6 py-4 text-slate-700">
                      {new Date(leave.endDate).toLocaleDateString("en-IN")}
                    </td>
                    <td className="px-6 py-4 text-slate-700">
                      {calculateDays(leave.startDate, leave.endDate)} days
                    </td>
                    <td className="px-6 py-4 text-slate-700 max-w-xs truncate">
                      {leave.reason}
                    </td>
                    <td className="px-6 py-4">{getStatusBadge(leave.status)}</td>
                    <td className="px-6 py-4 text-slate-700">
                      {new Date(leave.createdAt).toLocaleDateString("en-IN")}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-xl w-full max-w-lg">
            <div className="p-6 border-b border-slate-200">
              <h2 className="text-2xl font-bold text-slate-900">Request Leave</h2>
            </div>

            <form onSubmit={handleSubmit} className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">
                  Leave Type *
                </label>
                <select
                  required
                  value={formData.leaveType}
                  onChange={(e) =>
                    setFormData({ ...formData, leaveType: e.target.value })
                  }
                  className="w-full px-4 py-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="sick">Sick Leave</option>
                  <option value="casual">Casual Leave</option>
                  <option value="earned">Earned Leave</option>
                  <option value="unpaid">Unpaid Leave</option>
                </select>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">
                    Start Date *
                  </label>
                  <input
                    type="date"
                    required
                    value={formData.startDate}
                    onChange={(e) =>
                      setFormData({ ...formData, startDate: e.target.value })
                    }
                    className="w-full px-4 py-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">
                    End Date *
                  </label>
                  <input
                    type="date"
                    required
                    value={formData.endDate}
                    onChange={(e) =>
                      setFormData({ ...formData, endDate: e.target.value })
                    }
                    className="w-full px-4 py-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">
                  Reason *
                </label>
                <textarea
                  required
                  rows="4"
                  value={formData.reason}
                  onChange={(e) =>
                    setFormData({ ...formData, reason: e.target.value })
                  }
                  className="w-full px-4 py-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Please provide a reason for your leave..."
                />
              </div>

              <div className="flex justify-end space-x-3 pt-4">
                <button
                  type="button"
                  onClick={closeModal}
                  className="px-6 py-3 border border-slate-300 rounded-xl font-semibold text-slate-700 hover:bg-slate-50 transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-3 bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-xl font-semibold hover:shadow-lg transition-all"
                >
                  Submit Request
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

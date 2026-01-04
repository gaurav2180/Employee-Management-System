// import { useState, useEffect } from "react";
// import axios from "axios";
// import toast from "react-hot-toast";
// import { 
//   CheckCircleIcon, 
//   XCircleIcon,
//   ClockIcon,
//   FunnelIcon 
// } from "@heroicons/react/24/outline";

// export default function ManageLeaves() {
//   const [leaves, setLeaves] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [filter, setFilter] = useState('Pending');
//   const [searchTerm, setSearchTerm] = useState('');
//   const [selectedLeave, setSelectedLeave] = useState(null);
//   const [showModal, setShowModal] = useState(false);
//   const [reviewData, setReviewData] = useState({
//     status: '',
//     adminComments: ''
//   });

//   useEffect(() => {
//     fetchLeaves();
//   }, []);

//   const fetchLeaves = async () => {
//     try {
//       const token = localStorage.getItem('token');
//       const response = await axios.get('http://localhost:5000/leaves/all', {
//         headers: { Authorization: `Bearer ${token}` }
//       });
//       setLeaves(response.data);
//     } catch (error) {
//       console.error(error);
//       toast.error('Failed to load leave applications');
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleReview = async (leaveId, status) => {
//     const leave = leaves.find(l => l._id === leaveId);
//     setSelectedLeave(leave);
//     setReviewData({ status, adminComments: '' });
//     setShowModal(true);
//   };

//   const submitReview = async () => {
//     const token = localStorage.getItem('token');
//     const reviewPromise = axios.put(
//       `http://localhost:5000/leaves/${selectedLeave._id}/review`,
//       reviewData,
//       { headers: { Authorization: `Bearer ${token}` }}
//     );

//     toast.promise(reviewPromise, {
//       loading: `${reviewData.status === 'Approved' ? 'Approving' : 'Rejecting'} leave...`,
//       success: () => {
//         fetchLeaves();
//         setShowModal(false);
//         setSelectedLeave(null);
//         return `Leave ${reviewData.status.toLowerCase()} successfully! ✅`;
//       },
//       error: (err) => err.response?.data?.message || 'Failed to update leave status',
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

//   const filteredLeaves = leaves
//     .filter(leave => filter === 'All' || leave.status === filter)
//     .filter(leave => 
//       leave.employeeName.toLowerCase().includes(searchTerm.toLowerCase()) ||
//       leave.employeeEmail.toLowerCase().includes(searchTerm.toLowerCase())
//     );

//   const stats = {
//     total: leaves.length,
//     pending: leaves.filter(l => l.status === 'Pending').length,
//     approved: leaves.filter(l => l.status === 'Approved').length,
//     rejected: leaves.filter(l => l.status === 'Rejected').length
//   };

//   if (loading) {
//     return (
//       <div className="flex items-center justify-center min-h-[400px]">
//         <div className="text-center">
//           <div className="w-16 h-16 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
//           <p className="text-slate-600">Loading leave applications...</p>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div className="space-y-6">
//       {/* Header */}
//       <div>
//         <h1 className="text-3xl font-bold text-slate-900">Manage Leave Applications</h1>
//         <p className="text-slate-600 mt-1">Review and approve employee leave requests</p>
//       </div>

//       {/* Stats Cards */}
//       <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
//         <div className="bg-white/80 backdrop-blur-sm p-6 rounded-2xl border border-slate-200/60 shadow-lg">
//           <p className="text-sm font-semibold text-slate-600 mb-2">Total Applications</p>
//           <p className="text-3xl font-bold text-slate-900">{stats.total}</p>
//         </div>
//         <div className="bg-yellow-50 border-2 border-yellow-200 p-6 rounded-2xl shadow-lg">
//           <p className="text-sm font-semibold text-yellow-800 mb-2">Pending</p>
//           <p className="text-3xl font-bold text-yellow-900">{stats.pending}</p>
//         </div>
//         <div className="bg-green-50 border-2 border-green-200 p-6 rounded-2xl shadow-lg">
//           <p className="text-sm font-semibold text-green-800 mb-2">Approved</p>
//           <p className="text-3xl font-bold text-green-900">{stats.approved}</p>
//         </div>
//         <div className="bg-red-50 border-2 border-red-200 p-6 rounded-2xl shadow-lg">
//           <p className="text-sm font-semibold text-red-800 mb-2">Rejected</p>
//           <p className="text-3xl font-bold text-red-900">{stats.rejected}</p>
//         </div>
//       </div>

//       {/* Search and Filter */}
//       <div className="flex flex-col md:flex-row gap-4">
//         <div className="flex-1">
//           <input
//             type="text"
//             placeholder="Search by employee name or email..."
//             className="w-full px-4 py-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
//             value={searchTerm}
//             onChange={(e) => setSearchTerm(e.target.value)}
//           />
//         </div>
//         <div className="flex space-x-2 bg-white/80 backdrop-blur-sm p-2 rounded-xl border border-slate-200/60">
//           {['All', 'Pending', 'Approved', 'Rejected'].map(status => (
//             <button
//               key={status}
//               onClick={() => setFilter(status)}
//               className={`px-4 py-2 rounded-lg font-medium transition-all ${
//                 filter === status
//                   ? 'bg-gradient-to-r from-blue-500 to-blue-600 text-white shadow-lg'
//                   : 'text-slate-600 hover:bg-slate-100'
//               }`}
//             >
//               {status}
//             </button>
//           ))}
//         </div>
//       </div>

//       {/* Leaves Table */}
//       <div className="bg-white/80 backdrop-blur-sm rounded-2xl border border-slate-200/60 shadow-lg overflow-hidden">
//         {filteredLeaves.length === 0 ? (
//           <div className="text-center py-12">
//             <FunnelIcon className="h-16 w-16 text-slate-300 mx-auto mb-4" />
//             <p className="text-slate-600 font-medium">No leave applications found</p>
//           </div>
//         ) : (
//           <div className="overflow-x-auto">
//             <table className="w-full">
//               <thead className="bg-gradient-to-r from-slate-50 to-slate-100">
//                 <tr>
//                   <th className="px-6 py-4 text-left text-xs font-semibold text-slate-700 uppercase">Employee</th>
//                   <th className="px-6 py-4 text-left text-xs font-semibold text-slate-700 uppercase">Type</th>
//                   <th className="px-6 py-4 text-left text-xs font-semibold text-slate-700 uppercase">Duration</th>
//                   <th className="px-6 py-4 text-left text-xs font-semibold text-slate-700 uppercase">Days</th>
//                   <th className="px-6 py-4 text-left text-xs font-semibold text-slate-700 uppercase">Reason</th>
//                   <th className="px-6 py-4 text-left text-xs font-semibold text-slate-700 uppercase">Status</th>
//                   <th className="px-6 py-4 text-left text-xs font-semibold text-slate-700 uppercase">Actions</th>
//                 </tr>
//               </thead>
//               <tbody className="divide-y divide-slate-200">
//                 {filteredLeaves.map((leave) => (
//                   <tr key={leave._id} className="hover:bg-slate-50 transition-colors">
//                     <td className="px-6 py-4">
//                       <p className="font-semibold text-slate-900">{leave.employeeName}</p>
//                       <p className="text-sm text-slate-500">{leave.employeeEmail}</p>
//                     </td>
//                     <td className="px-6 py-4">
//                       <span className="text-sm font-medium text-slate-900">{leave.leaveType}</span>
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
//                       <p className="text-sm text-slate-600 max-w-xs truncate">{leave.reason}</p>
//                     </td>
//                     <td className="px-6 py-4">
//                       <span className={getStatusBadge(leave.status)}>
//                         {leave.status}
//                       </span>
//                       {leave.reviewedBy && (
//                         <p className="text-xs text-slate-500 mt-1">by {leave.reviewedBy}</p>
//                       )}
//                     </td>
//                     <td className="px-6 py-4">
//                       {leave.status === 'Pending' ? (
//                         <div className="flex space-x-2">
//                           <button
//                             onClick={() => handleReview(leave._id, 'Approved')}
//                             className="bg-green-500 text-white p-2 rounded-lg hover:bg-green-600 transition-all"
//                             title="Approve"
//                           >
//                             <CheckCircleIcon className="h-5 w-5" />
//                           </button>
//                           <button
//                             onClick={() => handleReview(leave._id, 'Rejected')}
//                             className="bg-red-500 text-white p-2 rounded-lg hover:bg-red-600 transition-all"
//                             title="Reject"
//                           >
//                             <XCircleIcon className="h-5 w-5" />
//                           </button>
//                         </div>
//                       ) : (
//                         <span className="text-sm text-slate-500">
//                           {new Date(leave.reviewedDate).toLocaleDateString('en-IN')}
//                         </span>
//                       )}
//                     </td>
//                   </tr>
//                 ))}
//               </tbody>
//             </table>
//           </div>
//         )}
//       </div>

//       {/* Review Modal */}
//       {showModal && selectedLeave && (
//         <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
//           <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full p-8">
//             <h2 className="text-2xl font-bold text-slate-900 mb-6">
//               {reviewData.status === 'Approved' ? 'Approve' : 'Reject'} Leave Application
//             </h2>

//             <div className="bg-slate-50 rounded-xl p-6 mb-6">
//               <div className="grid grid-cols-2 gap-4">
//                 <div>
//                   <p className="text-sm text-slate-600">Employee</p>
//                   <p className="font-semibold text-slate-900">{selectedLeave.employeeName}</p>
//                 </div>
//                 <div>
//                   <p className="text-sm text-slate-600">Leave Type</p>
//                   <p className="font-semibold text-slate-900">{selectedLeave.leaveType}</p>
//                 </div>
//                 <div>
//                   <p className="text-sm text-slate-600">Duration</p>
//                   <p className="font-semibold text-slate-900">
//                     {new Date(selectedLeave.startDate).toLocaleDateString('en-IN')} - {new Date(selectedLeave.endDate).toLocaleDateString('en-IN')}
//                   </p>
//                 </div>
//                 <div>
//                   <p className="text-sm text-slate-600">Days</p>
//                   <p className="font-semibold text-slate-900">{selectedLeave.numberOfDays} day(s)</p>
//                 </div>
//                 <div className="col-span-2">
//                   <p className="text-sm text-slate-600 mb-2">Reason</p>
//                   <p className="text-slate-900">{selectedLeave.reason}</p>
//                 </div>
//               </div>
//             </div>

//             <div className="mb-6">
//               <label className="block text-sm font-semibold text-slate-700 mb-2">
//                 Admin Comments (Optional)
//               </label>
//               <textarea
//                 rows="3"
//                 className="w-full px-4 py-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
//                 placeholder="Add any comments for the employee..."
//                 value={reviewData.adminComments}
//                 onChange={(e) => setReviewData({ ...reviewData, adminComments: e.target.value })}
//               />
//             </div>

//             <div className="flex justify-end space-x-4">
//               <button
//                 onClick={() => {
//                   setShowModal(false);
//                   setSelectedLeave(null);
//                 }}
//                 className="px-6 py-3 border-2 border-slate-300 text-slate-700 rounded-xl hover:bg-slate-50 font-medium transition-all"
//               >
//                 Cancel
//               </button>
//               <button
//                 onClick={submitReview}
//                 className={`px-8 py-3 rounded-xl font-medium text-white shadow-lg transition-all ${
//                   reviewData.status === 'Approved'
//                     ? 'bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 shadow-green-500/30'
//                     : 'bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 shadow-red-500/30'
//                 }`}
//               >
//                 Confirm {reviewData.status}
//               </button>
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }

import { useState, useEffect } from "react";
import axios from "axios";
import toast from "react-hot-toast";
import {
  ClockIcon,
  CheckCircleIcon,
  XCircleIcon,
  MagnifyingGlassIcon,
} from "@heroicons/react/24/outline";

export default function ManageLeaves() {
  const [leaves, setLeaves] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    fetchLeaves();
  }, []);

  const fetchLeaves = async () => {
    try {
      setLoading(true);
      // ✅ FIXED: Removed /api prefix
      const response = await axios.get("http://localhost:5000/leaves", {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      });
      setLeaves(response.data);
    } catch (error) {
      console.error("Error fetching leaves:", error);
      toast.error("Failed to load leaves");
    } finally {
      setLoading(false);
    }
  };

  const handleStatusUpdate = async (leaveId, status) => {
    try {
      // ✅ FIXED: Removed /api prefix
      await axios.put(
        `http://localhost:5000/leaves/${leaveId}`,
        { status },
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        }
      );
      toast.success(`Leave ${status} successfully! ✅`);
      fetchLeaves();
    } catch (error) {
      console.error("Error updating leave:", error);
      toast.error("Failed to update leave status");
    }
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

  const filteredLeaves = leaves.filter(
    (leave) =>
      leave.employeeId?.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      leave.employeeId?.email?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      leave.leaveType?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      leave.status?.toLowerCase().includes(searchTerm.toLowerCase())
  );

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
          <h1 className="text-2xl font-bold text-slate-900">Manage Leaves</h1>
          <p className="text-slate-600 mt-1">
            Review and manage employee leave requests
          </p>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-600 font-medium">Total Requests</p>
              <p className="text-3xl font-bold text-slate-900 mt-2">
                {leaves.length}
              </p>
            </div>
            <ClockIcon className="h-10 w-10 text-slate-400" />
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

      {/* Search */}
      <div className="relative">
        <MagnifyingGlassIcon className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
        <input
          type="text"
          placeholder="Search by employee name, email, leave type, or status..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full pl-12 pr-4 py-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        />
      </div>

      {/* Leaves Table */}
      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-slate-50 border-b border-slate-200">
              <tr>
                <th className="px-6 py-4 text-left text-sm font-semibold text-slate-700">
                  Employee
                </th>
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
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {filteredLeaves.length === 0 ? (
                <tr>
                  <td colSpan="8" className="px-6 py-12 text-center">
                    <div className="flex flex-col items-center justify-center">
                      <ClockIcon className="h-12 w-12 text-slate-300 mb-3" />
                      <p className="text-slate-600 font-medium">
                        {searchTerm ? "No leaves found" : "No leave requests yet"}
                      </p>
                      <p className="text-slate-400 text-sm mt-1">
                        {searchTerm
                          ? "Try adjusting your search"
                          : "Leave requests will appear here"}
                      </p>
                    </div>
                  </td>
                </tr>
              ) : (
                filteredLeaves.map((leave) => (
                  <tr key={leave._id} className="hover:bg-slate-50 transition-colors">
                    <td className="px-6 py-4">
                      <div>
                        <p className="font-semibold text-slate-900">
                          {leave.employeeId?.name || "Unknown"}
                        </p>
                        <p className="text-sm text-slate-600">
                          {leave.employeeId?.email || "N/A"}
                        </p>
                        <p className="text-xs text-slate-500">
                          {leave.employeeId?.department || "N/A"}
                        </p>
                      </div>
                    </td>
                  <td className="px-6 py-4">
  <span className="inline-flex items-center px-3 py-1 rounded-lg bg-blue-50 text-blue-700 font-semibold text-sm capitalize">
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
                    <td className="px-6 py-4 text-slate-700 max-w-xs">
                      <p className="truncate" title={leave.reason}>
                        {leave.reason}
                      </p>
                    </td>
                    <td className="px-6 py-4">{getStatusBadge(leave.status)}</td>
                    <td className="px-6 py-4">
                      {leave.status === "pending" ? (
                        <div className="flex items-center space-x-2">
                          <button
                            onClick={() => handleStatusUpdate(leave._id, "approved")}
                            className="px-3 py-2 bg-green-100 text-green-700 rounded-lg hover:bg-green-200 font-semibold text-sm transition-colors"
                          >
                            Approve
                          </button>
                          <button
                            onClick={() => handleStatusUpdate(leave._id, "rejected")}
                            className="px-3 py-2 bg-red-100 text-red-700 rounded-lg hover:bg-red-200 font-semibold text-sm transition-colors"
                          >
                            Reject
                          </button>
                        </div>
                      ) : (
                        <span className="text-sm text-slate-500">No action</span>
                      )}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

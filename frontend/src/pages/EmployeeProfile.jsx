// import { useState, useEffect } from "react";
// import { useParams, useNavigate, Link } from "react-router-dom";
// import axios from "axios";
// import { 
//   ArrowLeftIcon, 
//   EnvelopeIcon, 
//   PhoneIcon, 
//   MapPinIcon,
//   CalendarIcon,
//   BriefcaseIcon,
//   BuildingOfficeIcon,
//   CurrencyRupeeIcon,
//   PencilSquareIcon
// } from "@heroicons/react/24/outline";
// import { useAuth } from "../context/AuthContext";

// export default function EmployeeProfile() {
//   const [employee, setEmployee] = useState(null);
//   const [loading, setLoading] = useState(true);
//   const { id } = useParams();
//   const navigate = useNavigate();
//   const { user } = useAuth();

//   useEffect(() => {
//     fetchEmployee();
//   }, [id]);

//   const fetchEmployee = async () => {
//     try {
//       const response = await axios.get(`http://localhost:5000/api/employees/${id}`);
//       setEmployee(response.data);
//     } catch (error) {
//       console.error(error);
//       alert("Error loading employee");
//       navigate("/employees");
//     } finally {
//       setLoading(false);
//     }
//   };

//   if (loading) {
//     return (
//       <div className="flex items-center justify-center min-h-[400px]">
//         <div className="text-center">
//           <div className="w-16 h-16 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
//           <p className="text-slate-600">Loading employee profile...</p>
//         </div>
//       </div>
//     );
//   }

//   if (!employee) return null;

//   const formatDate = (date) => {
//     return new Date(date).toLocaleDateString('en-IN', { 
//       day: 'numeric', 
//       month: 'long', 
//       year: 'numeric' 
//     });
//   };

//   return (
//     <div className="max-w-5xl mx-auto space-y-6">
//       {/* Back Button */}
//       <button
//         onClick={() => navigate("/employees")}
//         className="inline-flex items-center text-slate-700 hover:text-slate-900 font-medium hover:translate-x-1 transition-transform"
//       >
//         <ArrowLeftIcon className="h-5 w-5 mr-2" />
//         Back to Employees
//       </button>

//       {/* Profile Header */}
//       <div className="bg-gradient-to-r from-blue-500 to-blue-600 rounded-2xl p-8 text-white relative overflow-hidden">
//         <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -translate-y-32 translate-x-32"></div>
//         <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/10 rounded-full translate-y-24 -translate-x-24"></div>
        
//         <div className="relative flex items-start justify-between">
//           <div className="flex items-center space-x-6">
//             <div className="w-24 h-24 bg-white rounded-2xl flex items-center justify-center shadow-xl">
//               <span className="text-4xl font-bold text-blue-600">
//                 {employee.name.charAt(0).toUpperCase()}
//               </span>
//             </div>
//             <div>
//               <h1 className="text-3xl font-bold mb-2">{employee.name}</h1>
//               <div className="flex items-center space-x-4 text-blue-100">
//                 <span className="px-3 py-1 bg-white/20 rounded-lg text-sm font-medium">
//                   {employee.employeeId}
//                 </span>
//                 <span className="px-3 py-1 bg-white/20 rounded-lg text-sm font-medium">
//                   {employee.role}
//                 </span>
//                 <span className="px-3 py-1 bg-white/20 rounded-lg text-sm font-medium capitalize">
//                   {employee.status}
//                 </span>
//               </div>
//             </div>
//           </div>

//           {user?.role === 'admin' && (
//             <Link
//               to={`/edit-employee/${employee._id}`}
//               className="bg-white text-blue-600 px-6 py-3 rounded-xl font-medium hover:shadow-lg transition-all inline-flex items-center"
//             >
//               <PencilSquareIcon className="h-5 w-5 mr-2" />
//               Edit Profile
//             </Link>
//           )}
//         </div>
//       </div>

//       {/* Info Cards Grid */}
//       <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
//         {/* Contact Information */}
//         <div className="bg-white/80 backdrop-blur-sm p-6 rounded-2xl border border-slate-200/60 shadow-lg">
//           <h2 className="text-xl font-bold text-slate-900 mb-6 flex items-center">
//             <div className="w-2 h-6 bg-gradient-to-b from-blue-500 to-blue-600 rounded-full mr-3"></div>
//             Contact Information
//           </h2>
//           <div className="space-y-4">
//             <div className="flex items-start space-x-4">
//               <div className="w-10 h-10 bg-blue-50 rounded-lg flex items-center justify-center flex-shrink-0">
//                 <EnvelopeIcon className="h-5 w-5 text-blue-600" />
//               </div>
//               <div>
//                 <p className="text-sm text-slate-600">Email</p>
//                 <p className="text-slate-900 font-medium">{employee.email}</p>
//               </div>
//             </div>

//             <div className="flex items-start space-x-4">
//               <div className="w-10 h-10 bg-green-50 rounded-lg flex items-center justify-center flex-shrink-0">
//                 <PhoneIcon className="h-5 w-5 text-green-600" />
//               </div>
//               <div>
//                 <p className="text-sm text-slate-600">Phone</p>
//                 <p className="text-slate-900 font-medium">{employee.phone}</p>
//               </div>
//             </div>

//             {employee.address && (
//               <div className="flex items-start space-x-4">
//                 <div className="w-10 h-10 bg-purple-50 rounded-lg flex items-center justify-center flex-shrink-0">
//                   <MapPinIcon className="h-5 w-5 text-purple-600" />
//                 </div>
//                 <div>
//                   <p className="text-sm text-slate-600">Address</p>
//                   <p className="text-slate-900 font-medium">{employee.address}</p>
//                 </div>
//               </div>
//             )}
//           </div>
//         </div>

//         {/* Job Information */}
//         <div className="bg-white/80 backdrop-blur-sm p-6 rounded-2xl border border-slate-200/60 shadow-lg">
//           <h2 className="text-xl font-bold text-slate-900 mb-6 flex items-center">
//             <div className="w-2 h-6 bg-gradient-to-b from-green-500 to-green-600 rounded-full mr-3"></div>
//             Job Information
//           </h2>
//           <div className="space-y-4">
//             <div className="flex items-start space-x-4">
//               <div className="w-10 h-10 bg-blue-50 rounded-lg flex items-center justify-center flex-shrink-0">
//                 <BuildingOfficeIcon className="h-5 w-5 text-blue-600" />
//               </div>
//               <div>
//                 <p className="text-sm text-slate-600">Department</p>
//                 <p className="text-slate-900 font-medium">{employee.department}</p>
//               </div>
//             </div>

//             <div className="flex items-start space-x-4">
//               <div className="w-10 h-10 bg-purple-50 rounded-lg flex items-center justify-center flex-shrink-0">
//                 <BriefcaseIcon className="h-5 w-5 text-purple-600" />
//               </div>
//               <div>
//                 <p className="text-sm text-slate-600">Position</p>
//                 <p className="text-slate-900 font-medium">{employee.role}</p>
//               </div>
//             </div>

//             <div className="flex items-start space-x-4">
//               <div className="w-10 h-10 bg-green-50 rounded-lg flex items-center justify-center flex-shrink-0">
//                 <CurrencyRupeeIcon className="h-5 w-5 text-green-600" />
//               </div>
//               <div>
//                 <p className="text-sm text-slate-600">Annual Salary</p>
//                 <p className="text-slate-900 font-medium">₹{employee.salary.toLocaleString()}</p>
//               </div>
//             </div>

//             <div className="flex items-start space-x-4">
//               <div className="w-10 h-10 bg-orange-50 rounded-lg flex items-center justify-center flex-shrink-0">
//                 <CalendarIcon className="h-5 w-5 text-orange-600" />
//               </div>
//               <div>
//                 <p className="text-sm text-slate-600">Joining Date</p>
//                 <p className="text-slate-900 font-medium">{formatDate(employee.joiningDate)}</p>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* Stats Cards */}
//       <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
//         <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-6 rounded-2xl border border-blue-200">
//           <p className="text-sm font-medium text-blue-700 mb-2">Tenure</p>
//           <p className="text-2xl font-bold text-blue-900">
//             {Math.floor((new Date() - new Date(employee.joiningDate)) / (1000 * 60 * 60 * 24 * 365))} Years
//           </p>
//         </div>

//         <div className="bg-gradient-to-br from-green-50 to-green-100 p-6 rounded-2xl border border-green-200">
//           <p className="text-sm font-medium text-green-700 mb-2">Status</p>
//           <p className="text-2xl font-bold text-green-900 capitalize">{employee.status}</p>
//         </div>

//         <div className="bg-gradient-to-br from-purple-50 to-purple-100 p-6 rounded-2xl border border-purple-200">
//           <p className="text-sm font-medium text-purple-700 mb-2">Department</p>
//           <p className="text-2xl font-bold text-purple-900">{employee.department}</p>
//         </div>
//       </div>
//     </div>
//   );
// }

import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";
import toast from "react-hot-toast";
import {
  ArrowLeftIcon,
  PencilIcon,
  TrashIcon,
  EnvelopeIcon,
  PhoneIcon,
  MapPinIcon,
  BriefcaseIcon,
  CurrencyRupeeIcon,
  CalendarIcon,
} from "@heroicons/react/24/outline";

export default function EmployeeProfile() {
  const [employee, setEmployee] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const { id } = useParams();

  useEffect(() => {
    fetchEmployee();
  }, [id]);

  const fetchEmployee = async () => {
    try {
      const response = await axios.get(`http://localhost:5000/api/employees/${id}`);
      setEmployee(response.data);
    } catch (error) {
      console.error(error);
      toast.error("Failed to load employee");
      navigate("/employees");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    if (window.confirm(`Are you sure you want to delete ${employee.name}?`)) {
      const deletePromise = axios.delete(
        `http://localhost:5000/api/employees/${id}`
      );

      toast.promise(deletePromise, {
        loading: "Deleting employee...",
        success: () => {
          navigate("/employees");
          return "Employee deleted successfully!";
        },
        error: (err) =>
          err.response?.data?.message || "Failed to delete employee",
      });
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-slate-600">Loading employee profile...</p>
        </div>
      </div>
    );
  }

  if (!employee) return null;

  return (
    <div className="max-w-5xl mx-auto">
      {/* Back Button */}
      <button
        onClick={() => navigate("/employees")}
        className="inline-flex items-center text-slate-700 hover:text-slate-900 font-medium mb-6 hover:translate-x-1 transition-transform"
      >
        <ArrowLeftIcon className="h-5 w-5 mr-2" />
        Back to Employees
      </button>

      {/* Profile Card */}
      <div className="bg-white/80 backdrop-blur-sm rounded-2xl border border-slate-200/60 shadow-xl overflow-hidden">
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-500 to-blue-600 px-8 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center shadow-lg">
                <span className="text-3xl font-bold text-blue-600">
                  {employee.name.charAt(0).toUpperCase()}
                </span>
              </div>
              <div className="text-white">
                <h1 className="text-3xl font-bold">{employee.name}</h1>
                <p className="text-blue-100 mt-1">{employee.designation || employee.role}</p>
              </div>
            </div>
            <div className="flex space-x-3">
              <button
                onClick={() => navigate(`/edit-employee/${id}`)}
                className="bg-white text-blue-600 p-3 rounded-xl hover:bg-blue-50 transition-all shadow-lg"
                title="Edit Employee"
              >
                <PencilIcon className="h-5 w-5" />
              </button>
              <button
                onClick={handleDelete}
                className="bg-red-500 text-white p-3 rounded-xl hover:bg-red-600 transition-all shadow-lg"
                title="Delete Employee"
              >
                <TrashIcon className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="p-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Contact Information */}
            <div>
              <h2 className="text-lg font-semibold text-slate-900 mb-4 flex items-center">
                <div className="w-2 h-6 bg-gradient-to-b from-blue-400 to-blue-500 rounded-full mr-3"></div>
                Contact Information
              </h2>
              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <EnvelopeIcon className="h-5 w-5 text-slate-400 mt-1" />
                  <div>
                    <p className="text-sm text-slate-600">Email</p>
                    <p className="font-medium text-slate-900">{employee.email}</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <PhoneIcon className="h-5 w-5 text-slate-400 mt-1" />
                  <div>
                    <p className="text-sm text-slate-600">Phone</p>
                    <p className="font-medium text-slate-900">{employee.phone}</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <MapPinIcon className="h-5 w-5 text-slate-400 mt-1" />
                  <div>
                    <p className="text-sm text-slate-600">Address</p>
                    <p className="font-medium text-slate-900">
                      {employee.address || "Not provided"}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Professional Information */}
            <div>
              <h2 className="text-lg font-semibold text-slate-900 mb-4 flex items-center">
                <div className="w-2 h-6 bg-gradient-to-b from-green-400 to-green-500 rounded-full mr-3"></div>
                Professional Details
              </h2>
              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <BriefcaseIcon className="h-5 w-5 text-slate-400 mt-1" />
                  <div>
                    <p className="text-sm text-slate-600">Department</p>
                    <p className="font-medium text-slate-900">{employee.department}</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <BriefcaseIcon className="h-5 w-5 text-slate-400 mt-1" />
                  <div>
                    <p className="text-sm text-slate-600">Designation</p>
                    <p className="font-medium text-slate-900">{employee.designation || employee.role}</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <CurrencyRupeeIcon className="h-5 w-5 text-slate-400 mt-1" />
                  <div>
                    <p className="text-sm text-slate-600">Annual Salary</p>
                    <p className="font-medium text-slate-900">
                      ₹{employee.salary.toLocaleString()}
                    </p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <CalendarIcon className="h-5 w-5 text-slate-400 mt-1" />
                  <div>
                    <p className="text-sm text-slate-600">Joining Date</p>
                    <p className="font-medium text-slate-900">
                      {new Date(employee.joiningDate).toLocaleDateString("en-IN", {
                        day: "numeric",
                        month: "long",
                        year: "numeric",
                      })}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Status Badge */}
          <div className="mt-8 pt-6 border-t border-slate-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-600 mb-1">Employee ID</p>
                <p className="font-semibold text-slate-900">{employee.employeeId}</p>
              </div>
              <div>
                <span
                  className={`px-4 py-2 rounded-full text-sm font-semibold border ${
                    employee.status === "active"
                      ? "bg-green-100 text-green-800 border-green-200"
                      : "bg-red-100 text-red-800 border-red-200"
                  }`}
                >
                  {employee.status === "active" ? "Active" : "Inactive"}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

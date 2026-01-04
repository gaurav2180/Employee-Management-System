// import { useState, useEffect } from "react";
// import { Link } from "react-router-dom";
// import axios from "axios";
// import toast from "react-hot-toast"; // ADD THIS
// import { MagnifyingGlassIcon, PlusIcon, PencilSquareIcon, TrashIcon } from "@heroicons/react/24/outline";
// import { useAuth } from "../context/AuthContext";

// export default function Employees() {
//   const [employees, setEmployees] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [search, setSearch] = useState("");
//   const { user } = useAuth();

//   useEffect(() => {
//     fetchEmployees();
//   }, []);

//   const fetchEmployees = async () => {
//     try {
//       const response = await axios.get("http://localhost:5000/api/employees");
//       setEmployees(response.data);
//     } catch (error) {
//       console.error(error);
//       toast.error("Failed to load employees");
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleDelete = async (id, name) => {
//     // Custom confirmation toast
//     toast((t) => (
//       <div>
//         <p className="font-semibold text-slate-900 mb-3">Delete {name}?</p>
//         <p className="text-sm text-slate-600 mb-4">This action cannot be undone.</p>
//         <div className="flex gap-3">
//           <button
//             onClick={async () => {
//               toast.dismiss(t.id);
//               const deletePromise = axios.delete(`http://localhost:5000/api/employees/${id}`);
              
//               toast.promise(deletePromise, {
//                 loading: 'Deleting employee...',
//                 success: () => {
//                   fetchEmployees();
//                   return `${name} deleted successfully`;
//                 },
//                 error: 'Failed to delete employee',
//               });
//             }}
//             className="flex-1 bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition-colors font-medium text-sm"
//           >
//             Delete
//           </button>
//           <button
//             onClick={() => toast.dismiss(t.id)}
//             className="flex-1 bg-slate-200 text-slate-700 px-4 py-2 rounded-lg hover:bg-slate-300 transition-colors font-medium text-sm"
//           >
//             Cancel
//           </button>
//         </div>
//       </div>
//     ), {
//       duration: Infinity,
//       style: {
//         minWidth: '300px',
//       }
//     });
//   };

//   const filteredEmployees = employees.filter(emp =>
//     emp.name.toLowerCase().includes(search.toLowerCase()) ||
//     emp.department.toLowerCase().includes(search.toLowerCase())
//   );

//   if (loading) {
//     return (
//       <div className="flex items-center justify-center min-h-[400px]">
//         <div className="text-center">
//           <div className="w-16 h-16 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
//           <p className="text-slate-600">Loading employees...</p>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div className="space-y-6">
//       <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
//         <div className="relative flex-1 max-w-md">
//           <MagnifyingGlassIcon className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
//           <input
//             type="text"
//             placeholder="Search by name or department..."
//             className="w-full pl-12 pr-4 py-3.5 bg-white border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent shadow-sm transition-all"
//             value={search}
//             onChange={(e) => setSearch(e.target.value)}
//           />
//         </div>
        
//         {user?.role === 'admin' && (
//           <Link
//             to="/add-employee"
//             className="inline-flex items-center justify-center bg-gradient-to-r from-blue-500 to-blue-600 text-white px-6 py-3.5 rounded-xl hover:from-blue-600 hover:to-blue-700 transition-all font-medium shadow-lg shadow-blue-500/30 hover:shadow-xl hover:-translate-y-0.5"
//           >
//             <PlusIcon className="h-5 w-5 mr-2" />
//             Add Employee
//           </Link>
//         )}
//       </div>

//       <div className="bg-white/80 backdrop-blur-sm rounded-2xl border border-slate-200/60 shadow-lg overflow-hidden">
//         {filteredEmployees.length > 0 ? (
//           <div className="overflow-x-auto">
//             <table className="w-full">
//               <thead>
//                 <tr className="bg-gradient-to-r from-slate-50 to-slate-100 border-b border-slate-200">
//                   <th className="px-6 py-4 text-left text-xs font-bold text-slate-700 uppercase tracking-wider">
//                     Name
//                   </th>
//                   <th className="px-6 py-4 text-left text-xs font-bold text-slate-700 uppercase tracking-wider">
//                     Department
//                   </th>
//                   <th className="px-6 py-4 text-left text-xs font-bold text-slate-700 uppercase tracking-wider">
//                     Role
//                   </th>
//                   <th className="px-6 py-4 text-right text-xs font-bold text-slate-700 uppercase tracking-wider">
//                     Salary
//                   </th>
//                   <th className="px-6 py-4 text-center text-xs font-bold text-slate-700 uppercase tracking-wider">
//                     Actions
//                   </th>
//                 </tr>
//               </thead>
//               <tbody className="divide-y divide-slate-200">
//                 {filteredEmployees.map((employee) => (
//                   <tr key={employee._id} className="hover:bg-blue-50/50 transition-colors">
//                     <td className="px-6 py-4 whitespace-nowrap">
//                       <div className="flex items-center">
//                         <div className="w-10 h-10 bg-gradient-to-br from-blue-400 to-blue-600 rounded-full flex items-center justify-center text-white font-bold text-lg mr-3 shadow-md">
//                           {employee.name.charAt(0).toUpperCase()}
//                         </div>
//                         <Link 
//                           to={`/employee/${employee._id}`}
//                           className="font-medium text-slate-900 hover:text-blue-600 transition-colors"
//                         >
//                           {employee.name}
//                         </Link>
//                       </div>
//                     </td>
//                     <td className="px-6 py-4 whitespace-nowrap">
//                       <span className="px-3 py-1.5 bg-gradient-to-r from-blue-50 to-blue-100 text-blue-700 rounded-lg text-xs font-semibold border border-blue-200">
//                         {employee.department}
//                       </span>
//                     </td>
//                     <td className="px-6 py-4 whitespace-nowrap text-slate-700 font-medium">
//                       {employee.role}
//                     </td>
//                     <td className="px-6 py-4 whitespace-nowrap text-right font-bold text-green-600">
//                       ₹{employee.salary.toLocaleString()}
//                     </td>
//                     <td className="px-6 py-4 whitespace-nowrap">
//                       <div className="flex items-center justify-center space-x-2">
//                         {user?.role === 'admin' ? (
//                           <>
//                             <Link
//                               to={`/edit-employee/${employee._id}`}
//                               className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
//                               title="Edit Employee"
//                             >
//                               <PencilSquareIcon className="h-5 w-5" />
//                             </Link>
//                             <button 
//                               onClick={() => handleDelete(employee._id, employee.name)}
//                               className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
//                               title="Delete Employee"
//                             >
//                               <TrashIcon className="h-5 w-5" />
//                             </button>
//                           </>
//                         ) : (
//                           <span className="text-xs text-slate-500 font-medium px-3 py-1 bg-slate-100 rounded-full">
//                             View Only
//                           </span>
//                         )}
//                       </div>
//                     </td>
//                   </tr>
//                 ))}
//               </tbody>
//             </table>
//           </div>
//         ) : (
//           <div className="flex flex-col items-center justify-center py-20 px-6">
//             <div className="w-24 h-24 bg-gradient-to-br from-purple-100 to-purple-200 rounded-full flex items-center justify-center mb-6 shadow-lg">
//               <svg className="w-14 h-14 text-purple-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
//               </svg>
//             </div>
//             <h3 className="text-xl font-bold text-slate-800 mb-2">
//               {search ? "No employees found" : "No employees yet"}
//             </h3>
//             <p className="text-slate-500 text-center max-w-sm">
//               {search 
//                 ? "Try adjusting your search terms or filters" 
//                 : "Get started by adding your first employee to the system"}
//             </p>
//             {!search && user?.role === 'admin' && (
//               <Link
//                 to="/add-employee"
//                 className="mt-6 inline-flex items-center bg-gradient-to-r from-blue-500 to-blue-600 text-white px-6 py-3 rounded-xl hover:from-blue-600 hover:to-blue-700 transition-all font-medium shadow-lg shadow-blue-500/30"
//               >
//                 <PlusIcon className="h-5 w-5 mr-2" />
//                 Add Your First Employee
//               </Link>
//             )}
//           </div>
//         )}
//       </div>
//     </div>
//   );
// }

// import { useState, useEffect } from "react";
// import { useNavigate } from "react-router-dom";
// import axios from "axios";
// import toast from "react-hot-toast";
// import {
//   MagnifyingGlassIcon,
//   PlusIcon,
//   UserGroupIcon,
// } from "@heroicons/react/24/outline";

// export default function Employees() {
//   const [employees, setEmployees] = useState([]);
//   const [filteredEmployees, setFilteredEmployees] = useState([]);
//   const [searchTerm, setSearchTerm] = useState("");
//   const [loading, setLoading] = useState(true);
//   const navigate = useNavigate();

//   useEffect(() => {
//     fetchEmployees();
//   }, []);

//   useEffect(() => {
//     const filtered = employees.filter(
//       (emp) =>
//         emp.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
//         emp.department.toLowerCase().includes(searchTerm.toLowerCase()) ||
//         emp.email.toLowerCase().includes(searchTerm.toLowerCase())
//     );
//     setFilteredEmployees(filtered);
//   }, [searchTerm, employees]);

//   const fetchEmployees = async () => {
//     try {
//       const response = await axios.get("http://localhost:5000/employees");
//       setEmployees(response.data);
//       setFilteredEmployees(response.data);
//     } catch (error) {
//       console.error(error);
//       toast.error("Failed to load employees");
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleDelete = async (id, name) => {
//     if (window.confirm(`Are you sure you want to delete ${name}?`)) {
//       const deletePromise = axios.delete(
//         `http://localhost:5000/api/employees/${id}`
//       );

//       toast.promise(deletePromise, {
//         loading: "Deleting employee...",
//         success: () => {
//           fetchEmployees();
//           return "Employee deleted successfully!";
//         },
//         error: (err) =>
//           err.response?.data?.message || "Failed to delete employee",
//       });
//     }
//   };

//   const getStatusBadge = (status) => {
//     return status === "active"
//       ? "bg-green-100 text-green-800 border-green-200"
//       : "bg-red-100 text-red-800 border-red-200";
//   };

//   if (loading) {
//     return (
//       <div className="flex items-center justify-center min-h-[400px]">
//         <div className="text-center">
//           <div className="w-16 h-16 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
//           <p className="text-slate-600">Loading employees...</p>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div className="space-y-6">
//       {/* Header */}
//       <div className="flex flex-col md:flex-row md:items-center md:justify-between">
//         <div>
//           <h1 className="text-3xl font-bold text-slate-900">Employees</h1>
//           <p className="text-slate-600 mt-1">
//             Manage your team members and their information
//           </p>
//         </div>
//         <button
//           onClick={() => navigate("/add-employee")}
//           className="mt-4 md:mt-0 inline-flex items-center bg-gradient-to-r from-blue-500 to-blue-600 text-white px-6 py-3 rounded-xl hover:from-blue-600 hover:to-blue-700 font-medium shadow-lg shadow-blue-500/30 hover:shadow-xl hover:-translate-y-0.5 transition-all"
//         >
//           <PlusIcon className="h-5 w-5 mr-2" />
//           Add Employee
//         </button>
//       </div>

//       {/* Search Bar */}
//       <div className="relative">
//         <MagnifyingGlassIcon className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
//         <input
//           type="text"
//           placeholder="Search by name, department, or email..."
//           className="w-full pl-12 pr-4 py-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
//           value={searchTerm}
//           onChange={(e) => setSearchTerm(e.target.value)}
//         />
//       </div>

//       {/* Employees Table */}
//       {filteredEmployees.length === 0 ? (
//         <div className="bg-white/80 backdrop-blur-sm rounded-2xl border border-slate-200/60 shadow-lg p-12 text-center">
//           <UserGroupIcon className="h-16 w-16 text-slate-300 mx-auto mb-4" />
//           <h3 className="text-xl font-semibold text-slate-900 mb-2">
//             No employees yet
//           </h3>
//           <p className="text-slate-600 mb-6">
//             Get started by adding your first employee to the system
//           </p>
//           <button
//             onClick={() => navigate("/add-employee")}
//             className="inline-flex items-center bg-gradient-to-r from-blue-500 to-blue-600 text-white px-6 py-3 rounded-xl hover:from-blue-600 hover:to-blue-700 font-medium shadow-lg"
//           >
//             <PlusIcon className="h-5 w-5 mr-2" />
//             Add Your First Employee
//           </button>
//         </div>
//       ) : (
//         <div className="bg-white/80 backdrop-blur-sm rounded-2xl border border-slate-200/60 shadow-lg overflow-hidden">
//           <div className="overflow-x-auto">
//             <table className="w-full">
//               <thead className="bg-gradient-to-r from-slate-50 to-slate-100">
//                 <tr>
//                   <th className="px-6 py-4 text-left text-xs font-semibold text-slate-700 uppercase tracking-wider">
//                     Employee
//                   </th>
//                   <th className="px-6 py-4 text-left text-xs font-semibold text-slate-700 uppercase tracking-wider">
//                     Department
//                   </th>
//                   <th className="px-6 py-4 text-left text-xs font-semibold text-slate-700 uppercase tracking-wider">
//                     Designation
//                   </th>
//                   <th className="px-6 py-4 text-left text-xs font-semibold text-slate-700 uppercase tracking-wider">
//                     Salary
//                   </th>
//                   <th className="px-6 py-4 text-left text-xs font-semibold text-slate-700 uppercase tracking-wider">
//                     Status
//                   </th>
//                   <th className="px-6 py-4 text-left text-xs font-semibold text-slate-700 uppercase tracking-wider">
//                     Actions
//                   </th>
//                 </tr>
//               </thead>
//               <tbody className="divide-y divide-slate-200">
//                 {filteredEmployees.map((employee) => (
//                   <tr
//                     key={employee._id}
//                     className="hover:bg-slate-50 transition-colors cursor-pointer"
//                     onClick={() => navigate(`/employee/${employee._id}`)}
//                   >
//                     <td className="px-6 py-4">
//                       <div>
//                         <p className="font-semibold text-slate-900">
//                           {employee.name}
//                         </p>
//                         <p className="text-sm text-slate-500">
//                           {employee.email}
//                         </p>
//                       </div>
//                     </td>
//                     <td className="px-6 py-4 text-slate-900">
//                       {employee.department}
//                     </td>
//                     <td className="px-6 py-4 text-slate-900">
//                       {employee.designation || employee.role}
//                     </td>
//                     <td className="px-6 py-4 text-slate-900 font-medium">
//                       ₹{employee.salary.toLocaleString()}
//                     </td>
//                     <td className="px-6 py-4">
//                       <span
//                         className={`px-3 py-1 rounded-full text-xs font-semibold border ${getStatusBadge(
//                           employee.status
//                         )}`}
//                       >
//                         {employee.status}
//                       </span>
//                     </td>
//                     <td className="px-6 py-4">
//                       <div className="flex space-x-2" onClick={(e) => e.stopPropagation()}>
//                         <button
//                           onClick={() =>
//                             navigate(`/edit-employee/${employee._id}`)
//                           }
//                           className="text-blue-600 hover:text-blue-800 font-medium text-sm"
//                         >
//                           Edit
//                         </button>
//                         <button
//                           onClick={() =>
//                             handleDelete(employee._id, employee.name)
//                           }
//                           className="text-red-600 hover:text-red-800 font-medium text-sm"
//                         >
//                           Delete
//                         </button>
//                       </div>
//                     </td>
//                   </tr>
//                 ))}
//               </tbody>
//             </table>
//           </div>
//         </div>
//       )}

//       {/* Results Count */}
//       {filteredEmployees.length > 0 && (
//         <p className="text-sm text-slate-600 text-center">
//           Showing {filteredEmployees.length} of {employees.length} employees
//         </p>
//       )}
//     </div>
//   );
// }


import { useState, useEffect } from "react";
import axios from "axios";
import toast from "react-hot-toast";
import {
  UserPlusIcon,
  MagnifyingGlassIcon,
  PencilSquareIcon,
  TrashIcon,
} from "@heroicons/react/24/outline";

export default function Employees() {
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [editingEmployee, setEditingEmployee] = useState(null);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    department: "",
    designation: "",
    salary: "",
    joiningDate: "",
    address: "",
  });

  useEffect(() => {
    fetchEmployees();
  }, []);

  const fetchEmployees = async () => {
    try {
      setLoading(true);
      // ✅ FIXED URL
      const response = await axios.get("http://localhost:5000/employees");
      setEmployees(response.data);
    } catch (error) {
      console.error("Error fetching employees:", error);
      toast.error("Failed to load employees");
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingEmployee) {
        // ✅ FIXED URL
        await axios.put(
          `http://localhost:5000/employees/${editingEmployee._id}`,
          formData
        );
        toast.success("Employee updated successfully!");
      } else {
        // ✅ FIXED URL
        await axios.post("http://localhost:5000/employees", formData);
        toast.success("Employee added successfully!");
      }
      fetchEmployees();
      closeModal();
    } catch (error) {
      console.error("Error saving employee:", error);
      toast.error(error.response?.data?.error || "Failed to save employee");
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this employee?")) {
      try {
        // ✅ FIXED URL
        await axios.delete(`http://localhost:5000/employees/${id}`);
        toast.success("Employee deleted successfully!");
        fetchEmployees();
      } catch (error) {
        console.error("Error deleting employee:", error);
        toast.error("Failed to delete employee");
      }
    }
  };

  const openModal = (employee = null) => {
    if (employee) {
      setEditingEmployee(employee);
      setFormData({
        name: employee.name,
        email: employee.email,
        phone: employee.phone,
        department: employee.department,
        designation: employee.designation,
        salary: employee.salary,
        joiningDate: employee.joiningDate?.split("T")[0] || "",
        address: employee.address || "",
      });
    } else {
      setEditingEmployee(null);
      setFormData({
        name: "",
        email: "",
        phone: "",
        department: "",
        designation: "",
        salary: "",
        joiningDate: "",
        address: "",
      });
    }
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setEditingEmployee(null);
    setFormData({
      name: "",
      email: "",
      phone: "",
      department: "",
      designation: "",
      salary: "",
      joiningDate: "",
      address: "",
    });
  };

  const filteredEmployees = employees.filter(
    (emp) =>
      emp.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      emp.email?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      emp.department?.toLowerCase().includes(searchTerm.toLowerCase())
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
          <h1 className="text-2xl font-bold text-slate-900">Employees</h1>
          <p className="text-slate-600 mt-1">
            Manage your team members and their information
          </p>
        </div>
        <button
          onClick={() => openModal()}
          className="flex items-center space-x-2 bg-gradient-to-r from-blue-500 to-blue-600 text-white px-6 py-3 rounded-xl font-semibold hover:shadow-lg transition-all"
        >
          <UserPlusIcon className="h-5 w-5" />
          <span>Add Employee</span>
        </button>
      </div>

      {/* Search */}
      <div className="relative">
        <MagnifyingGlassIcon className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
        <input
          type="text"
          placeholder="Search by name, department, or email..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full pl-12 pr-4 py-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        />
      </div>

      {/* Employees Table */}
      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-slate-50 border-b border-slate-200">
              <tr>
                <th className="px-6 py-4 text-left text-sm font-semibold text-slate-700">
                  Employee
                </th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-slate-700">
                  Department
                </th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-slate-700">
                  Designation
                </th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-slate-700">
                  Salary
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
              {filteredEmployees.length === 0 ? (
                <tr>
                  <td colSpan="6" className="px-6 py-12 text-center">
                    <div className="flex flex-col items-center justify-center">
                      <UserPlusIcon className="h-12 w-12 text-slate-300 mb-3" />
                      <p className="text-slate-600 font-medium">No employees found</p>
                      <p className="text-slate-400 text-sm mt-1">
                        {searchTerm
                          ? "Try adjusting your search"
                          : "Get started by adding your first employee"}
                      </p>
                    </div>
                  </td>
                </tr>
              ) : (
                filteredEmployees.map((employee) => (
                  <tr key={employee._id} className="hover:bg-slate-50 transition-colors">
                    <td className="px-6 py-4">
                      <div>
                        <p className="font-semibold text-slate-900">{employee.name}</p>
                        <p className="text-sm text-slate-600">{employee.email}</p>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-slate-700">{employee.department}</td>
                    <td className="px-6 py-4 text-slate-700">{employee.designation}</td>
                    <td className="px-6 py-4 text-slate-700">
                      ₹{employee.salary?.toLocaleString()}
                    </td>
                    <td className="px-6 py-4">
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-semibold ${
                          employee.status === "active"
                            ? "bg-green-100 text-green-700"
                            : "bg-red-100 text-red-700"
                        }`}
                      >
                        {employee.status}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center space-x-2">
                        <button
                          onClick={() => openModal(employee)}
                          className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                        >
                          <PencilSquareIcon className="h-5 w-5" />
                        </button>
                        <button
                          onClick={() => handleDelete(employee._id)}
                          className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                        >
                          <TrashIcon className="h-5 w-5" />
                        </button>
                      </div>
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
          <div className="bg-white rounded-2xl shadow-xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b border-slate-200">
              <h2 className="text-2xl font-bold text-slate-900">
                {editingEmployee ? "Edit Employee" : "Add New Employee"}
              </h2>
            </div>

            <form onSubmit={handleSubmit} className="p-6 space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                    className="w-full px-4 py-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">
                    Email *
                  </label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) =>
                      setFormData({ ...formData, email: e.target.value })
                    }
                    className="w-full px-4 py-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">
                    Phone *
                  </label>
                  <input
                    type="tel"
                    required
                    value={formData.phone}
                    onChange={(e) =>
                      setFormData({ ...formData, phone: e.target.value })
                    }
                    className="w-full px-4 py-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">
                    Department *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.department}
                    onChange={(e) =>
                      setFormData({ ...formData, department: e.target.value })
                    }
                    className="w-full px-4 py-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">
                    Designation *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.designation}
                    onChange={(e) =>
                      setFormData({ ...formData, designation: e.target.value })
                    }
                    className="w-full px-4 py-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">
                    Salary *
                  </label>
                  <input
                    type="number"
                    required
                    value={formData.salary}
                    onChange={(e) =>
                      setFormData({ ...formData, salary: e.target.value })
                    }
                    className="w-full px-4 py-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">
                    Joining Date *
                  </label>
                  <input
                    type="date"
                    required
                    value={formData.joiningDate}
                    onChange={(e) =>
                      setFormData({ ...formData, joiningDate: e.target.value })
                    }
                    className="w-full px-4 py-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>

                <div className="md:col-span-2">
                  <label className="block text-sm font-semibold text-slate-700 mb-2">
                    Address
                  </label>
                  <textarea
                    value={formData.address}
                    onChange={(e) =>
                      setFormData({ ...formData, address: e.target.value })
                    }
                    rows="3"
                    className="w-full px-4 py-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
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
                  {editingEmployee ? "Update Employee" : "Add Employee"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

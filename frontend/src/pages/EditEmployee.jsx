// import { useState, useEffect } from "react";
// import { useNavigate, useParams } from "react-router-dom";
// import axios from "axios";
// import toast from "react-hot-toast";
// import { ArrowLeftIcon } from "@heroicons/react/24/outline";

// const departments = ["Engineering", "HR", "Finance", "Marketing", "Sales"];
// const roles = ["Developer", "Manager", "Designer", "Analyst", "Intern"];

// export default function EditEmployee() {
//   const [formData, setFormData] = useState({
//     name: "",
//     email: "",
//     phone: "",
//     department: "",
//     role: "",
//     salary: "",
//     joiningDate: "",
//     address: ""
//   });
//   const [loading, setLoading] = useState(false);
//   const [fetchLoading, setFetchLoading] = useState(true);
//   const navigate = useNavigate();
//   const { id } = useParams();

//   useEffect(() => {
//     fetchEmployee();
//   }, [id]);

//   const fetchEmployee = async () => {
//     try {
//       const response = await axios.get(`http://localhost:5000/api/employees/${id}`);
//       const employee = response.data;
//       setFormData({
//         name: employee.name,
//         email: employee.email,
//         phone: employee.phone,
//         department: employee.department,
//         role: employee.role,
//         salary: employee.salary.toString(),
//         joiningDate: employee.joiningDate ? new Date(employee.joiningDate).toISOString().split('T')[0] : "",
//         address: employee.address || ""
//       });
//     } catch (error) {
//       console.error(error);
//       toast.error("Failed to load employee data");
//       navigate("/employees");
//     } finally {
//       setFetchLoading(false);
//     }
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setLoading(true);
    
//     const updatePromise = axios.put(`http://localhost:5000/api/employees/${id}`, {
//       ...formData,
//       salary: parseInt(formData.salary)
//     });

//     toast.promise(updatePromise, {
//       loading: 'Updating employee...',
//       success: () => {
//         setTimeout(() => navigate("/employees"), 500);
//         return `${formData.name} updated successfully! ✅`;
//       },
//       error: (err) => err.response?.data?.message || 'Failed to update employee',
//     }).finally(() => setLoading(false));
//   };

//   if (fetchLoading) {
//     return (
//       <div className="flex items-center justify-center min-h-[400px]">
//         <div className="text-center">
//           <div className="w-16 h-16 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
//           <p className="text-slate-600">Loading employee data...</p>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div className="max-w-4xl mx-auto">
//       <button
//         onClick={() => navigate("/employees")}
//         className="inline-flex items-center text-slate-700 hover:text-slate-900 font-medium mb-6 hover:translate-x-1 transition-transform"
//       >
//         <ArrowLeftIcon className="h-5 w-5 mr-2" />
//         Back to Employees
//       </button>

//       <div className="bg-white/80 backdrop-blur-sm p-8 lg:p-10 rounded-2xl border border-slate-200/60 shadow-xl">
//         <h1 className="text-3xl font-bold bg-gradient-to-r from-slate-900 to-slate-700 bg-clip-text text-transparent mb-8">
//           Edit Employee
//         </h1>
        
//         <form onSubmit={handleSubmit} className="space-y-8">
//           {/* Personal Information */}
//           <div>
//             <h2 className="text-lg font-semibold text-slate-900 mb-4 flex items-center">
//               <div className="w-2 h-6 bg-gradient-to-b from-blue-500 to-blue-600 rounded-full mr-3"></div>
//               Personal Information
//             </h2>
//             <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//               <div>
//                 <label className="block text-sm font-semibold text-slate-700 mb-2">
//                   Full Name *
//                 </label>
//                 <input
//                   type="text"
//                   required
//                   className="w-full px-4 py-3.5 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent shadow-sm transition-all"
//                   placeholder="John Doe"
//                   value={formData.name}
//                   onChange={(e) => setFormData({ ...formData, name: e.target.value })}
//                 />
//               </div>

//               <div>
//                 <label className="block text-sm font-semibold text-slate-700 mb-2">
//                   Email Address *
//                 </label>
//                 <input
//                   type="email"
//                   required
//                   className="w-full px-4 py-3.5 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent shadow-sm transition-all"
//                   placeholder="john@company.com"
//                   value={formData.email}
//                   onChange={(e) => setFormData({ ...formData, email: e.target.value })}
//                 />
//               </div>

//               <div>
//                 <label className="block text-sm font-semibold text-slate-700 mb-2">
//                   Phone Number *
//                 </label>
//                 <input
//                   type="tel"
//                   required
//                   className="w-full px-4 py-3.5 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent shadow-sm transition-all"
//                   placeholder="+91 98765 43210"
//                   value={formData.phone}
//                   onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
//                 />
//               </div>

//               <div>
//                 <label className="block text-sm font-semibold text-slate-700 mb-2">
//                   Joining Date *
//                 </label>
//                 <input
//                   type="date"
//                   required
//                   className="w-full px-4 py-3.5 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent shadow-sm transition-all"
//                   value={formData.joiningDate}
//                   onChange={(e) => setFormData({ ...formData, joiningDate: e.target.value })}
//                 />
//               </div>

//               <div className="md:col-span-2">
//                 <label className="block text-sm font-semibold text-slate-700 mb-2">
//                   Address
//                 </label>
//                 <textarea
//                   rows="3"
//                   className="w-full px-4 py-3.5 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent shadow-sm transition-all resize-none"
//                   placeholder="Street, City, State, ZIP"
//                   value={formData.address}
//                   onChange={(e) => setFormData({ ...formData, address: e.target.value })}
//                 />
//               </div>
//             </div>
//           </div>

//           {/* Job Information */}
//           <div>
//             <h2 className="text-lg font-semibold text-slate-900 mb-4 flex items-center">
//               <div className="w-2 h-6 bg-gradient-to-b from-green-500 to-green-600 rounded-full mr-3"></div>
//               Job Information
//             </h2>
//             <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//               <div>
//                 <label className="block text-sm font-semibold text-slate-700 mb-2">
//                   Department *
//                 </label>
//                 <select
//                   required
//                   className="w-full px-4 py-3.5 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent shadow-sm transition-all"
//                   value={formData.department}
//                   onChange={(e) => setFormData({ ...formData, department: e.target.value })}
//                 >
//                   <option value="">Select Department</option>
//                   {departments.map(dept => (
//                     <option key={dept} value={dept}>{dept}</option>
//                   ))}
//                 </select>
//               </div>

//               <div>
//                 <label className="block text-sm font-semibold text-slate-700 mb-2">
//                   Role *
//                 </label>
//                 <select
//                   required
//                   className="w-full px-4 py-3.5 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent shadow-sm transition-all"
//                   value={formData.role}
//                   onChange={(e) => setFormData({ ...formData, role: e.target.value })}
//                 >
//                   <option value="">Select Role</option>
//                   {roles.map(role => (
//                     <option key={role} value={role}>{role}</option>
//                   ))}
//                 </select>
//               </div>

//               <div>
//                 <label className="block text-sm font-semibold text-slate-700 mb-2">
//                   Annual Salary (₹) *
//                 </label>
//                 <input
//                   type="number"
//                   required
//                   min="0"
//                   className="w-full px-4 py-3.5 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent shadow-sm transition-all"
//                   placeholder="600000"
//                   value={formData.salary}
//                   onChange={(e) => setFormData({ ...formData, salary: e.target.value })}
//                 />
//               </div>
//             </div>
//           </div>

//           {/* Buttons */}
//           <div className="flex justify-end space-x-4 pt-6 border-t border-slate-200">
//             <button
//               type="button"
//               onClick={() => navigate("/employees")}
//               className="px-6 py-3.5 border-2 border-slate-300 text-slate-700 rounded-xl hover:bg-slate-50 font-medium transition-all"
//               disabled={loading}
//             >
//               Cancel
//             </button>
//             <button
//               type="submit"
//               className="bg-gradient-to-r from-blue-500 to-blue-600 text-white px-8 py-3.5 rounded-xl hover:from-blue-600 hover:to-blue-700 font-medium shadow-lg shadow-blue-500/30 hover:shadow-xl hover:-translate-y-0.5 transition-all disabled:opacity-50"
//               disabled={loading}
//             >
//               {loading ? "Updating..." : "Update Employee"}
//             </button>
//           </div>
//         </form>
//       </div>
//     </div>
//   );
// }

import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";
import toast from "react-hot-toast";
import { ArrowLeftIcon } from "@heroicons/react/24/outline";

export default function EditEmployee() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    department: "",
    designation: "",
    salary: "",
    joiningDate: "",
    address: "",
    status: "active",
  });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const navigate = useNavigate();
  const { id } = useParams();

  useEffect(() => {
    fetchEmployee();
  }, [id]);

  const fetchEmployee = async () => {
    try {
      const response = await axios.get(`http://localhost:5000/api/employees/${id}`);
      const emp = response.data;
      setFormData({
        name: emp.name,
        email: emp.email,
        phone: emp.phone,
        department: emp.department,
        designation: emp.designation || emp.role,
        salary: emp.salary,
        joiningDate: emp.joiningDate.split("T")[0],
        address: emp.address || "",
        status: emp.status,
      });
    } catch (error) {
      console.error(error);
      toast.error("Failed to load employee");
      navigate("/employees");
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);

    const submitData = {
      ...formData,
      salary: Number(formData.salary),
    };

    const updatePromise = axios.put(
      `http://localhost:5000/api/employees/${id}`,
      submitData
    );

    toast.promise(updatePromise, {
      loading: "Updating employee...",
      success: () => {
        navigate(`/employee/${id}`);
        return "Employee updated successfully! ✅";
      },
      error: (err) =>
        err.response?.data?.message || "Failed to update employee",
    }).finally(() => setSaving(false));
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-slate-600">Loading employee data...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto">
      <button
        onClick={() => navigate(`/employee/${id}`)}
        className="inline-flex items-center text-slate-700 hover:text-slate-900 font-medium mb-6 hover:translate-x-1 transition-transform"
      >
        <ArrowLeftIcon className="h-5 w-5 mr-2" />
        Back to Profile
      </button>

      <div className="bg-white/80 backdrop-blur-sm p-8 lg:p-10 rounded-2xl border border-slate-200/60 shadow-xl">
        <h1 className="text-3xl font-bold bg-gradient-to-r from-slate-900 to-slate-700 bg-clip-text text-transparent mb-8">
          Edit Employee
        </h1>

        <form onSubmit={handleSubmit} className="space-y-8">
          {/* Personal Information */}
          <div>
            <h2 className="text-lg font-semibold text-slate-900 mb-4 flex items-center">
              <div className="w-2 h-6 bg-gradient-to-b from-blue-400 to-blue-500 rounded-full mr-3"></div>
              Personal Information
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">
                  Full Name *
                </label>
                <input
                  type="text"
                  name="name"
                  required
                  className="w-full px-4 py-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  value={formData.name}
                  onChange={handleChange}
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">
                  Email Address *
                </label>
                <input
                  type="email"
                  name="email"
                  required
                  className="w-full px-4 py-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  value={formData.email}
                  onChange={handleChange}
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">
                  Phone Number *
                </label>
                <input
                  type="tel"
                  name="phone"
                  required
                  className="w-full px-4 py-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  value={formData.phone}
                  onChange={handleChange}
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">
                  Status *
                </label>
                <select
                  name="status"
                  required
                  className="w-full px-4 py-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  value={formData.status}
                  onChange={handleChange}
                >
                  <option value="active">Active</option>
                  <option value="inactive">Inactive</option>
                </select>
              </div>

              <div className="md:col-span-2">
                <label className="block text-sm font-semibold text-slate-700 mb-2">
                  Address
                </label>
                <textarea
                  name="address"
                  rows="3"
                  className="w-full px-4 py-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                  value={formData.address}
                  onChange={handleChange}
                />
              </div>
            </div>
          </div>

          {/* Professional Information */}
          <div>
            <h2 className="text-lg font-semibold text-slate-900 mb-4 flex items-center">
              <div className="w-2 h-6 bg-gradient-to-b from-green-400 to-green-500 rounded-full mr-3"></div>
              Professional Information
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">
                  Department *
                </label>
                <select
                  name="department"
                  required
                  className="w-full px-4 py-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  value={formData.department}
                  onChange={handleChange}
                >
                  <option value="">Select Department</option>
                  <option value="Engineering">Engineering</option>
                  <option value="Marketing">Marketing</option>
                  <option value="Sales">Sales</option>
                  <option value="HR">HR</option>
                  <option value="Finance">Finance</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">
                  Designation *
                </label>
                <input
                  type="text"
                  name="designation"
                  required
                  className="w-full px-4 py-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="e.g. Senior Developer, Marketing Manager"
                  value={formData.designation}
                  onChange={handleChange}
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">
                  Annual Salary (₹) *
                </label>
                <input
                  type="number"
                  name="salary"
                  required
                  className="w-full px-4 py-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  value={formData.salary}
                  onChange={handleChange}
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">
                  Joining Date *
                </label>
                <input
                  type="date"
                  name="joiningDate"
                  required
                  className="w-full px-4 py-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  value={formData.joiningDate}
                  onChange={handleChange}
                />
              </div>
            </div>
          </div>

          {/* Buttons */}
          <div className="flex justify-end space-x-4 pt-6 border-t border-slate-200">
            <button
              type="button"
              onClick={() => navigate(`/employee/${id}`)}
              className="px-6 py-3 border-2 border-slate-300 text-slate-700 rounded-xl hover:bg-slate-50 font-medium transition-all"
              disabled={saving}
            >
              Cancel
            </button>
            <button
              type="submit"
              className="bg-gradient-to-r from-blue-500 to-blue-600 text-white px-8 py-3 rounded-xl hover:from-blue-600 hover:to-blue-700 font-medium shadow-lg shadow-blue-500/30 hover:shadow-xl hover:-translate-y-0.5 transition-all disabled:opacity-50"
              disabled={saving}
            >
              {saving ? "Saving..." : "Save Changes"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

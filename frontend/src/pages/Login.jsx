// import { useState } from "react";
// import { useNavigate } from "react-router-dom";
// import { useAuth } from "../context/AuthContext";
// import toast from "react-hot-toast";
// import { 
//   EnvelopeIcon, 
//   LockClosedIcon, 
//   UserCircleIcon 
// } from "@heroicons/react/24/outline";

// export default function Login() {
//   const [formData, setFormData] = useState({
//     email: "",
//     password: "",
//   });
//   const [loading, setLoading] = useState(false);
//   const navigate = useNavigate();
//   const { login } = useAuth();

//   const handleChange = (e) => {
//     setFormData({ ...formData, [e.target.name]: e.target.value });
//   };

//   // const handleSubmit = async (e) => {
//   //   e.preventDefault();
//   //   setLoading(true);

//   //   try {
//   //     const response = await login(formData.email, formData.password);
      
//   //     toast.success(`Welcome back, ${response.user.name}! 👋`);
      
//   //     if (response.user.role === "admin") {
//   //       navigate("/dashboard");
//   //     } else {
//   //       navigate("/employee-dashboard");
//   //     }
//   //   } catch (error) {
//   //     console.error(error);
//   //     toast.error(error.response?.data?.message || "Invalid credentials");
//   //   } finally {
//   //     setLoading(false);
//   //   }
//   // };
  

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 flex items-center justify-center p-4">
//       <div className="max-w-md w-full">
//         {/* Logo */}
//         <div className="text-center mb-8">
//           <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl shadow-xl mb-4">
//             <UserCircleIcon className="h-10 w-10 text-white" />
//           </div>
//           <h1 className="text-3xl font-bold text-slate-900 mb-2">Employee Management</h1>
//           <p className="text-slate-600">Sign in to your account</p>
//         </div>

//         {/* Login Form */}
//         <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl border border-slate-200/60 p-8">
//           <form onSubmit={handleSubmit} className="space-y-6">
//             {/* Email */}
//             <div>
//               <label className="block text-sm font-semibold text-slate-700 mb-2">
//                 Email Address
//               </label>
//               <div className="relative">
//                 <EnvelopeIcon className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
//                 <input
//                   type="email"
//                   name="email"
//                   value={formData.email}
//                   onChange={handleChange}
//                   required
//                   className="w-full pl-12 pr-4 py-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-slate-50"
//                   placeholder="you@company.com"
//                 />
//               </div>
//             </div>

//             {/* Password */}
//             <div>
//               <label className="block text-sm font-semibold text-slate-700 mb-2">
//                 Password
//               </label>
//               <div className="relative">
//                 <LockClosedIcon className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
//                 <input
//                   type="password"
//                   name="password"
//                   value={formData.password}
//                   onChange={handleChange}
//                   required
//                   className="w-full pl-12 pr-4 py-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-slate-50"
//                   placeholder="••••••••"
//                 />
//               </div>
//             </div>

//             {/* Submit Button */}
//             <button
//               type="submit"
//               disabled={loading}
//               className="w-full bg-gradient-to-r from-blue-500 to-blue-600 text-white py-3 rounded-xl font-semibold shadow-lg shadow-blue-500/30 hover:from-blue-600 hover:to-blue-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
//             >
//               {loading ? "Signing in..." : "Sign In"}
//             </button>
//           </form>

//           {/* Demo Credentials */}
//           <div className="mt-6 p-4 bg-slate-50 rounded-xl border border-slate-200">
//             <p className="text-sm font-semibold text-slate-700 mb-2">Demo Credentials:</p>
//             <div className="text-sm text-slate-600 space-y-1">
//               <p><strong>Admin:</strong> admin@company.com / admin123</p>
//               <p><strong>Employee:</strong> john@company.com / john123</p>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }

// import { useState } from "react";
// import { useNavigate } from "react-router-dom";
// import { useAuth } from "../context/AuthContext";
// import axios from "axios";
// import toast from "react-hot-toast";
// import { 
//   EnvelopeIcon, 
//   LockClosedIcon, 
//   UserCircleIcon 
// } from "@heroicons/react/24/outline";

// export default function Login() {
//   const [formData, setFormData] = useState({
//     email: "",
//     password: "",
//   });
//   const [loading, setLoading] = useState(false);
//   const navigate = useNavigate();
//   const { login } = useAuth();

//   const handleChange = (e) => {
//     setFormData({ ...formData, [e.target.name]: e.target.value });
//   };

//   const handleSubmit = async (e) => {
//   e.preventDefault();
//   setLoading(true);

//   try {
//     const response = await axios.post("http://localhost:5000/auth/login", {
//       email: formData.email,
//       password: formData.password,
//     });

//     // ... rest of code
//   } catch (error) {
//     console.error("Full Error:", error);
//     console.error("Error Response:", error.response?.data); // ✅ This shows the actual error
//     toast.error(error.response?.data?.error || "Invalid credentials");
//   } finally {
//     setLoading(false);
//   }
// };

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 flex items-center justify-center p-4">
//       <div className="max-w-md w-full">
//         {/* Logo */}
//         <div className="text-center mb-8">
//           <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl shadow-xl mb-4">
//             <UserCircleIcon className="h-10 w-10 text-white" />
//           </div>
//           <h1 className="text-3xl font-bold text-slate-900 mb-2">Employee Management</h1>
//           <p className="text-slate-600">Sign in to your account</p>
//         </div>

//         {/* Login Form */}
//         <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl border border-slate-200/60 p-8">
//           <form onSubmit={handleSubmit} className="space-y-6">
//             {/* Email */}
//             <div>
//               <label className="block text-sm font-semibold text-slate-700 mb-2">
//                 Email Address
//               </label>
//               <div className="relative">
//                 <EnvelopeIcon className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
//                 <input
//                   type="email"
//                   name="email"
//                   value={formData.email}
//                   onChange={handleChange}
//                   required
//                   className="w-full pl-12 pr-4 py-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-slate-50"
//                   placeholder="you@company.com"
//                 />
//               </div>
//             </div>

//             {/* Password */}
//             <div>
//               <label className="block text-sm font-semibold text-slate-700 mb-2">
//                 Password
//               </label>
//               <div className="relative">
//                 <LockClosedIcon className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
//                 <input
//                   type="password"
//                   name="password"
//                   value={formData.password}
//                   onChange={handleChange}
//                   required
//                   className="w-full pl-12 pr-4 py-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-slate-50"
//                   placeholder="••••••••"
//                 />
//               </div>
//             </div>

//             {/* Submit Button */}
//             <button
//               type="submit"
//               disabled={loading}
//               className="w-full bg-gradient-to-r from-blue-500 to-blue-600 text-white py-3 rounded-xl font-semibold shadow-lg shadow-blue-500/30 hover:from-blue-600 hover:to-blue-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
//             >
//               {loading ? "Signing in..." : "Sign In"}
//             </button>
//           </form>

//           {/* Demo Credentials */}
//           <div className="mt-6 p-4 bg-slate-50 rounded-xl border border-slate-200">
//             <p className="text-sm font-semibold text-slate-700 mb-2">Demo Credentials:</p>
//             <div className="text-sm text-slate-600 space-y-1">
//               <p><strong>Admin:</strong> admin@company.com / admin123</p>
//               <p><strong>Employee:</strong> john@company.com / employee123</p>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }


// import { useState } from "react";
// import { useNavigate } from "react-router-dom";
// import { useAuth } from "../context/AuthContext";
// import axios from "axios";
// import toast from "react-hot-toast";
// import { 
//   EnvelopeIcon, 
//   LockClosedIcon, 
//   UserCircleIcon 
// } from "@heroicons/react/24/outline";

// export default function Login() {
//   const [formData, setFormData] = useState({
//     email: "",
//     password: "",
//   });
//   const [loading, setLoading] = useState(false);
//   const navigate = useNavigate();
//   const { login } = useAuth();

//   const handleChange = (e) => {
//     setFormData({ ...formData, [e.target.name]: e.target.value });
//   };

//   // ✅ MAKE SURE THIS IS NOT COMMENTED
//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     console.log("🚀 Login button clicked!"); // ✅ Debug log
//     console.log("📧 Email:", formData.email);
//     console.log("🔑 Password:", formData.password);
//     setLoading(true);

//     try {
//       console.log("📡 Sending request to backend..."); // ✅ Debug log
      
//       const response = await axios.post("http://localhost:5000/auth/login", {
//         email: formData.email,
//         password: formData.password,
//       });

//       console.log("✅ Response received:", response.data); // ✅ Debug log

//       // Check if password change is required
//       if (response.data.requirePasswordChange) {
//         localStorage.setItem("token", response.data.token);
//         localStorage.setItem("user", JSON.stringify(response.data.user));
//         toast.success("Please change your default password for security 🔒");
//         navigate("/change-password");
//         return;
//       }

//       // Normal login flow
//       localStorage.setItem("token", response.data.token);
//       localStorage.setItem("user", JSON.stringify(response.data.user));
//       login(response.data.user);

//       toast.success(`Welcome back, ${response.data.user.name}! 👋`);

//       if (response.data.user.role === "admin") {
//         navigate("/dashboard");
//       } else {
//         navigate("/employee-dashboard");
//       }
//     } catch (error) {
//       console.error("❌ Login Error:", error); // ✅ Debug log
//       console.error("❌ Error Response:", error.response?.data);
//       toast.error(error.response?.data?.error || "Invalid credentials");
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 flex items-center justify-center p-4">
//       <div className="max-w-md w-full">
//         {/* Logo */}
//         <div className="text-center mb-8">
//           <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl shadow-xl mb-4">
//             <UserCircleIcon className="h-10 w-10 text-white" />
//           </div>
//           <h1 className="text-3xl font-bold text-slate-900 mb-2">Employee Management</h1>
//           <p className="text-slate-600">Sign in to your account</p>
//         </div>

//         {/* Login Form */}
//         <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl border border-slate-200/60 p-8">
//           <form onSubmit={handleSubmit} className="space-y-6">
//             {/* Email */}
//             <div>
//               <label className="block text-sm font-semibold text-slate-700 mb-2">
//                 Email Address
//               </label>
//               <div className="relative">
//                 <EnvelopeIcon className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
//                 <input
//                   type="email"
//                   name="email"
//                   value={formData.email}
//                   onChange={handleChange}
//                   required
//                   className="w-full pl-12 pr-4 py-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-slate-50"
//                   placeholder="you@company.com"
//                 />
//               </div>
//             </div>

//             {/* Password */}
//             <div>
//               <label className="block text-sm font-semibold text-slate-700 mb-2">
//                 Password
//               </label>
//               <div className="relative">
//                 <LockClosedIcon className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
//                 <input
//                   type="password"
//                   name="password"
//                   value={formData.password}
//                   onChange={handleChange}
//                   required
//                   className="w-full pl-12 pr-4 py-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-slate-50"
//                   placeholder="••••••••"
//                 />
//               </div>
//             </div>

//             {/* Submit Button */}
//             <button
//               type="submit"
//               disabled={loading}
//               className="w-full bg-gradient-to-r from-blue-500 to-blue-600 text-white py-3 rounded-xl font-semibold shadow-lg shadow-blue-500/30 hover:from-blue-600 hover:to-blue-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
//             >
//               {loading ? "Signing in..." : "Sign In"}
//             </button>
//           </form>

//           {/* Demo Credentials */}
//           <div className="mt-6 p-4 bg-slate-50 rounded-xl border border-slate-200">
//             <p className="text-sm font-semibold text-slate-700 mb-2">Demo Credentials:</p>
//             <div className="text-sm text-slate-600 space-y-1">
//               <p><strong>Admin:</strong> admin@company.com / admin123</p>
//               <p><strong>Employee:</strong> rajesh.kumar@company.com / employee123</p>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }


// import { useState } from "react";
// import { useNavigate } from "react-router-dom";
// import { useAuth } from "../context/AuthContext";
// import axios from "axios";
// import toast from "react-hot-toast";
// import { 
//   EnvelopeIcon, 
//   LockClosedIcon, 
//   UserCircleIcon 
// } from "@heroicons/react/24/outline";

// export default function Login() {
//   const [formData, setFormData] = useState({
//     email: "",
//     password: "",
//   });
//   const [loading, setLoading] = useState(false);
//   const navigate = useNavigate();
//   const { login } = useAuth();

//   const handleChange = (e) => {
//     setFormData({ ...formData, [e.target.name]: e.target.value });
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     console.log("🚀 Login button clicked!");
//     console.log("📧 Email:", formData.email);
//     console.log("🔑 Password:", formData.password);
//     setLoading(true);

//     try {
//       console.log("📡 Sending request to backend...");
      
//       const response = await axios.post("http://localhost:5000/auth/login", {
//         email: formData.email,
//         password: formData.password,
//       });

//       console.log("✅ Response received:", response.data);

//       // Check if password change is required
//       if (response.data.requirePasswordChange) {
//         localStorage.setItem("token", response.data.token);
//         localStorage.setItem("user", JSON.stringify(response.data.user));
//         toast.success("Please change your default password for security 🔒");
//         navigate("/change-password");
//         return;
//       }

//       // Normal login flow
//       localStorage.setItem("token", response.data.token);
//       localStorage.setItem("user", JSON.stringify(response.data.user));
//       login(response.data.user);

//       toast.success(`Welcome back, ${response.data.user.name}! 👋`);

//       if (response.data.user.role === "admin") {
//         navigate("/dashboard");
//       } else {
//         navigate("/employee-dashboard");
//       }
//     } catch (error) {
//       console.error("❌ Full Login Error:", error);
//       console.error("❌ Error Response:", error.response);
//       console.error("❌ Error Data:", error.response?.data);
//       console.error("❌ Error Message:", error.response?.data?.error);
//       console.error("❌ Error Status:", error.response?.status);
//       toast.error(error.response?.data?.error || "Invalid credentials");
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 flex items-center justify-center p-4">
//       <div className="max-w-md w-full">
//         {/* Logo */}
//         <div className="text-center mb-8">
//           <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl shadow-xl mb-4">
//             <UserCircleIcon className="h-10 w-10 text-white" />
//           </div>
//           <h1 className="text-3xl font-bold text-slate-900 mb-2">Employee Management</h1>
//           <p className="text-slate-600">Sign in to your account</p>
//         </div>

//         {/* Login Form */}
//         <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl border border-slate-200/60 p-8">
//           <form onSubmit={handleSubmit} className="space-y-6">
//             {/* Email */}
//             <div>
//               <label className="block text-sm font-semibold text-slate-700 mb-2">
//                 Email Address
//               </label>
//               <div className="relative">
//                 <EnvelopeIcon className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
//                 <input
//                   type="email"
//                   name="email"
//                   value={formData.email}
//                   onChange={handleChange}
//                   required
//                   className="w-full pl-12 pr-4 py-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-slate-50"
//                   placeholder="you@company.com"
//                 />
//               </div>
//             </div>

//             {/* Password */}
//             <div>
//               <label className="block text-sm font-semibold text-slate-700 mb-2">
//                 Password
//               </label>
//               <div className="relative">
//                 <LockClosedIcon className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
//                 <input
//                   type="password"
//                   name="password"
//                   value={formData.password}
//                   onChange={handleChange}
//                   required
//                   className="w-full pl-12 pr-4 py-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-slate-50"
//                   placeholder="••••••••"
//                 />
//               </div>
//             </div>

//             {/* Submit Button */}
//             <button
//               type="submit"
//               disabled={loading}
//               className="w-full bg-gradient-to-r from-blue-500 to-blue-600 text-white py-3 rounded-xl font-semibold shadow-lg shadow-blue-500/30 hover:from-blue-600 hover:to-blue-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
//             >
//               {loading ? "Signing in..." : "Sign In"}
//             </button>
//           </form>

//           {/* Demo Credentials */}
//           <div className="mt-6 p-4 bg-slate-50 rounded-xl border border-slate-200">
//             <p className="text-sm font-semibold text-slate-700 mb-2">Demo Credentials:</p>
//             <div className="text-sm text-slate-600 space-y-1">
//               <p><strong>Admin:</strong> admin@company.com / admin123</p>
//               <p><strong>Employee:</strong> rajesh.kumar@company.com / employee123</p>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }

import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import axios from "axios";
import toast from "react-hot-toast";
import { 
  EnvelopeIcon, 
  LockClosedIcon, 
  UserCircleIcon 
} from "@heroicons/react/24/outline";

export default function Login() {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { login } = useAuth();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    console.log("🚀 Login button clicked!");
    console.log("📧 Email:", formData.email);
    console.log("🔑 Password:", formData.password);
    setLoading(true);

    try {
      console.log("📡 Sending request to backend...");
      
      const response = await axios.post("http://localhost:5000/auth/login", {
        email: formData.email,
        password: formData.password,
      });

      console.log("✅ Response received:", response.data);

      // Check if password change is required
      if (response.data.requirePasswordChange) {
        localStorage.setItem("token", response.data.token);
        localStorage.setItem("user", JSON.stringify(response.data.user));
        toast.success("Please change your default password for security 🔒");
        navigate("/change-password");
        return;
      }

      // Normal login flow
      localStorage.setItem("token", response.data.token);
      localStorage.setItem("user", JSON.stringify(response.data.user));
      
      // ✅ REMOVED: Don't call login() here - it causes duplicate request
      // login(response.data.user);

      toast.success(`Welcome back, ${response.data.user.name}! 👋`);

      if (response.data.user.role === "admin") {
        navigate("/dashboard");
      } else {
        navigate("/employee-dashboard");
      }
      
      // ✅ ADDED: Reload to trigger AuthContext initialization
      window.location.reload();
    } catch (error) {
      console.error("❌ Full Login Error:", error);
      console.error("❌ Error Response:", error.response);
      console.error("❌ Error Data:", error.response?.data);
      console.error("❌ Error Message:", error.response?.data?.error);
      console.error("❌ Error Status:", error.response?.status);
      toast.error(error.response?.data?.error || "Invalid credentials");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 flex items-center justify-center p-4">
      <div className="max-w-md w-full">
        {/* Logo */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl shadow-xl mb-4">
            <UserCircleIcon className="h-10 w-10 text-white" />
          </div>
          <h1 className="text-3xl font-bold text-slate-900 mb-2">Employee Management</h1>
          <p className="text-slate-600">Sign in to your account</p>
        </div>

        {/* Login Form */}
        <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl border border-slate-200/60 p-8">
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Email */}
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">
                Email Address
              </label>
              <div className="relative">
                <EnvelopeIcon className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full pl-12 pr-4 py-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-slate-50"
                  placeholder="you@company.com"
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">
                Password
              </label>
              <div className="relative">
                <LockClosedIcon className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
                <input
                  type="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  required
                  className="w-full pl-12 pr-4 py-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-slate-50"
                  placeholder="••••••••"
                />
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-gradient-to-r from-blue-500 to-blue-600 text-white py-3 rounded-xl font-semibold shadow-lg shadow-blue-500/30 hover:from-blue-600 hover:to-blue-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? "Signing in..." : "Sign In"}
            </button>
          </form>

          {/* Demo Credentials */}
          <div className="mt-6 p-4 bg-slate-50 rounded-xl border border-slate-200">
            <p className="text-sm font-semibold text-slate-700 mb-2">Demo Credentials:</p>
            <div className="text-sm text-slate-600 space-y-1">
              <p><strong>Admin:</strong> admin@company.com / admin123</p>
              <p><strong>Employee:</strong> rajesh.kumar@company.com / employee123</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

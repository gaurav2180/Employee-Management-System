// import { useState, useEffect } from "react";
// import { useNavigate } from "react-router-dom";
// import axios from "axios";
// import toast from "react-hot-toast";
// import { 
//   UserCircleIcon, 
//   EnvelopeIcon, 
//   PhoneIcon, 
//   BriefcaseIcon,
//   CalendarIcon,
//   CurrencyRupeeIcon
// } from "@heroicons/react/24/outline";
// import { useAuth } from "../context/AuthContext";

// export default function EmployeeDashboard() {
//   const [profile, setProfile] = useState(null);
//   const [loading, setLoading] = useState(true);
//   const { user } = useAuth();
//   const navigate = useNavigate();

//   useEffect(() => {
//     fetchProfile();
//   }, []);

//   const fetchProfile = async () => {
//     try {
//       const token = localStorage.getItem('token');
      
//       if (!token) {
//         toast.error("No authentication token found");
//         navigate("/login");
//         return;
//       }

//       const response = await axios.get('http://localhost:5000/api/auth/profile', {
//         headers: { 
//           'Authorization': `Bearer ${token}`,
//           'Content-Type': 'application/json'
//         }
//       });
//       setProfile(response.data);
//     } catch (error) {
//       console.error(error);
//       toast.error(error.response?.data?.message || "Failed to load your profile");
      
//       // If unauthorized, redirect to login
//       if (error.response?.status === 401) {
//         localStorage.removeItem('token');
//         navigate("/login");
//       }
//     } finally {
//       setLoading(false);
//     }
//   };

//   const calculateTenure = (joiningDate) => {
//     const start = new Date(joiningDate);
//     const now = new Date();
//     const months = (now.getFullYear() - start.getFullYear()) * 12 + (now.getMonth() - start.getMonth());
//     const years = Math.floor(months / 12);
//     const remainingMonths = months % 12;
    
//     if (years > 0) {
//       return `${years} year${years > 1 ? 's' : ''} ${remainingMonths} month${remainingMonths !== 1 ? 's' : ''}`;
//     }
//     return `${remainingMonths} month${remainingMonths !== 1 ? 's' : ''}`;
//   };

//   if (loading) {
//     return (
//       <div className="flex items-center justify-center min-h-[400px]">
//         <div className="text-center">
//           <div className="w-16 h-16 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
//           <p className="text-slate-600">Loading your dashboard...</p>
//         </div>
//       </div>
//     );
//   }

//   if (!profile) {
//     return (
//       <div className="flex items-center justify-center min-h-[400px]">
//         <div className="text-center">
//           <p className="text-slate-600">Profile not found</p>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div className="space-y-6">
//       {/* Welcome Header */}
//       <div className="bg-gradient-to-r from-blue-500 to-blue-600 rounded-2xl p-8 text-white shadow-xl">
//         <div className="flex items-center space-x-4">
//           <div className="w-20 h-20 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center text-4xl font-bold border-4 border-white/30">
//             {profile.name.charAt(0).toUpperCase()}
//           </div>
//           <div>
//             <h1 className="text-3xl font-bold mb-1">Welcome back, {profile.name}! 👋</h1>
//             <p className="text-blue-100">Here's your dashboard overview</p>
//           </div>
//         </div>
//       </div>

//       {/* Quick Stats */}
//       <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
//         <div className="bg-white/80 backdrop-blur-sm p-6 rounded-2xl border border-slate-200/60 shadow-lg">
//           <div className="flex items-center justify-between">
//             <div>
//               <p className="text-sm text-slate-600 font-medium mb-1">Department</p>
//               <p className="text-2xl font-bold text-slate-900">{profile.department}</p>
//             </div>
//             <div className="w-12 h-12 bg-gradient-to-br from-blue-100 to-blue-200 rounded-xl flex items-center justify-center">
//               <BriefcaseIcon className="h-6 w-6 text-blue-600" />
//             </div>
//           </div>
//         </div>

//         <div className="bg-white/80 backdrop-blur-sm p-6 rounded-2xl border border-slate-200/60 shadow-lg">
//           <div className="flex items-center justify-between">
//             <div>
//               <p className="text-sm text-slate-600 font-medium mb-1">Tenure</p>
//               <p className="text-2xl font-bold text-slate-900">
//                 {calculateTenure(profile.joiningDate)}
//               </p>
//             </div>
//             <div className="w-12 h-12 bg-gradient-to-br from-green-100 to-green-200 rounded-xl flex items-center justify-center">
//               <CalendarIcon className="h-6 w-6 text-green-600" />
//             </div>
//           </div>
//         </div>

//         <div className="bg-white/80 backdrop-blur-sm p-6 rounded-2xl border border-slate-200/60 shadow-lg">
//           <div className="flex items-center justify-between">
//             <div>
//               <p className="text-sm text-slate-600 font-medium mb-1">Annual Salary</p>
//               <p className="text-2xl font-bold text-slate-900">₹{profile.salary.toLocaleString()}</p>
//             </div>
//             <div className="w-12 h-12 bg-gradient-to-br from-purple-100 to-purple-200 rounded-xl flex items-center justify-center">
//               <CurrencyRupeeIcon className="h-6 w-6 text-purple-600" />
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* Profile Details Card */}
//       <div className="bg-white/80 backdrop-blur-sm rounded-2xl border border-slate-200/60 shadow-lg overflow-hidden">
//         <div className="bg-gradient-to-r from-slate-50 to-slate-100 px-6 py-4 border-b border-slate-200">
//           <h2 className="text-xl font-bold text-slate-900">Your Profile Details</h2>
//         </div>
        
//         <div className="p-6">
//           <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//             <div className="flex items-start space-x-4">
//               <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
//                 <UserCircleIcon className="h-6 w-6 text-blue-600" />
//               </div>
//               <div>
//                 <p className="text-sm text-slate-600 font-medium">Full Name</p>
//                 <p className="text-lg font-semibold text-slate-900">{profile.name}</p>
//               </div>
//             </div>

//             <div className="flex items-start space-x-4">
//               <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0">
//                 <EnvelopeIcon className="h-6 w-6 text-green-600" />
//               </div>
//               <div>
//                 <p className="text-sm text-slate-600 font-medium">Email Address</p>
//                 <p className="text-lg font-semibold text-slate-900">{profile.email}</p>
//               </div>
//             </div>

//             <div className="flex items-start space-x-4">
//               <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center flex-shrink-0">
//                 <PhoneIcon className="h-6 w-6 text-purple-600" />
//               </div>
//               <div>
//                 <p className="text-sm text-slate-600 font-medium">Phone Number</p>
//                 <p className="text-lg font-semibold text-slate-900">{profile.phone}</p>
//               </div>
//             </div>

//             <div className="flex items-start space-x-4">
//               <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center flex-shrink-0">
//                 <BriefcaseIcon className="h-6 w-6 text-orange-600" />
//               </div>
//               <div>
//                 <p className="text-sm text-slate-600 font-medium">Role</p>
//                 <p className="text-lg font-semibold text-slate-900">{profile.role}</p>
//               </div>
//             </div>

//             <div className="flex items-start space-x-4">
//               <div className="w-10 h-10 bg-pink-100 rounded-lg flex items-center justify-center flex-shrink-0">
//                 <CalendarIcon className="h-6 w-6 text-pink-600" />
//               </div>
//               <div>
//                 <p className="text-sm text-slate-600 font-medium">Joining Date</p>
//                 <p className="text-lg font-semibold text-slate-900">
//                   {new Date(profile.joiningDate).toLocaleDateString('en-IN', {
//                     day: 'numeric',
//                     month: 'long',
//                     year: 'numeric'
//                   })}
//                 </p>
//               </div>
//             </div>

//             {profile.address && (
//               <div className="flex items-start space-x-4">
//                 <div className="w-10 h-10 bg-cyan-100 rounded-lg flex items-center justify-center flex-shrink-0">
//                   <svg className="h-6 w-6 text-cyan-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                     <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
//                     <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
//                   </svg>
//                 </div>
//                 <div>
//                   <p className="text-sm text-slate-600 font-medium">Address</p>
//                   <p className="text-lg font-semibold text-slate-900">{profile.address}</p>
//                 </div>
//               </div>
//             )}
//           </div>
//         </div>
//       </div>

//       {/* Quick Action */}
//       <div className="bg-gradient-to-r from-blue-50 to-blue-100 rounded-2xl p-6 border border-blue-200">
//         <div className="flex items-center justify-between">
//           <div>
//             <h3 className="text-lg font-bold text-slate-900 mb-1">Need to update your contact info?</h3>
//             <p className="text-slate-600">You can edit your phone number and address in My Profile</p>
//           </div>
//           <a
//             href="/my-profile"
//             className="bg-gradient-to-r from-blue-500 to-blue-600 text-white px-6 py-3 rounded-xl hover:from-blue-600 hover:to-blue-700 transition-all font-medium shadow-lg shadow-blue-500/30 whitespace-nowrap"
//           >
//             Edit Profile
//           </a>
//         </div>
//       </div>
//     </div>
//   );
// }

// import { useState, useEffect } from "react";
// import axios from "axios";
// import toast from "react-hot-toast";
// import {
//   BriefcaseIcon,
//   ClockIcon,
//   CurrencyRupeeIcon,
//   MapPinIcon,
//   EnvelopeIcon,
//   PhoneIcon,
//   CalendarIcon,
// } from "@heroicons/react/24/outline";

// export default function EmployeeDashboard() {
//   const [profile, setProfile] = useState(null);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     fetchProfile();
//   }, []);

//   const fetchProfile = async () => {
//     try {
//       const response = await axios.get('http://localhost:5000/api/auth/profile');
//       setProfile(response.data);
//     } catch (error) {
//       console.error(error);
//       toast.error("Failed to load your profile");
//     } finally {
//       setLoading(false);
//     }
//   };

//   const calculateTenure = (joiningDate) => {
//   const start = new Date(joiningDate);
//   const now = new Date();
  
//   let years = now.getFullYear() - start.getFullYear();
//   let months = now.getMonth() - start.getMonth();
  
//   // Adjust if months is negative
//   if (months < 0) {
//     years--;
//     months += 12;
//   }
  
//   // Build the display string
//   if (years === 0 && months === 0) {
//     return "Less than a month";
//   } else if (years === 0) {
//     return months === 1 ? "1 month" : `${months} months`;
//   } else if (months === 0) {
//     return years === 1 ? "1 year" : `${years} years`;
//   } else {
//     const yearText = years === 1 ? "1 year" : `${years} years`;
//     const monthText = months === 1 ? "1 month" : `${months} months`;
//     return `${yearText} ${monthText}`;
//   }
// };


//   if (loading) {
//     return (
//       <div className="flex items-center justify-center min-h-[400px]">
//         <div className="text-center">
//           <div className="w-16 h-16 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
//           <p className="text-slate-600">Loading your dashboard...</p>
//         </div>
//       </div>
//     );
//   }

//   if (!profile) {
//     return (
//       <div className="text-center py-12">
//         <p className="text-slate-600">Profile not found</p>
//       </div>
//     );
//   }

//   return (
//     <div className="space-y-6">
//       {/* Welcome Banner */}
//       <div className="bg-gradient-to-r from-blue-500 to-blue-600 rounded-2xl p-8 text-white shadow-xl">
//         <div className="flex items-center space-x-4">
//           <div className="w-20 h-20 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center border-2 border-white/30">
//             <span className="text-3xl font-bold">
//               {profile.name.charAt(0).toUpperCase()}
//             </span>
//           </div>
//           <div>
//             <h1 className="text-3xl font-bold">Welcome back, {profile.name}! 👋</h1>
//             <p className="text-blue-100 mt-1">Here's your dashboard overview</p>
//           </div>
//         </div>
//       </div>

//       {/* Quick Stats */}
//       <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
//         <div className="bg-white/80 backdrop-blur-sm p-6 rounded-2xl border border-slate-200/60 shadow-lg">
//           <div className="flex items-center space-x-3 mb-2">
//             <BriefcaseIcon className="h-8 w-8 text-blue-500" />
//             <p className="text-sm font-semibold text-slate-600">Department</p>
//           </div>
//           <p className="text-2xl font-bold text-slate-900">{profile.department}</p>
//         </div>

//         <div className="bg-white/80 backdrop-blur-sm p-6 rounded-2xl border border-slate-200/60 shadow-lg">
//           <div className="flex items-center space-x-3 mb-2">
//             <ClockIcon className="h-8 w-8 text-green-500" />
//             <p className="text-sm font-semibold text-slate-600">Tenure</p>
//           </div>
//           <p className="text-2xl font-bold text-slate-900">
//             {calculateTenure(profile.joiningDate)}
//           </p>
//         </div>

//         <div className="bg-white/80 backdrop-blur-sm p-6 rounded-2xl border border-slate-200/60 shadow-lg">
//           <div className="flex items-center space-x-3 mb-2">
//             <CurrencyRupeeIcon className="h-8 w-8 text-purple-500" />
//             <p className="text-sm font-semibold text-slate-600">Annual Salary</p>
//           </div>
//           <p className="text-2xl font-bold text-slate-900">
//             ₹{profile.salary?.toLocaleString() || '0'}
//           </p>
//         </div>
//       </div>

//       {/* Your Profile Details */}
//       <div className="bg-white/80 backdrop-blur-sm rounded-2xl border border-slate-200/60 shadow-xl p-8">
//         <h2 className="text-2xl font-bold text-slate-900 mb-6">Your Profile Details</h2>

//         <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//           <div className="flex items-start space-x-3 p-4 bg-slate-50 rounded-xl">
//             <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
//               <EnvelopeIcon className="h-5 w-5 text-blue-600" />
//             </div>
//             <div className="flex-1">
//               <p className="text-sm text-slate-600">Full Name</p>
//               <p className="font-semibold text-slate-900">{profile.name}</p>
//             </div>
//           </div>

//           <div className="flex items-start space-x-3 p-4 bg-slate-50 rounded-xl">
//             <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
//               <EnvelopeIcon className="h-5 w-5 text-green-600" />
//             </div>
//             <div className="flex-1">
//               <p className="text-sm text-slate-600">Email Address</p>
//               <p className="font-semibold text-slate-900">{profile.email}</p>
//             </div>
//           </div>

//           <div className="flex items-start space-x-3 p-4 bg-slate-50 rounded-xl">
//             <div className="w-10 h-10 bg-orange-100 rounded-full flex items-center justify-center flex-shrink-0">
//               <PhoneIcon className="h-5 w-5 text-orange-600" />
//             </div>
//             <div className="flex-1">
//               <p className="text-sm text-slate-600">Phone Number</p>
//               <p className="font-semibold text-slate-900">{profile.phone}</p>
//             </div>
//           </div>

//           <div className="flex items-start space-x-3 p-4 bg-slate-50 rounded-xl">
//             <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center flex-shrink-0">
//               <BriefcaseIcon className="h-5 w-5 text-purple-600" />
//             </div>
//             <div className="flex-1">
//               <p className="text-sm text-slate-600">Designation</p>
//               <p className="font-semibold text-slate-900">{profile.designation || profile.role}</p>
//             </div>
//           </div>

//           <div className="flex items-start space-x-3 p-4 bg-slate-50 rounded-xl">
//             <div className="w-10 h-10 bg-red-100 rounded-full flex items-center justify-center flex-shrink-0">
//               <CalendarIcon className="h-5 w-5 text-red-600" />
//             </div>
//             <div className="flex-1">
//               <p className="text-sm text-slate-600">Joining Date</p>
//               <p className="font-semibold text-slate-900">
//                 {new Date(profile.joiningDate).toLocaleDateString("en-IN", {
//                   day: "numeric",
//                   month: "long",
//                   year: "numeric",
//                 })}
//               </p>
//             </div>
//           </div>

//           <div className="flex items-start space-x-3 p-4 bg-slate-50 rounded-xl">
//             <div className="w-10 h-10 bg-teal-100 rounded-full flex items-center justify-center flex-shrink-0">
//               <MapPinIcon className="h-5 w-5 text-teal-600" />
//             </div>
//             <div className="flex-1">
//               <p className="text-sm text-slate-600">Address</p>
//               <p className="font-semibold text-slate-900">
//                 {profile.address || "Not provided"}
//               </p>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }


import { useState, useEffect } from "react";
import axios from "axios";
import toast from "react-hot-toast";
import {
  BriefcaseIcon,
  ClockIcon,
  CurrencyRupeeIcon,
  MapPinIcon,
  EnvelopeIcon,
  PhoneIcon,
  CalendarIcon,
} from "@heroicons/react/24/outline";

export default function EmployeeDashboard() {
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      // ✅ FIXED: Removed /api prefix
      const response = await axios.get('http://localhost:5000/auth/profile');
      setProfile(response.data);
    } catch (error) {
      console.error(error);
      toast.error("Failed to load your profile");
    } finally {
      setLoading(false);
    }
  };

  const calculateTenure = (joiningDate) => {
    const start = new Date(joiningDate);
    const now = new Date();
    
    let years = now.getFullYear() - start.getFullYear();
    let months = now.getMonth() - start.getMonth();
    
    if (months < 0) {
      years--;
      months += 12;
    }
    
    if (years === 0 && months === 0) {
      return "Less than a month";
    } else if (years === 0) {
      return months === 1 ? "1 month" : `${months} months`;
    } else if (months === 0) {
      return years === 1 ? "1 year" : `${years} years`;
    } else {
      const yearText = years === 1 ? "1 year" : `${years} years`;
      const monthText = months === 1 ? "1 month" : `${months} months`;
      return `${yearText} ${monthText}`;
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-slate-600">Loading your dashboard...</p>
        </div>
      </div>
    );
  }

  if (!profile) {
    return (
      <div className="text-center py-12">
        <p className="text-slate-600">Profile not found</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Welcome Banner */}
      <div className="bg-gradient-to-r from-blue-500 to-blue-600 rounded-2xl p-8 text-white shadow-xl">
        <div className="flex items-center space-x-4">
          <div className="w-20 h-20 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center border-2 border-white/30">
            <span className="text-3xl font-bold">
              {profile.name.charAt(0).toUpperCase()}
            </span>
          </div>
          <div>
            <h1 className="text-3xl font-bold">Welcome back, {profile.name}! 👋</h1>
            <p className="text-blue-100 mt-1">Here's your dashboard overview</p>
          </div>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white/80 backdrop-blur-sm p-6 rounded-2xl border border-slate-200/60 shadow-lg">
          <div className="flex items-center space-x-3 mb-2">
            <BriefcaseIcon className="h-8 w-8 text-blue-500" />
            <p className="text-sm font-semibold text-slate-600">Department</p>
          </div>
          <p className="text-2xl font-bold text-slate-900">{profile.department}</p>
        </div>

        <div className="bg-white/80 backdrop-blur-sm p-6 rounded-2xl border border-slate-200/60 shadow-lg">
          <div className="flex items-center space-x-3 mb-2">
            <ClockIcon className="h-8 w-8 text-green-500" />
            <p className="text-sm font-semibold text-slate-600">Tenure</p>
          </div>
          <p className="text-2xl font-bold text-slate-900">
            {calculateTenure(profile.joiningDate)}
          </p>
        </div>

        <div className="bg-white/80 backdrop-blur-sm p-6 rounded-2xl border border-slate-200/60 shadow-lg">
          <div className="flex items-center space-x-3 mb-2">
            <CurrencyRupeeIcon className="h-8 w-8 text-purple-500" />
            <p className="text-sm font-semibold text-slate-600">Annual Salary</p>
          </div>
          <p className="text-2xl font-bold text-slate-900">
            ₹{profile.salary?.toLocaleString() || '0'}
          </p>
        </div>
      </div>

      {/* Your Profile Details */}
      <div className="bg-white/80 backdrop-blur-sm rounded-2xl border border-slate-200/60 shadow-xl p-8">
        <h2 className="text-2xl font-bold text-slate-900 mb-6">Your Profile Details</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="flex items-start space-x-3 p-4 bg-slate-50 rounded-xl">
            <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
              <EnvelopeIcon className="h-5 w-5 text-blue-600" />
            </div>
            <div className="flex-1">
              <p className="text-sm text-slate-600">Full Name</p>
              <p className="font-semibold text-slate-900">{profile.name}</p>
            </div>
          </div>

          <div className="flex items-start space-x-3 p-4 bg-slate-50 rounded-xl">
            <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
              <EnvelopeIcon className="h-5 w-5 text-green-600" />
            </div>
            <div className="flex-1">
              <p className="text-sm text-slate-600">Email Address</p>
              <p className="font-semibold text-slate-900">{profile.email}</p>
            </div>
          </div>

          <div className="flex items-start space-x-3 p-4 bg-slate-50 rounded-xl">
            <div className="w-10 h-10 bg-orange-100 rounded-full flex items-center justify-center flex-shrink-0">
              <PhoneIcon className="h-5 w-5 text-orange-600" />
            </div>
            <div className="flex-1">
              <p className="text-sm text-slate-600">Phone Number</p>
              <p className="font-semibold text-slate-900">{profile.phone}</p>
            </div>
          </div>

          <div className="flex items-start space-x-3 p-4 bg-slate-50 rounded-xl">
            <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center flex-shrink-0">
              <BriefcaseIcon className="h-5 w-5 text-purple-600" />
            </div>
            <div className="flex-1">
              <p className="text-sm text-slate-600">Designation</p>
              <p className="font-semibold text-slate-900">{profile.designation || profile.role}</p>
            </div>
          </div>

          <div className="flex items-start space-x-3 p-4 bg-slate-50 rounded-xl">
            <div className="w-10 h-10 bg-red-100 rounded-full flex items-center justify-center flex-shrink-0">
              <CalendarIcon className="h-5 w-5 text-red-600" />
            </div>
            <div className="flex-1">
              <p className="text-sm text-slate-600">Joining Date</p>
              <p className="font-semibold text-slate-900">
                {new Date(profile.joiningDate).toLocaleDateString("en-IN", {
                  day: "numeric",
                  month: "long",
                  year: "numeric",
                })}
              </p>
            </div>
          </div>

          <div className="flex items-start space-x-3 p-4 bg-slate-50 rounded-xl">
            <div className="w-10 h-10 bg-teal-100 rounded-full flex items-center justify-center flex-shrink-0">
              <MapPinIcon className="h-5 w-5 text-teal-600" />
            </div>
            <div className="flex-1">
              <p className="text-sm text-slate-600">Address</p>
              <p className="font-semibold text-slate-900">
                {profile.address || "Not provided"}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

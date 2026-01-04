// import { useAuth } from "../context/AuthContext";
// import { useNavigate, useLocation } from "react-router-dom";
// import {
//   HomeIcon,
//   UsersIcon,
//   UserCircleIcon,
//   ArrowRightOnRectangleIcon,
//   CalendarDaysIcon,
//   ClipboardDocumentListIcon
// } from "@heroicons/react/24/outline";

// export default function Layout({ children }) {
//   const { user, logout } = useAuth();
//   const navigate = useNavigate();
//   const location = useLocation();

//   const handleLogout = () => {
//     logout();
//     navigate("/login");
//   };

//   const isActive = (path) => {
//     return location.pathname === path;
//   };

//   const adminMenuItems = [
//     { path: "/dashboard", icon: HomeIcon, label: "Dashboard" },
//     { path: "/employees", icon: UsersIcon, label: "Employees" },
//     { path: "/manage-leaves", icon: ClipboardDocumentListIcon, label: "Manage Leaves" },
//   ];

//   const employeeMenuItems = [
//     { path: "/employee-dashboard", icon: HomeIcon, label: "Dashboard" },
//     { path: "/my-profile", icon: UserCircleIcon, label: "My Profile" },
//     { path: "/my-leaves", icon: CalendarDaysIcon, label: "My Leaves" },
//   ];

//   const menuItems = user?.role === "admin" ? adminMenuItems : employeeMenuItems;

//   return (
//     <div className="flex h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
//       {/* Sidebar */}
//       <div className="w-64 bg-white/80 backdrop-blur-sm border-r border-slate-200/60 h-screen flex flex-col shadow-lg">
//         {/* Logo */}
//         <div className="p-6 border-b border-slate-200/60">
//           <div className="flex items-center space-x-3">
//             <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center shadow-lg">
//               <UsersIcon className="h-6 w-6 text-white" />
//             </div>
//             <div>
//               <h2 className="font-bold text-slate-900 text-lg">Employee</h2>
//               <p className="text-xs text-slate-600">Management</p>
//             </div>
//           </div>
//         </div>

//         {/* Menu Items */}
//         <nav className="flex-1 p-4 space-y-2">
//           {menuItems.map((item) => {
//             const Icon = item.icon;
//             return (
//               <button
//                 key={item.path}
//                 onClick={() => navigate(item.path)}
//                 className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl transition-all ${
//                   isActive(item.path)
//                     ? "bg-gradient-to-r from-blue-500 to-blue-600 text-white shadow-lg shadow-blue-500/30"
//                     : "text-slate-700 hover:bg-slate-100"
//                 }`}
//               >
//                 <Icon className="h-5 w-5" />
//                 <span className="font-medium">{item.label}</span>
//               </button>
//             );
//           })}
//         </nav>

//         {/* User Profile */}
//         <div className="p-4 border-t border-slate-200/60">
//           <div className="flex items-center space-x-3 px-4 py-3 bg-slate-50 rounded-xl mb-2">
//             <div className="w-10 h-10 bg-gradient-to-br from-slate-200 to-slate-300 rounded-full flex items-center justify-center">
//               <span className="text-slate-700 font-bold text-sm">
//                 {user?.name?.charAt(0).toUpperCase()}
//               </span>
//             </div>
//             <div className="flex-1 min-w-0">
//               <p className="font-semibold text-slate-900 truncate">{user?.name}</p>
//               <p className="text-xs text-slate-600 capitalize">{user?.role}</p>
//             </div>
//           </div>

//           <button
//             onClick={handleLogout}
//             className="w-full flex items-center space-x-3 px-4 py-3 rounded-xl text-red-600 hover:bg-red-50 transition-all"
//           >
//             <ArrowRightOnRectangleIcon className="h-5 w-5" />
//             <span className="font-medium">Logout</span>
//           </button>
//         </div>
//       </div>

//       {/* Main Content */}
//       <div className="flex-1 overflow-auto">
//         <div className="p-8">
//           {children}
//         </div>
//       </div>
//     </div>
//   );
// }

// import { useAuth } from "../context/AuthContext";
// import { useNavigate, useLocation } from "react-router-dom";
// import {
//   HomeIcon,
//   UsersIcon,
//   UserCircleIcon,
//   ArrowRightOnRectangleIcon,
//   CalendarDaysIcon,
//   ClipboardDocumentListIcon,
//   BellIcon,
//   Cog6ToothIcon,
// } from "@heroicons/react/24/outline";

// export default function Layout({ children }) {
//   const { user, logout } = useAuth();
//   const navigate = useNavigate();
//   const location = useLocation();

//   const handleLogout = () => {
//     logout();
//     navigate("/login");
//   };

//   const isActive = (path) => {
//     return location.pathname === path;
//   };

//   const adminMenuItems = [
//     { path: "/dashboard", icon: HomeIcon, label: "Dashboard" },
//     { path: "/employees", icon: UsersIcon, label: "Employees" },
//     { path: "/manage-leaves", icon: ClipboardDocumentListIcon, label: "Manage Leaves" },
//   ];

//   const employeeMenuItems = [
//     { path: "/employee-dashboard", icon: HomeIcon, label: "Dashboard" },
//     { path: "/my-profile", icon: UserCircleIcon, label: "My Profile" },
//     { path: "/my-leaves", icon: CalendarDaysIcon, label: "My Leaves" },
//   ];

//   const menuItems = user?.role === "admin" ? adminMenuItems : employeeMenuItems;

//   return (
//     <div className="flex h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
//       {/* Sidebar */}
//       <div className="w-64 bg-white/80 backdrop-blur-sm border-r border-slate-200/60 h-screen flex flex-col shadow-lg">
//         {/* Logo */}
//         <div className="p-6 border-b border-slate-200/60">
//           <div className="flex items-center space-x-3">
//             <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center shadow-lg">
//               <UsersIcon className="h-6 w-6 text-white" />
//             </div>
//             <div>
//               <h2 className="font-bold text-slate-900 text-lg">Employee</h2>
//               <p className="text-xs text-slate-600">Management</p>
//             </div>
//           </div>
//         </div>

//         {/* Menu Items */}
//         <nav className="flex-1 p-4 space-y-2">
//           {menuItems.map((item) => {
//             const Icon = item.icon;
//             return (
//               <button
//                 key={item.path}
//                 onClick={() => navigate(item.path)}
//                 className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl transition-all ${
//                   isActive(item.path)
//                     ? "bg-gradient-to-r from-blue-500 to-blue-600 text-white shadow-lg shadow-blue-500/30"
//                     : "text-slate-700 hover:bg-slate-100"
//                 }`}
//               >
//                 <Icon className="h-5 w-5" />
//                 <span className="font-medium">{item.label}</span>
//               </button>
//             );
//           })}
//         </nav>

//         {/* User Profile */}
//         <div className="p-4 border-t border-slate-200/60">
//           <div className="flex items-center space-x-3 px-4 py-3 bg-slate-50 rounded-xl mb-2">
//             <div className="w-10 h-10 bg-gradient-to-br from-slate-200 to-slate-300 rounded-full flex items-center justify-center">
//               <span className="text-slate-700 font-bold text-sm">
//                 {user?.name?.charAt(0).toUpperCase()}
//               </span>
//             </div>
//             <div className="flex-1 min-w-0">
//               <p className="font-semibold text-slate-900 truncate">{user?.name}</p>
//               <p className="text-xs text-slate-600 capitalize">{user?.role}</p>
//             </div>
//           </div>

//           <button
//             onClick={handleLogout}
//             className="w-full flex items-center space-x-3 px-4 py-3 rounded-xl text-red-600 hover:bg-red-50 transition-all"
//           >
//             <ArrowRightOnRectangleIcon className="h-5 w-5" />
//             <span className="font-medium">Logout</span>
//           </button>
//         </div>
//       </div>

//       {/* Main Content Area */}
//       <div className="flex-1 flex flex-col overflow-hidden">
//         {/* Top Navbar */}
//         <div className="bg-white/80 backdrop-blur-sm border-b border-slate-200/60 shadow-sm">
//           <div className="px-8 py-4 flex items-center justify-between">
//             {/* Page Title */}
//             <div>
//               <h1 className="text-2xl font-bold text-slate-900">
//                 {menuItems.find(item => item.path === location.pathname)?.label || "Dashboard"}
//               </h1>
//               <p className="text-sm text-slate-600 mt-0.5">
//                 {new Date().toLocaleDateString('en-IN', { 
//                   weekday: 'long', 
//                   year: 'numeric', 
//                   month: 'long', 
//                   day: 'numeric' 
//                 })}
//               </p>
//             </div>

//             {/* Right Side Actions */}
//             <div className="flex items-center space-x-4">
//               {/* Notifications */}
//               <button className="relative p-2 text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-xl transition-all">
//                 <BellIcon className="h-6 w-6" />
//                 <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
//               </button>

//               {/* Settings */}
//               <button className="p-2 text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-xl transition-all">
//                 <Cog6ToothIcon className="h-6 w-6" />
//               </button>

//               {/* User Info */}
//               <div className="flex items-center space-x-3 px-4 py-2 bg-slate-50 rounded-xl border border-slate-200">
//                 <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full flex items-center justify-center">
//                   <span className="text-white font-bold text-sm">
//                     {user?.name?.charAt(0).toUpperCase()}
//                   </span>
//                 </div>
//                 <div>
//                   <p className="font-semibold text-slate-900 text-sm">{user?.name}</p>
//                   <p className="text-xs text-slate-600 capitalize">{user?.role}</p>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>

//         {/* Page Content */}
//         <div className="flex-1 overflow-auto">
//           <div className="p-8">
//             {children}
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }


// import { useAuth } from "../context/AuthContext";
// import { useNavigate, useLocation } from "react-router-dom";
// import {
//   HomeIcon,
//   UsersIcon,
//   UserCircleIcon,
//   ArrowRightOnRectangleIcon,
//   CalendarDaysIcon,
//   ClipboardDocumentListIcon,
//   BellIcon,
//   Cog6ToothIcon,
//   HeartIcon,
// } from "@heroicons/react/24/outline";

// export default function Layout({ children }) {
//   const { user, logout } = useAuth();
//   const navigate = useNavigate();
//   const location = useLocation();

//   const handleLogout = () => {
//     logout();
//     navigate("/login");
//   };

//   const isActive = (path) => {
//     return location.pathname === path;
//   };

//   const adminMenuItems = [
//     { path: "/dashboard", icon: HomeIcon, label: "Dashboard" },
//     { path: "/employees", icon: UsersIcon, label: "Employees" },
//     { path: "/manage-leaves", icon: ClipboardDocumentListIcon, label: "Manage Leaves" },
//   ];

//   const employeeMenuItems = [
//     { path: "/employee-dashboard", icon: HomeIcon, label: "Dashboard" },
//     { path: "/my-profile", icon: UserCircleIcon, label: "My Profile" },
//     { path: "/my-leaves", icon: CalendarDaysIcon, label: "My Leaves" },
//   ];

//   const menuItems = user?.role === "admin" ? adminMenuItems : employeeMenuItems;

//   return (
//     <div className="flex h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
//       {/* Sidebar */}
//       <div className="w-64 bg-white/80 backdrop-blur-sm border-r border-slate-200/60 h-screen flex flex-col shadow-lg">
//         {/* Logo */}
//         <div className="p-6 border-b border-slate-200/60">
//           <div className="flex items-center space-x-3">
//             <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center shadow-lg">
//               <UsersIcon className="h-6 w-6 text-white" />
//             </div>
//             <div>
//               <h2 className="font-bold text-slate-900 text-lg">Employee</h2>
//               <p className="text-xs text-slate-600">Management</p>
//             </div>
//           </div>
//         </div>

//         {/* Menu Items */}
//         <nav className="flex-1 p-4 space-y-2">
//           {menuItems.map((item) => {
//             const Icon = item.icon;
//             return (
//               <button
//                 key={item.path}
//                 onClick={() => navigate(item.path)}
//                 className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl transition-all ${
//                   isActive(item.path)
//                     ? "bg-gradient-to-r from-blue-500 to-blue-600 text-white shadow-lg shadow-blue-500/30"
//                     : "text-slate-700 hover:bg-slate-100"
//                 }`}
//               >
//                 <Icon className="h-5 w-5" />
//                 <span className="font-medium">{item.label}</span>
//               </button>
//             );
//           })}
//         </nav>

//         {/* User Profile */}
//         <div className="p-4 border-t border-slate-200/60">
//           <div className="flex items-center space-x-3 px-4 py-3 bg-slate-50 rounded-xl mb-2">
//             <div className="w-10 h-10 bg-gradient-to-br from-slate-200 to-slate-300 rounded-full flex items-center justify-center">
//               <span className="text-slate-700 font-bold text-sm">
//                 {user?.name?.charAt(0).toUpperCase()}
//               </span>
//             </div>
//             <div className="flex-1 min-w-0">
//               <p className="font-semibold text-slate-900 truncate">{user?.name}</p>
//               <p className="text-xs text-slate-600 capitalize">{user?.role}</p>
//             </div>
//           </div>

//           <button
//             onClick={handleLogout}
//             className="w-full flex items-center space-x-3 px-4 py-3 rounded-xl text-red-600 hover:bg-red-50 transition-all"
//           >
//             <ArrowRightOnRectangleIcon className="h-5 w-5" />
//             <span className="font-medium">Logout</span>
//           </button>
//         </div>
//       </div>

//       {/* Main Content Area */}
//       <div className="flex-1 flex flex-col overflow-hidden">
//         {/* Top Navbar */}
//         <div className="bg-white/80 backdrop-blur-sm border-b border-slate-200/60 shadow-sm">
//           <div className="px-8 py-4 flex items-center justify-between">
//             {/* Page Title */}
//             <div>
//               <h1 className="text-2xl font-bold text-slate-900">
//                 {menuItems.find(item => item.path === location.pathname)?.label || "Dashboard"}
//               </h1>
//               <p className="text-sm text-slate-600 mt-0.5">
//                 {new Date().toLocaleDateString('en-IN', { 
//                   weekday: 'long', 
//                   year: 'numeric', 
//                   month: 'long', 
//                   day: 'numeric' 
//                 })}
//               </p>
//             </div>

//             {/* Right Side Actions */}
//             <div className="flex items-center space-x-4">
//               {/* Notifications */}
//               <button className="relative p-2 text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-xl transition-all">
//                 <BellIcon className="h-6 w-6" />
//                 <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
//               </button>

//               {/* Settings */}
//               <button className="p-2 text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-xl transition-all">
//                 <Cog6ToothIcon className="h-6 w-6" />
//               </button>

//               {/* User Info */}
//               <div className="flex items-center space-x-3 px-4 py-2 bg-slate-50 rounded-xl border border-slate-200">
//                 <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full flex items-center justify-center">
//                   <span className="text-white font-bold text-sm">
//                     {user?.name?.charAt(0).toUpperCase()}
//                   </span>
//                 </div>
//                 <div>
//                   <p className="font-semibold text-slate-900 text-sm">{user?.name}</p>
//                   <p className="text-xs text-slate-600 capitalize">{user?.role}</p>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>

//         {/* Page Content */}
//         <div className="flex-1 overflow-auto">
//           <div className="p-8">
//             {children}
//           </div>

//           {/* Footer */}
// <footer className="bg-white/80 backdrop-blur-sm border-t border-slate-200/60 mt-auto">
//   <div className="px-8 py-8">
//     <div className="flex flex-col md:flex-row items-center justify-between space-y-6 md:space-y-0">
//       {/* Left Side - Copyright */}
//       <div className="text-center md:text-left">
//         <p className="text-slate-700 text-base font-medium">
//           © {new Date().getFullYear()} Employee Management System. All rights reserved.
//         </p>
//         <p className="text-slate-500 text-sm mt-2">
//           Version 1.0.0 | Built with React & Node.js
//         </p>
//       </div>

     

//       {/* Right Side - Links */}
//       <div className="flex items-center space-x-8">
//         <button className="text-slate-600 hover:text-blue-600 text-base font-medium transition-colors hover:underline">
//           Privacy Policy
//         </button>
//         <button className="text-slate-600 hover:text-blue-600 text-base font-medium transition-colors hover:underline">
//           Terms of Service
//         </button>
//         <button className="text-slate-600 hover:text-blue-600 text-base font-medium transition-colors hover:underline">
//           Support
//         </button>
//       </div>
//     </div>

//     {/* Additional Info Row */}
//     <div className="mt-6 pt-6 border-t border-slate-200/60 text-center">
//       <p className="text-slate-500 text-sm">
//         For technical support, contact: 
//         <span className="text-blue-600 font-medium ml-1">support@company.com</span> 
//         <span className="mx-3">|</span>
//         Call: <span className="text-blue-600 font-medium">+91 1800-123-4567</span>
//       </p>
//     </div>
//   </div>
// </footer>

//         </div>
//       </div>
//     </div>
//   );
// }

import { useAuth } from "../context/AuthContext";
import { useNavigate, useLocation } from "react-router-dom";
import {
  HomeIcon,
  UsersIcon,
  UserCircleIcon,
  ArrowRightOnRectangleIcon,
  CalendarDaysIcon,
  ClipboardDocumentListIcon,
  BellIcon,
  Cog6ToothIcon,
  HeartIcon,
} from "@heroicons/react/24/outline";

export default function Layout({ children }) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const isActive = (path) => {
    return location.pathname === path;
  };

  const adminMenuItems = [
    { path: "/dashboard", icon: HomeIcon, label: "Dashboard" },
    { path: "/employees", icon: UsersIcon, label: "Employees" },
    { path: "/manage-leaves", icon: ClipboardDocumentListIcon, label: "Manage Leaves" },
  ];

  const employeeMenuItems = [
    { path: "/employee-dashboard", icon: HomeIcon, label: "Dashboard" },
    { path: "/my-profile", icon: UserCircleIcon, label: "My Profile" },
    { path: "/my-leaves", icon: CalendarDaysIcon, label: "My Leaves" },
  ];

  const menuItems = user?.role === "admin" ? adminMenuItems : employeeMenuItems;

  return (
    <div className="flex h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
      {/* Sidebar */}
      <div className="w-64 bg-white/80 backdrop-blur-sm border-r border-slate-200/60 h-screen flex flex-col shadow-lg">
        {/* Logo */}
        <div className="p-6 border-b border-slate-200/60">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center shadow-lg">
              <UsersIcon className="h-6 w-6 text-white" />
            </div>
            <div>
              <h2 className="font-bold text-slate-900 text-lg">Employee</h2>
              <p className="text-xs text-slate-600">Management</p>
            </div>
          </div>
        </div>

        {/* Menu Items */}
        <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
          {menuItems.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.path}
                onClick={() => navigate(item.path)}
                className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl transition-all ${
                  isActive(item.path)
                    ? "bg-gradient-to-r from-blue-500 to-blue-600 text-white shadow-lg shadow-blue-500/30"
                    : "text-slate-700 hover:bg-slate-100"
                }`}
              >
                <Icon className="h-5 w-5" />
                <span className="font-medium">{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* User Profile */}
        <div className="p-4 border-t border-slate-200/60">
          <div className="flex items-center space-x-3 px-4 py-3 bg-slate-50 rounded-xl mb-2">
            <div className="w-10 h-10 bg-gradient-to-br from-slate-200 to-slate-300 rounded-full flex items-center justify-center">
              <span className="text-slate-700 font-bold text-sm">
                {user?.name?.charAt(0).toUpperCase()}
              </span>
            </div>
            <div className="flex-1 min-w-0">
              <p className="font-semibold text-slate-900 truncate">{user?.name}</p>
              <p className="text-xs text-slate-600 capitalize">{user?.role}</p>
            </div>
          </div>

          <button
            onClick={handleLogout}
            className="w-full flex items-center space-x-3 px-4 py-3 rounded-xl text-red-600 hover:bg-red-50 transition-all"
          >
            <ArrowRightOnRectangleIcon className="h-5 w-5" />
            <span className="font-medium">Logout</span>
          </button>
        </div>

        {/* Sidebar Footer */}
        <div className="p-4 border-t border-slate-200/60 bg-slate-50/50">
          <div className="text-center">
            <p className="text-xs text-slate-500 font-medium">
              EMS v1.0.0
            </p>
            <p className="text-xs text-slate-400 mt-1">
              © {new Date().getFullYear()} All Rights Reserved
            </p>
          </div>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col h-screen overflow-hidden">
        {/* Top Navbar */}
        <div className="bg-white/80 backdrop-blur-sm border-b border-slate-200/60 shadow-sm flex-shrink-0">
          <div className="px-8 py-4 flex items-center justify-between">
            {/* Page Title */}
            <div>
              <h1 className="text-2xl font-bold text-slate-900">
                {menuItems.find(item => item.path === location.pathname)?.label || "Dashboard"}
              </h1>
              <p className="text-sm text-slate-600 mt-0.5">
                {new Date().toLocaleDateString('en-IN', { 
                  weekday: 'long', 
                  year: 'numeric', 
                  month: 'long', 
                  day: 'numeric' 
                })}
              </p>
            </div>

            {/* Right Side Actions */}
            <div className="flex items-center space-x-4">
              {/* Notifications */}
              <button className="relative p-2 text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-xl transition-all">
                <BellIcon className="h-6 w-6" />
                <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
              </button>

              {/* Settings */}
              <button className="p-2 text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-xl transition-all">
                <Cog6ToothIcon className="h-6 w-6" />
              </button>

              {/* User Info */}
              <div className="flex items-center space-x-3 px-4 py-2 bg-slate-50 rounded-xl border border-slate-200">
                <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full flex items-center justify-center">
                  <span className="text-white font-bold text-sm">
                    {user?.name?.charAt(0).toUpperCase()}
                  </span>
                </div>
                <div>
                  <p className="font-semibold text-slate-900 text-sm">{user?.name}</p>
                  <p className="text-xs text-slate-600 capitalize">{user?.role}</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Page Content - Scrollable */}
        <div className="flex-1 overflow-y-auto">
          <div className="min-h-full flex flex-col">
            {/* Main Content */}
            <div className="flex-1 p-8">
              {children}
            </div>

            {/* Footer - Compact Size */}
            <footer className="bg-white/80 backdrop-blur-sm border-t border-slate-200/60 mt-8">
              <div className="px-8 py-5">
                <div className="flex flex-col md:flex-row items-center justify-between space-y-3 md:space-y-0">
                  {/* Left Side - Copyright */}
                  <div className="text-center md:text-left">
                    <p className="text-slate-700 text-sm font-medium">
                      © {new Date().getFullYear()} Employee Management System. All rights reserved.
                    </p>
                    <p className="text-slate-500 text-xs mt-1">
                      Version 1.0.0 | Built with React & Node.js
                    </p>
                  </div>

                 

                  {/* Right Side - Links */}
                  <div className="flex items-center space-x-6">
                    <button className="text-slate-600 hover:text-blue-600 text-sm font-medium transition-colors hover:underline">
                      Privacy
                    </button>
                    <button className="text-slate-600 hover:text-blue-600 text-sm font-medium transition-colors hover:underline">
                      Terms
                    </button>
                    <button className="text-slate-600 hover:text-blue-600 text-sm font-medium transition-colors hover:underline">
                      Support
                    </button>
                  </div>
                </div>

                {/* Additional Info Row - Compact */}
                <div className="mt-4 pt-4 border-t border-slate-200/60 text-center">
                  <p className="text-slate-500 text-xs">
                    Support: 
                    <span className="text-blue-600 font-medium ml-1">support@company.com</span> 
                    <span className="mx-2">|</span>
                    <span className="text-blue-600 font-medium">+91 1800-123-4567</span>
                  </p>
                </div>
              </div>
            </footer>
          </div>
        </div>
      </div>
    </div>
  );
}

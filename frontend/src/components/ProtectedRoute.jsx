import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function ProtectedRoute({ children, adminOnly = false, employeeOnly = false }) {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-50 via-blue-50 to-slate-100">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-slate-600">Loading...</p>
        </div>
      </div>
    );
  }

  // Not logged in - redirect to login
  if (!user) {
    return <Navigate to="/login" replace />;
  }

  // Admin trying to access employee-only routes
  if (employeeOnly && user.role === 'admin') {
    return <Navigate to="/dashboard" replace />;
  }

  // Employee trying to access admin-only routes
  if (adminOnly && user.role === 'employee') {
    return <Navigate to="/employee-dashboard" replace />;
  }

  // All checks passed - render the page
  return children;
}

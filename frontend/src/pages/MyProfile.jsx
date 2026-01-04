import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import toast from "react-hot-toast";
import { ArrowLeftIcon } from "@heroicons/react/24/outline";

export default function MyProfile() {
  const [profile, setProfile] = useState(null);
  const [formData, setFormData] = useState({
    phone: "",
    address: ""
  });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      const response = await axios.get('http://localhost:5000/auth/profile');
      setProfile(response.data);
      setFormData({
        phone: response.data.phone || "",
        address: response.data.address || ""
      });
    } catch (error) {
      console.error(error);
      toast.error(error.response?.data?.message || "Failed to load your profile");
      
      if (error.response?.status === 401) {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        navigate("/login");
      }
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);

    const updatePromise = axios.put(
      'http://localhost:5000/auth/profile',
      formData
    );

    toast.promise(updatePromise, {
      loading: 'Updating your profile...',
      success: () => {
        fetchProfile();
        return 'Profile updated successfully! ✅';
      },
      error: (err) => err.response?.data?.message || 'Failed to update profile',
    }).finally(() => setSaving(false));
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-slate-600">Loading your profile...</p>
        </div>
      </div>
    );
  }

  if (!profile) return null;

  return (
    <div className="max-w-4xl mx-auto">
      <button
        onClick={() => navigate("/employee-dashboard")}
        className="inline-flex items-center text-slate-700 hover:text-slate-900 font-medium mb-6 hover:translate-x-1 transition-transform"
      >
        <ArrowLeftIcon className="h-5 w-5 mr-2" />
        Back to Dashboard
      </button>

      <div className="bg-white/80 backdrop-blur-sm p-8 lg:p-10 rounded-2xl border border-slate-200/60 shadow-xl">
        <h1 className="text-3xl font-bold bg-gradient-to-r from-slate-900 to-slate-700 bg-clip-text text-transparent mb-8">
          My Profile
        </h1>

        <form onSubmit={handleSubmit} className="space-y-8">
          {/* Read-Only Information */}
          <div>
            <h2 className="text-lg font-semibold text-slate-900 mb-4 flex items-center">
              <div className="w-2 h-6 bg-gradient-to-b from-slate-400 to-slate-500 rounded-full mr-3"></div>
              Basic Information (Read-Only)
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">Full Name</label>
                <input
                  type="text"
                  disabled
                  className="w-full px-4 py-3.5 border border-slate-300 rounded-xl bg-slate-50 text-slate-600 cursor-not-allowed"
                  value={profile.name}
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">Email Address</label>
                <input
                  type="email"
                  disabled
                  className="w-full px-4 py-3.5 border border-slate-300 rounded-xl bg-slate-50 text-slate-600 cursor-not-allowed"
                  value={profile.email}
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">Department</label>
                <input
                  type="text"
                  disabled
                  className="w-full px-4 py-3.5 border border-slate-300 rounded-xl bg-slate-50 text-slate-600 cursor-not-allowed"
                  value={profile.department}
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">Designation</label>
                <input
                  type="text"
                  disabled
                  className="w-full px-4 py-3.5 border border-slate-300 rounded-xl bg-slate-50 text-slate-600 cursor-not-allowed"
                  value={profile.designation || profile.role}
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">Annual Salary</label>
                <input
                  type="text"
                  disabled
                  className="w-full px-4 py-3.5 border border-slate-300 rounded-xl bg-slate-50 text-slate-600 cursor-not-allowed"
                  value={`₹${profile.salary?.toLocaleString() || '0'}`}
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">Joining Date</label>
                <input
                  type="text"
                  disabled
                  className="w-full px-4 py-3.5 border border-slate-300 rounded-xl bg-slate-50 text-slate-600 cursor-not-allowed"
                  value={new Date(profile.joiningDate).toLocaleDateString('en-IN', {
                    day: 'numeric',
                    month: 'long',
                    year: 'numeric'
                  })}
                />
              </div>
            </div>
          </div>

          {/* Editable Information */}
          <div>
            <h2 className="text-lg font-semibold text-slate-900 mb-4 flex items-center">
              <div className="w-2 h-6 bg-gradient-to-b from-blue-500 to-blue-600 rounded-full mr-3"></div>
              Contact Information (Editable)
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">
                  Phone Number *
                </label>
                <input
                  type="tel"
                  required
                  className="w-full px-4 py-3.5 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent shadow-sm transition-all"
                  placeholder="+91 98765 43210"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                />
              </div>

              <div className="md:col-span-2">
                <label className="block text-sm font-semibold text-slate-700 mb-2">
                  Address
                </label>
                <textarea
                  rows="3"
                  className="w-full px-4 py-3.5 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent shadow-sm transition-all resize-none"
                  placeholder="Street, City, State, ZIP"
                  value={formData.address}
                  onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                />
              </div>
            </div>
          </div>

          {/* Note */}
          <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
            <p className="text-sm text-blue-800">
              <strong>Note:</strong> You can only update your phone number and address. 
              For changes to other details, please contact HR/Admin.
            </p>
          </div>

          {/* Buttons */}
          <div className="flex justify-end space-x-4 pt-6 border-t border-slate-200">
            <button
              type="button"
              onClick={() => navigate("/employee-dashboard")}
              className="px-6 py-3.5 border-2 border-slate-300 text-slate-700 rounded-xl hover:bg-slate-50 font-medium transition-all"
              disabled={saving}
            >
              Cancel
            </button>
            <button
              type="submit"
              className="bg-gradient-to-r from-blue-500 to-blue-600 text-white px-8 py-3.5 rounded-xl hover:from-blue-600 hover:to-blue-700 font-medium shadow-lg shadow-blue-500/30 hover:shadow-xl hover:-translate-y-0.5 transition-all disabled:opacity-50"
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

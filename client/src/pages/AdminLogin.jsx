// src/pages/AdminLogin.jsx
import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

const AdminLogin = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    const formData = { email, password }; // Fixed: was missing formData definition
    
    try {
      const res = await axios.post(
  "http://localhost:5000/api/admin/login",
  formData,
  {
    headers: { "Content-Type": "application/json" }
  }
);
      localStorage.setItem("adminToken", res.data.token);
      toast.success("Admin login successful!");
      navigate("/admin/dashboard");
    } catch (err) {
      toast.error(err.response?.data?.message || "Login failed");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-yellow-50 via-white to-amber-50 flex items-center justify-center px-4">
      <div className="w-full max-w-md">
        {/* Login Card */}
        <div className="bg-white rounded-3xl shadow-2xl overflow-hidden border border-yellow-100">
          {/* Yellow Header */}
          <div className="bg-gradient-to-r from-yellow-400 to-amber-500 px-8 py-10 text-center">
            <h1 className="text-4xl font-extrabold text-white tracking-tight">
              Admin Login
            </h1>
            <p className="mt-3 text-yellow-100 text-lg">
              Welcome back! Access your dashboard
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="p-8 space-y-6">
            {/* Email Input */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Email Address
              </label>
              <input
                type="email"
                placeholder="admin@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-5 py-4 rounded-xl border border-yellow-200 bg-white text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-4 focus:ring-yellow-300 focus:border-yellow-400 transition-all duration-300 shadow-sm"
                required
              />
            </div>

            {/* Password Input */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Password
              </label>
              <input
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-5 py-4 rounded-xl border border-yellow-200 bg-white text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-4 focus:ring-yellow-300 focus:border-yellow-400 transition-all duration-300 shadow-sm"
                required
              />
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="w-full py-4 px-6 rounded-xl font-bold text-white text-lg bg-gradient-to-r from-yellow-400 to-amber-500 hover:from-yellow-500 hover:to-amber-600 transform hover:scale-105 transition-all duration-300 shadow-xl"
            >
              Login to Dashboard
            </button>

            {/* Optional subtle footer note */}
            <p className="text-center text-sm text-gray-500 mt-6">
              Secure access for administrators only
            </p>
          </form>
        </div>
      </div>
    </div>
  );
};

export default AdminLogin;
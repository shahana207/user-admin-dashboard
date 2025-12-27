import { useEffect, useState } from "react";
import api from "../services/api";
import { toast } from "react-toastify";
import adminApi from '../services/adminApi'

const AdminDashboard = () => {
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState("");
  const [editUser, setEditUser] = useState(null);
  const [editName, setEditName] = useState("");
  const [editEmail, setEditEmail] = useState("");
  const [currentPage, setCurrentPage] = useState(1);


  const USERS_PER_PAGE = 5;
  // Fetch users
 const fetchUsers = async () => {
  try {
    const token = localStorage.getItem("adminToken");
    if (!token) {
      toast.error("No admin token found. Please login.");
      return;
    }

    const res = await adminApi.get("/admin/users", {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    setUsers(res.data.users); 
  } catch (err) {
    toast.error(err.response?.data?.message || "Failed to fetch users");
  }
};


  useEffect(() => {
    fetchUsers();
  }, []);

  // Delete user
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this user?")) return;
    try {
      await adminApi.delete(`/admin/users/${id}`);
      toast.success("User deleted successfully");
      setUsers(users.filter((u) => u._id !== id));
    } catch (err) {
      toast.error(err.response?.data?.message || "Delete failed");
    }
  };

  // Logout Admin
  const handleLogout = () => {
  localStorage.removeItem("adminToken");
  toast.success("Logged out successfully!");
  window.location.href = "/admin/login"; 
};


  // Block/Unblock user
 const handleBlock = async (id) => {
  try {
    const res = await adminApi.put(`/admin/users/${id}/block`);
    toast.success(res.data.message);

    setUsers((prev) =>
      prev.map((u) =>
        u._id === id ? { ...u, blocked: !u.blocked } : u
      )
    );
  } catch (err) {
    toast.error(err.response?.data?.message || "Failed to update status");
  }
};


  // Edit user
  const handleEditClick = (user) => {
    setEditUser(user);
    setEditName(user.name);
    setEditEmail(user.email);
  };

  const handleEditSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await adminApi.put(`/admin/users/${editUser._id}`, {
        name: editName,
        email: editEmail,
      });
      toast.success("User updated successfully!");
      setUsers((prev) =>
  prev.map((u) =>
    u._id === editUser._id ? res.data.user : u
  )
);

      setEditUser(null);
    } catch (err) {
      toast.error(err.response?.data?.message || "Update failed");
    }
  };
const filteredUsers = users.filter(
  (u) =>
    u?.name?.toLowerCase().includes(search.toLowerCase()) ||
    u?.email?.toLowerCase().includes(search.toLowerCase())
);

const totalPages = Math.ceil(filteredUsers.length / USERS_PER_PAGE);

const paginatedUsers = filteredUsers.slice(
  (currentPage - 1) * USERS_PER_PAGE,
  currentPage * USERS_PER_PAGE
);



  return (
    <div className="min-h-screen bg-gradient-to-br from-yellow-50 via-white to-amber-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
     
     
<button
  onClick={handleLogout}
  className="absolute top-4 right-4 px-6 py-3 rounded-xl font-semibold text-white bg-red-500 hover:bg-red-600 transition"
>
  Logout
</button>


<div className="text-center mb-12">
  <h1 className="text-5xl font-extrabold text-gray-800 mb-4 tracking-tight">
    Admin Dashboard
  </h1>
  <p className="text-xl text-gray-600">
    Manage users 
  </p>
</div>


        {/* Search Bar */}
        <div className="max-w-2xl mx-auto mb-10">
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-5 flex items-center pointer-events-none">
              <svg className="h-6 w-6 text-yellow-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
            <input
              type="text"
              placeholder="Search users by name or email..."
              value={search}
         onChange={(e) => {
  setSearch(e.target.value);
  setCurrentPage(1);
}}

              className="w-full pl-12 pr-6 py-5 rounded-2xl bg-white border border-yellow-200 text-gray-800 placeholder-gray-500 focus:outline-none focus:ring-4 focus:ring-yellow-300 focus:border-yellow-400 transition-all duration-300 shadow-xl"
            />
          </div>
        </div>

        {/* Users Table Card */}
        <div className="bg-white rounded-3xl shadow-2xl overflow-hidden border border-yellow-100">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-gradient-to-r from-yellow-400 to-amber-500">
                  <th className="px-8 py-6 text-left text-sm font-semibold text-white uppercase tracking-wider">Name</th>
                  <th className="px-8 py-6 text-left text-sm font-semibold text-white uppercase tracking-wider">Email</th>
                  <th className="px-8 py-6 text-left text-sm font-semibold text-white uppercase tracking-wider">Status</th>
                  <th className="px-8 py-6 text-left text-sm font-semibold text-white uppercase tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-yellow-100">
                {filteredUsers.length === 0 ? (
                  <tr>
                    <td colSpan="4" className="text-center py-16 text-gray-500 text-lg">
                      No users found matching your search.
                    </td>
                  </tr>
                ) : (
                  paginatedUsers.map((user) => (
                    <tr
                      key={user._id}
                      className="hover:bg-yellow-50/50 transition-all duration-300"
                    >
                      <td className="px-8 py-6 text-gray-900 font-semibold">{user.name}</td>
                      <td className="px-8 py-6 text-gray-600">{user.email}</td>
                      <td className="px-8 py-6">
                        <span
                          className={`inline-flex px-5 py-2 rounded-full text-sm font-bold shadow-md ${
                            user.blocked
                              ? "bg-red-100 text-red-700 border border-red-200"
                              : "bg-green-100 text-green-700 border border-green-200"
                          }`}
                        >
                          {user.blocked ? "Blocked" : "Active"}
                        </span>
                      </td>
                      <td className="px-8 py-6">
                        <div className="flex items-center space-x-4">
                          <button
                            onClick={() => handleBlock(user._id)}
                            className={`px-6 py-3 rounded-xl font-semibold text-white transition-all transform hover:scale-105 shadow-lg ${
                              user.blocked
                                ? "bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600"
                                : "bg-gradient-to-r from-gray-500 to-gray-600 hover:from-gray-600 hover:to-gray-700"
                            }`}
                          >
                            {user.blocked ? "Unblock" : "Block"}
                          </button>
                          <button
                            onClick={() => handleEditClick(user)}
                            className="px-6 py-3 rounded-xl font-semibold text-white bg-gradient-to-r from-yellow-400 to-amber-500 hover:from-yellow-500 hover:to-amber-600 transition-all transform hover:scale-105 shadow-lg"
                          >
                            Edit
                          </button>
                          <button
                            onClick={() => handleDelete(user._id)}
                            className="px-6 py-3 rounded-xl font-semibold text-white bg-gradient-to-r from-red-500 to-rose-600 hover:from-red-600 hover:to-rose-700 transition-all transform hover:scale-105 shadow-lg"
                          >
                            Delete
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
            {/* Pagination */}
<div className="flex justify-center items-center gap-3 py-6">
  <button
    disabled={currentPage === 1}
    onClick={() => setCurrentPage((p) => p - 1)}
    className="px-4 py-2 rounded-lg bg-gray-200 disabled:opacity-50"
  >
    Prev
  </button>

  {[...Array(totalPages)].map((_, i) => (
    <button
      key={i}
      onClick={() => setCurrentPage(i + 1)}
      className={`px-4 py-2 rounded-lg font-semibold ${
        currentPage === i + 1
          ? "bg-yellow-400 text-white"
          : "bg-gray-100"
      }`}
    >
      {i + 1}
    </button>
  ))}

  <button
    disabled={currentPage === totalPages}
    onClick={() => setCurrentPage((p) => p + 1)}
    className="px-4 py-2 rounded-lg bg-gray-200 disabled:opacity-50"
  >
    Next
  </button>
</div>

          </div>
        </div>
      </div>

      {/* Edit Modal  */}
      {editUser && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/30 backdrop-blur-md px-4">
          <div className="w-full max-w-lg bg-white rounded-3xl shadow-2xl overflow-hidden transform transition-all scale-100">
            <div className="bg-gradient-to-r from-yellow-400 to-amber-500 px-8 py-6">
              <h2 className="text-3xl font-bold text-white">Edit User</h2>
            </div>
            <div className="p-8 bg-gray-50">
              <form onSubmit={handleEditSubmit} className="space-y-6">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Name</label>
                  <input
                    type="text"
                    value={editName}
                    onChange={(e) => setEditName(e.target.value)}
                    className="w-full px-5 py-4 rounded-xl border border-yellow-200 focus:border-yellow-500 focus:ring-4 focus:ring-yellow-200 transition-all bg-white"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Email</label>
                  <input
                    type="email"
                    value={editEmail}
                    onChange={(e) => setEditEmail(e.target.value)}
                    className="w-full px-5 py-4 rounded-xl border border-yellow-200 focus:border-yellow-500 focus:ring-4 focus:ring-yellow-200 transition-all bg-white"
                    required
                  />
                </div>
                <div className="flex justify-end space-x-4 pt-4">
                  <button
                    type="button"
                    onClick={() => setEditUser(null)}
                    className="px-8 py-4 rounded-xl font-semibold text-gray-700 bg-gray-200 hover:bg-gray-300 transition-all transform hover:scale-105"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-8 py-4 rounded-xl font-bold text-white bg-gradient-to-r from-yellow-400 to-amber-500 hover:from-yellow-500 hover:to-amber-600 transition-all transform hover:scale-105 shadow-xl"
                  >
                    Update User
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;
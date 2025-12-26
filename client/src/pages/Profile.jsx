import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
import api from "../services/api";
import { useDispatch, useSelector } from "react-redux";
import { setUser } from "../redux/userSlice";
import { User, Camera, Edit2, Check, ArrowLeft } from "lucide-react";

const Profile = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const reduxUser = useSelector((state) => state.user.user);

  const [user, setUserState] = useState(null);
  const [name, setName] = useState("");
  const [isEditingName, setIsEditingName] = useState(false);
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(null);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const res = await api.get("/auth/profile");
        setUserState(res.data.user);
        setName(res.data.user.name);
        if (res.data.user.profileImage) {
          setPreview(`http://localhost:5000/${res.data.user.profileImage}`);
        }
        dispatch(setUser({ user: res.data.user }));
      } catch (err) {
        console.error(err);
      }
    };

    fetchProfile();
  }, [dispatch]);

  const handleImageChange = (e) => {
    const selected = e.target.files[0];
    if (selected) {
      setFile(selected);
      setPreview(URL.createObjectURL(selected));
    }
  };

  const handleUpdate = async () => {
    try {
      const formData = new FormData();
      formData.append("name", name);
      if (file) formData.append("profileImage", file);

      const res = await api.put("/auth/profile", formData);

      setUserState(res.data.user);
      dispatch(setUser({ user: res.data.user }));
      setFile(null);
      setIsEditingName(false);

      Swal.fire({
        icon: "success",
        title: "Profile Updated!",
        timer: 1500,
        showConfirmButton: false,
        background: "#fffbe6",
        iconColor: "#f59e0b",
      });
    } catch (err) {
      Swal.fire({
        icon: "error",
        title: "Update Failed",
        text: err.response?.data?.message || "Please try again",
      });
    }
  };

  if (!user) return <div className="text-center mt-40 text-gray-600">Loading profile...</div>;

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-yellow-50 to-orange-50 flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md">
        <div className="bg-white rounded-3xl shadow-2xl overflow-hidden border border-amber-100">

          {/* Header with Yellow Gradient */}
          <div className="bg-gradient-to-r from-amber-500 to-orange-500 px-8 py-10 text-white relative">
            <div className="absolute inset-0 bg-black opacity-10"></div>
            <div className="relative z-10 text-center">
              <h1 className="text-3xl font-bold flex items-center justify-center gap-3">
                <User className="w-9 h-9" />
                My Profile
              </h1>
              <p className="mt-2 text-amber-100">Manage your account details</p>
            </div>
          </div>

          {/* Body */}
          <div className="px-8 py-10 space-y-8">

            {/* Profile Image Section */}
            <div className="flex flex-col items-center">
              <div className="relative group">
                {preview || user.profileImage ? (
                  <img
                    src={preview || `http://localhost:5000/${user.profileImage}`}
                    alt="Profile"
                    className="w-32 h-32 rounded-full object-cover border-4 border-white shadow-lg"
                  />
                ) : (
                  <div className="w-32 h-32 rounded-full bg-gradient-to-br from-amber-400 to-orange-500 text-white flex items-center justify-center text-5xl font-bold shadow-lg border-4 border-white">
                    {user.name.charAt(0).toUpperCase()}
                  </div>
                )}

                {/* Camera Overlay */}
                <label className="absolute inset-0 rounded-full bg-black bg-opacity-40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition cursor-pointer">
                  <Camera className="w-8 h-8 text-white" />
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleImageChange}
                    className="hidden"
                  />
                </label>
              </div>

              <p className="mt-4 text-sm text-gray-500">Click to change photo</p>
            </div>

            {/* Name Edit Section */}
            <div className="space-y-3">
              <label className="block text-sm font-semibold text-gray-700">Your Name</label>
              <div className="flex items-center gap-3">
                {isEditingName ? (
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="flex-1 px-4 py-3 border border-amber-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent transition"
                    autoFocus
                  />
                ) : (
                  <h2 className="text-2xl font-bold text-gray-800">{name}</h2>
                )}

                {isEditingName ? (
                  <button
                    onClick={() => {
                      if (name.trim()) {
                        setIsEditingName(false);
                      }
                    }}
                    className="p-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition"
                  >
                    <Check className="w-5 h-5" />
                  </button>
                ) : (
                  <button
                    onClick={() => setIsEditingName(true)}
                    className="p-2 bg-amber-500 text-white rounded-lg hover:bg-amber-600 transition"
                  >
                    <Edit2 className="w-5 h-5" />
                  </button>
                )}
              </div>
            </div>

            {/* Update Button */}
            <button
              onClick={handleUpdate}
              className="w-full bg-gradient-to-r from-amber-500 to-orange-500 text-white font-semibold py-4 rounded-xl hover:from-amber-600 hover:to-orange-600 transition shadow-lg transform hover:scale-105"
            >
              Update Profile
            </button>

            {/* Back to Home */}
            <button
              onClick={() => navigate("/home")}
              className="w-full flex items-center justify-center gap-2 bg-gray-200 text-gray-700 font-medium py-3 rounded-xl hover:bg-gray-300 transition"
            >
              <ArrowLeft className="w-5 h-5" />
              Back to Home
            </button>
          </div>
        </div>

        {/* Footer Note */}
        <p className="mt-8 text-center text-sm text-gray-600">
          Keep your profile updated for the best experience!
        </p>
      </div>
    </div>
  );
};

export default Profile;
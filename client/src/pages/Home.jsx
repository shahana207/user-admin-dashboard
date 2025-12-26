import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

const Home = () => {
  const navigate = useNavigate();
  const user = useSelector((state) => state.user.user);

  if (!user) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-yellow-50 via-white to-amber-50 flex items-center justify-center">
        <div className="text-2xl font-semibold text-gray-700">Loading...</div>
      </div>
    );
  }

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-yellow-50 via-white to-amber-50 flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md">
        {/* Profile Card */}
        <div className="bg-white rounded-3xl shadow-2xl overflow-hidden border border-yellow-100">
          {/* Yellow Header Wave */}
          <div className="bg-gradient-to-r from-yellow-400 to-amber-500 h-32 relative">
            <svg
              className="absolute bottom-0 w-full"
              viewBox="0 0 1440 320"
              preserveAspectRatio="none"
            >
              <path
                fill="#ffffff"
                d="M0,192L48,197.3C96,203,192,213,288,208C384,203,480,181,576,170.7C672,160,768,160,864,165.3C960,171,1056,181,1152,186.7C1248,192,1344,192,1392,192L1440,192L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"
              />
            </svg>
          </div>

          {/* Profile Content */}
          <div className="relative -mt-20 px-8 pb-10 text-center">
            {/* Profile Image / Avatar */}
            <div className="mx-auto w-32 h-32 rounded-full border-8 border-white shadow-xl overflow-hidden bg-gradient-to-br from-yellow-200 to-amber-300">
              {user.profileImage ? (
                <img
                  src={`http://localhost:5000/${user.profileImage}`}
                  alt="Profile"
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-5xl font-bold text-white">
                  {user.name.charAt(0).toUpperCase()}
                </div>
              )}
            </div>

            {/* User Name */}
            <h2 className="mt-6 text-3xl font-extrabold text-gray-800">
              {user.name}
            </h2>
            <p className="mt-2 text-lg text-gray-600">{user.email}</p>

            {/* Action Buttons */}
            <div className="mt-10 space-y-4">
              <button
                onClick={() => navigate("/profile")}
                className="w-full py-4 px-6 rounded-xl font-bold text-white text-lg bg-gradient-to-r from-yellow-400 to-amber-500 hover:from-yellow-500 hover:to-amber-600 transform hover:scale-105 transition-all duration-300 shadow-xl"
              >
                Go to Profile
              </button>

              <button
                onClick={handleLogout}
                className="w-full py-4 px-6 rounded-xl font-bold text-white text-lg bg-gradient-to-r from-red-500 to-rose-600 hover:from-red-600 hover:to-rose-700 transform hover:scale-105 transition-all duration-300 shadow-xl"
              >
                Logout
              </button>
            </div>

            {/* Welcome Message */}
            <p className="mt-8 text-sm text-gray-500">
              Welcome back! You're logged in successfully.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
import { Link } from "react-router-dom";
import Button from "./Button";
import { useUser } from "../context/UserContext";

const Navbar = () => {
  const { user } = useUser();
const DEFAULT_AVATAR =
  "https://ui-avatars.com/api/?name=User&background=0D8ABC&color=fff";

  return (
    <nav className="bg-gray-800 text-white px-6 py-3 flex justify-between items-center">
      <Link to="/profile" className="font-bold text-lg">
        User Management
      </Link>

      <div className="flex items-center gap-4">
        {user?.profileImage && (
          <img
            src={`http://localhost:5000/${user.profileImage}?t=${Date.now()}`}
            className="w-10 h-10 rounded-full object-cover border"
            alt="profile"
          />
        )}

        <span>{user?.name}</span>

        <Button logout className="bg-red-500 hover:bg-red-600">
          Logout
        </Button>
        <img
  src={
    user?.profileImage
      ? `http://localhost:5000/${user.profileImage}?t=${Date.now()}`
      : DEFAULT_AVATAR
  }
  className="w-10 h-10 rounded-full object-cover border"
  alt="profile"
/>
      </div>
    </nav>
  );
};

export default Navbar;

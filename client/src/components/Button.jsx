// src/components/Button.jsx
import { useNavigate } from "react-router-dom";

const Button = ({ children, onClick, className, logout = false }) => {
  const navigate = useNavigate();

  const handleClick = () => {
    if (logout) {
      localStorage.removeItem("token"); // remove JWT
      navigate("/"); // redirect to login
    } else if (onClick) {
      onClick();
    }
  };

  return (
    <button
      onClick={handleClick}
      className={`bg-blue-500 text-white p-2 rounded hover:bg-blue-600 ${className}`}
    >
      {children}
    </button>
  );
};

export default Button;

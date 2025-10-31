import { NavLink, useNavigate } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";

const Navbar = () => {
  const { token, logout } = useContext(AuthContext);
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user")); // ✅ same key used

  const handleLogout = () => {
    logout();
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  const linkClass = ({ isActive }) =>
    `px-3 py-2 rounded-md font-medium transition ${
      isActive
        ? "bg-white text-amber-700"
        : "text-white hover:bg-amber-500 hover:text-white"
    }`;

  return (
    <nav className="bg-amber-600 shadow-md text-white px-6 py-3 flex justify-between items-center">
      {/* Brand */}
      <NavLink
        to="/"
        className="text-2xl font-bold tracking-wide hover:text-gray-200 transition"
      >
        CareerWave 🌊
      </NavLink>

      {/* Navigation Links */}
      <div className="space-x-2 flex items-center">
        {!token ? (
          <>
            <NavLink to="/" className={linkClass}>
              Home
            </NavLink>
            <NavLink to="/about" className={linkClass}>
              About
            </NavLink>
            <NavLink to="/login" className={linkClass}>
              Login
            </NavLink>
            <NavLink to="/register" className={linkClass}>
              Register
            </NavLink>
          </>
        ) : (
          <>
            {/* Role-based navigation */}
            {user?.role === "employee" || user?.role === "admin" ? (
              <NavLink to="/employee-dashboard" className={linkClass}>
                Employee Dashboard
              </NavLink>
            ) : (
              <NavLink to="/candidate-dashboard" className={linkClass}>
                Candidate Dashboard
              </NavLink>
            )}

            {/* Logout button */}
            <button
              onClick={handleLogout}
              className="ml-3 bg-white text-amber-700 px-4 py-2 rounded-md font-semibold hover:bg-gray-100 transition"
            >
              Logout
            </button>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;

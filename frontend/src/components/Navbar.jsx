import { Link, NavLink } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const linkStyle = ({ isActive }) => ({
  color: isActive ? "var(--text-h)" : "var(--text)",
  fontWeight: isActive ? 600 : 400,
  textDecoration: "none",
  padding: "0.5rem 1rem",
  borderRadius: "6px",
  background: isActive ? "var(--accent-bg)" : "transparent",
});

export default function Navbar() {
  const { user, logout } = useAuth();

  return (
    <nav className="navbar">
      <Link to="/" className="navbar-brand">
        Education Portal
      </Link>
      <div className="navbar-links">
        <NavLink to="/" style={linkStyle} end>
          Home
        </NavLink>
        <NavLink to="/courses" style={linkStyle}>
          Courses
        </NavLink>
        <NavLink to="/contact" style={linkStyle}>
          Contact
        </NavLink>
        {user ? (
          <>
            {user.role === "student" && (
              <NavLink to="/student" style={linkStyle}>
                Dashboard
              </NavLink>
            )}
            {user.role === "teacher" && (
              <NavLink to="/teacher" style={linkStyle}>
                Dashboard
              </NavLink>
            )}
            {user.role === "admin" && (
              <NavLink to="/admin" style={linkStyle}>
                Dashboard
              </NavLink>
            )}
            <span className="navbar-user">Hi, {user.name}</span>
            <button type="button" className="btn btn-outline" onClick={logout}>
              Logout
            </button>
          </>
        ) : (
          <NavLink to="/login" style={linkStyle}>
            Login
          </NavLink>
        )}
      </div>
    </nav>
  );
}

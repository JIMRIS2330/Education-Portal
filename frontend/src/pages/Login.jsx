import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { api } from "../api";

const DEMO_HINTS = [
  { role: "student", email: "student@demo.com" },
  { role: "teacher", email: "teacher@demo.com" },
  { role: "admin", email: "admin@demo.com" },
];

export default function Login() {
  const [role, setRole] = useState("student");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const user = await api.login(email, password);
      if (user.role !== role) {
        setError(`This account is a ${user.role}, not a ${role}.`);
        setLoading(false);
        return;
      }
      login(user);
      if (user.role === "student") navigate("/student");
      else if (user.role === "teacher") navigate("/teacher");
      else navigate("/admin");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  function fillDemo(selectedRole) {
    const hint = DEMO_HINTS.find((d) => d.role === selectedRole);
    setRole(selectedRole);
    setEmail(hint.email);
    setPassword("demo123");
  }

  return (
    <div className="page">
      <h1>Login</h1>
      <p className="page-subtitle">Sign in as a student, teacher, or admin.</p>

      <div className="role-tabs">
        {["student", "teacher", "admin"].map((r) => (
          <button
            key={r}
            type="button"
            className={`role-tab ${role === r ? "active" : ""}`}
            onClick={() => fillDemo(r)}
          >
            {r.charAt(0).toUpperCase() + r.slice(1)}
          </button>
        ))}
      </div>

      <form className="card form-card" onSubmit={handleSubmit}>
        <label>
          Email
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </label>
        <label>
          Password
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </label>
        {error && <p className="error">{error}</p>}
        <button type="submit" className="btn btn-primary" disabled={loading}>
          {loading ? "Logging in..." : "Login"}
        </button>
      </form>

      <p className="muted demo-hint">
        Demo accounts — password for all: <code>demo123</code>
      </p>
    </div>
  );
}

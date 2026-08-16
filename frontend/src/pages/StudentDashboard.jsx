import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { api } from "../api";

export default function StudentDashboard() {
  const { user } = useAuth();
  const [data, setData] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    api
      .studentDashboard(user.id)
      .then(setData)
      .catch((e) => setError(e.message));
  }, [user.id]);

  return (
    <div className="page">
      <h1>Student Dashboard</h1>
      <p className="page-subtitle">Welcome back, {user.name}!</p>

      {error && <p className="error">{error}</p>}

      {data && (
        <>
          <section className="stats-row">
            <div className="stat-card">
              <strong>{data.courses.length}</strong>
              <span>Enrolled Courses</span>
            </div>
            <div className="stat-card">
              <strong>{data.assignments.length}</strong>
              <span>Pending Assignments</span>
            </div>
          </section>

          <h2>My Courses</h2>
          <div className="card-grid">
            {data.courses.map((c) => (
              <div className="card" key={c.name}>
                <h3>{c.name}</h3>
                <p>Attendance: {c.attendance}%</p>
                <p>Grade: <strong>{c.grade}</strong></p>
              </div>
            ))}
          </div>

          <h2>Pending Assignments</h2>
          <ul className="list-card">
            {data.assignments.map((a) => (
              <li key={a.title}>
                <strong>{a.title}</strong>
                <span className="muted">{a.course} — due {a.due}</span>
              </li>
            ))}
          </ul>

          <Link to="/recommendations" className="btn btn-primary">
            View AI Recommendations →
          </Link>
        </>
      )}
    </div>
  );
}

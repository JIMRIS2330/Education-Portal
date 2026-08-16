import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";
import { api } from "../api";

export default function AdminDashboard() {
  const { user } = useAuth();
  const [data, setData] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    api
      .adminAnalytics()
      .then(setData)
      .catch((e) => setError(e.message));
  }, []);

  return (
    <div className="page">
      <h1>Admin Dashboard</h1>
      <p className="page-subtitle">Welcome, {user.name}!</p>

      {error && <p className="error">{error}</p>}

      {data && (
        <>
          <section className="stats-row">
            <div className="stat-card">
              <strong>{data.total_students}</strong>
              <span>Students</span>
            </div>
            <div className="stat-card">
              <strong>{data.total_teachers}</strong>
              <span>Teachers</span>
            </div>
            <div className="stat-card">
              <strong>{data.total_courses}</strong>
              <span>Courses</span>
            </div>
            <div className="stat-card">
              <strong>{data.at_risk_students}</strong>
              <span>At-Risk</span>
            </div>
            <div className="stat-card">
              <strong>{data.average_attendance}%</strong>
              <span>Avg Attendance</span>
            </div>
          </section>

          <div className="card">
            <h3>Platform Overview</h3>
            <p>
              Monitor students, teachers, courses, and AI-generated at-risk alerts
              from a single admin view.
            </p>
          </div>
        </>
      )}
    </div>
  );
}

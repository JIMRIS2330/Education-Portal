import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";
import { api } from "../api";

export default function TeacherDashboard() {
  const { user } = useAuth();
  const [data, setData] = useState(null);
  const [attendance, setAttendance] = useState({});
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    api
      .teacherDashboard(user.id)
      .then((res) => {
        setData(res);
        const initial = {};
        res.students.forEach((s) => {
          initial[s] = true;
        });
        setAttendance(initial);
      })
      .catch((e) => setError(e.message));
  }, [user.id]);

  function toggleStudent(name) {
    setAttendance((prev) => ({ ...prev, [name]: !prev[name] }));
    setSaved(false);
  }

  function saveAttendance() {
    setSaved(true);
  }

  return (
    <div className="page">
      <h1>Teacher Dashboard</h1>
      <p className="page-subtitle">Welcome, {user.name}!</p>

      {error && <p className="error">{error}</p>}

      {data && (
        <>
          <h2>My Courses</h2>
          <ul className="list-card">
            {data.courses.map((c) => (
              <li key={c}>{c}</li>
            ))}
          </ul>

          <h2>Class Roster — Data Structures</h2>
          <div className="card">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Student</th>
                  <th>Present Today</th>
                </tr>
              </thead>
              <tbody>
                {data.students.map((s) => (
                  <tr key={s}>
                    <td>{s}</td>
                    <td>
                      <input
                        type="checkbox"
                        checked={attendance[s] ?? false}
                        onChange={() => toggleStudent(s)}
                      />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            <button type="button" className="btn btn-primary" onClick={saveAttendance}>
              Save Attendance
            </button>
            {saved && <p className="success-text">Attendance saved!</p>}
          </div>

          <h2>At-Risk Students</h2>
          <div className="card-grid">
            {data.at_risk.map((s) => (
              <div className="card warning-card" key={s.name}>
                <strong>{s.name}</strong>
                <p className="muted">{s.reason}</p>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}

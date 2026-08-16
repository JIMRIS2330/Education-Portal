import { useEffect, useState } from "react";
import { api } from "../api";

export default function Courses() {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    api
      .getCourses()
      .then(setCourses)
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="page">
      <h1>Courses</h1>
      <p className="page-subtitle">Browse available courses and enroll.</p>

      {loading && <p className="muted">Loading courses...</p>}
      {error && <p className="error">{error}. Make sure the backend is running on port 8000.</p>}

      <div className="card-grid">
        {courses.map((c) => (
          <div className="card" key={c.id}>
            <h3>{c.title}</h3>
            <p className="muted">Teacher: {c.teacher}</p>
            <p>{c.description}</p>
            <p className="badge">{c.seats} seats available</p>
          </div>
        ))}
      </div>
    </div>
  );
}

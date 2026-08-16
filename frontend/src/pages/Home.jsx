import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div className="page">
      <section className="hero-section">
        <h1>Education Management Portal</h1>
        <p className="hero-subtitle">
          A unified platform for students, teachers, and administrators with
          AI-driven academic insights and personalized learning support.
        </p>
        <div className="hero-actions">
          <Link to="/courses" className="btn btn-primary">
            Browse Courses
          </Link>
          <Link to="/login" className="btn btn-outline">
            Login
          </Link>
        </div>
      </section>

      <section className="feature-grid">
        <div className="card">
          <h3>For Students</h3>
          <p>Browse courses, track grades, and get AI recommendations.</p>
        </div>
        <div className="card">
          <h3>For Teachers</h3>
          <p>Manage classes, record attendance, and monitor performance.</p>
        </div>
        <div className="card">
          <h3>AI Insights</h3>
          <p>Identify weak subjects and get personalized study advice.</p>
        </div>
      </section>
    </div>
  );
}

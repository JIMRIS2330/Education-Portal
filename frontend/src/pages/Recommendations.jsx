import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";
import { api } from "../api";

function riskColor(score) {
  if (score > 70) return "var(--danger)";
  if (score > 40) return "var(--warning)";
  return "var(--success)";
}

export default function Recommendations() {
  const { user } = useAuth();
  const [data, setData] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    api
      .aiRecommendations(user.id)
      .then(setData)
      .catch((e) => setError(e.message));
  }, [user.id]);

  return (
    <div className="page">
      <h1>AI Recommendations</h1>
      <p className="page-subtitle">Personalized insights for {user.name}</p>

      {error && <p className="error">{error}</p>}

      {data && (
        <>
          <div
            className="card risk-card"
            style={{ borderColor: riskColor(data.risk_score) }}
          >
            <strong>Risk Level: {data.risk_level}</strong>
            <span>Score: {data.risk_score}/100</span>
          </div>

          <h2>Performance Breakdown</h2>
          <div className="card">
            {Object.entries(data.breakdown).map(([key, value]) => (
              <div className="bar-row" key={key}>
                <span className="bar-label">{key}</span>
                <div className="bar-track">
                  <div className="bar-fill" style={{ width: `${value}%` }} />
                </div>
                <span>{value}%</span>
              </div>
            ))}
          </div>

          <h2>Weak Subjects</h2>
          <div className="tag-row">
            {data.weak_subjects.map((s) => (
              <span className="tag" key={s}>
                {s}
              </span>
            ))}
          </div>

          <h2>Recommendations</h2>
          <ul className="list-card">
            {data.recommendations.map((r) => (
              <li key={r}>{r}</li>
            ))}
          </ul>
        </>
      )}
    </div>
  );
}

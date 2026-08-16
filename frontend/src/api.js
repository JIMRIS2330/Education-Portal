const API = import.meta.env.VITE_API_URL || "http://localhost:8000";

async function request(path, options = {}) {
  const res = await fetch(`${API}${path}`, {
    headers: { "Content-Type": "application/json", ...options.headers },
    ...options,
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.detail || res.statusText);
  }
  return res.json();
}

export const api = {
  getCourses: () => request("/api/courses"),
  login: (email, password) =>
    request("/api/auth/login", {
      method: "POST",
      body: JSON.stringify({ email, password }),
    }),
  studentDashboard: (id) => request(`/api/students/${id}/dashboard`),
  teacherDashboard: (id) => request(`/api/teachers/${id}/dashboard`),
  adminAnalytics: () => request("/api/admin/analytics"),
  aiRecommendations: (id) => request(`/api/ai/recommendations/${id}`),
  sendContact: (body) =>
    request("/api/contact", { method: "POST", body: JSON.stringify(body) }),
};

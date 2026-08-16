# Education Management Portal

Web platform for students, teachers, and admins with AI academic recommendations.

## Quick Start

### Backend

```powershell
cd backend
python -m venv .venv
.venv\Scripts\activate
pip install -r requirements.txt
uvicorn app.main:app --reload --port 8000
```

API docs: http://localhost:8000/docs

### Frontend

```powershell
cd frontend
npm install
npm run dev
```

Open http://localhost:5173

## Demo Login Accounts

| Role | Email | Password |
|------|-------|----------|
| Student | student@demo.com | demo123 |
| Teacher | teacher@demo.com | demo123 |
| Admin | admin@demo.com | demo123 |

## Features

- **Home, Courses, Contact** — public pages with navigation
- **Login** — role-based auth (student / teacher / admin)
- **Student Dashboard** — courses, assignments, AI link
- **Teacher Dashboard** — roster, attendance, at-risk students
- **Admin Dashboard** — platform analytics
- **AI Recommendations** — risk score, weak subjects, study advice

## Project Structure

```
education-portal/
├── backend/app/main.py    # FastAPI server
└── frontend/src/
    ├── pages/             # Home, Courses, Login, dashboards
    ├── components/        # Navbar, ProtectedRoute
    └── context/           # AuthContext
```

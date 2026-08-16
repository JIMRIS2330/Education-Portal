from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

from sqlalchemy.orm import Session
from .database import get_db
from .models.models import User, Course, Enrollment, Assignment, TeacherCourse, RosterStudent, AtRiskStudent, AIRecommendation
from fastapi import Depends

app = FastAPI(title="Education Management Portal")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

COURSES = [
    {
        "id": 1,
        "title": "Data Structures",
        "teacher": "Dr. Sharma",
        "seats": 40,
        "description": "Arrays, linked lists, trees, graphs, and algorithms.",
    },
    {
        "id": 2,
        "title": "Web Development",
        "teacher": "Prof. Mehta",
        "seats": 35,
        "description": "HTML, CSS, JavaScript, React, and REST APIs.",
    },
    {
        "id": 3,
        "title": "Machine Learning",
        "teacher": "Dr. Patel",
        "seats": 30,
        "description": "Supervised learning, neural networks, and model evaluation.",
    },
]

USERS = {
    "student@demo.com": {
        "id": "S001",
        "email": "student@demo.com",
        "password": "demo123",
        "role": "student",
        "name": "Ravi Kumar",
    },
    "teacher@demo.com": {
        "id": "T001",
        "email": "teacher@demo.com",
        "password": "demo123",
        "role": "teacher",
        "name": "Dr. Sharma",
    },
    "admin@demo.com": {
        "id": "A001",
        "email": "admin@demo.com",
        "password": "demo123",
        "role": "admin",
        "name": "Admin User",
    },
}

STUDENT_DATA = {
    "S001": {
        "courses": [
            {"name": "Data Structures", "attendance": 85, "grade": "B+"},
            {"name": "Web Development", "attendance": 92, "grade": "A"},
            {"name": "Machine Learning", "attendance": 78, "grade": "B"},
        ],
        "assignments": [
            {"title": "Assignment 3 — Binary Trees", "course": "Data Structures", "due": "Friday"},
            {"title": "Project Submission — Portfolio Site", "course": "Web Development", "due": "Monday"},
        ],
    }
}

TEACHER_DATA = {
    "T001": {
        "courses": ["Data Structures", "Algorithms"],
        "students": ["Ravi Kumar", "Priya Singh", "Amit Verma", "Sneha Reddy"],
        "at_risk": [
            {"name": "Ravi Kumar", "reason": "Low assignment scores in Mathematics"},
        ],
    }
}

AI_DATA = {
    "S001": {
        "risk_score": 62,
        "risk_level": "Medium",
        "weak_subjects": ["Mathematics", "Physics"],
        "breakdown": {"attendance": 78, "assignments": 55, "exams": 62},
        "recommendations": [
            "Revise Calculus — your assignment average is 45%",
            "Attend extra Physics lab sessions this week",
            "Complete 2 pending assignments before Friday",
            "Your attendance is good — keep it above 80%",
        ],
    }
}


class LoginRequest(BaseModel):
    email: str
    password: str


class ContactRequest(BaseModel):
    name: str
    email: str
    message: str


@app.get("/health")
def health():
    return {"status": "ok"}


@app.get("/api/courses")
def get_courses(db: Session = Depends(get_db)):
    courses = db.query(Course).all()
    return [
        {
            "id": c.id,
            "title": c.title,
            "teacher": c.teacher,
            "seats": c.seats,
            "description": c.description,
        }
        for c in courses
    ]

@app.post("/api/auth/login")
def login(body: LoginRequest, db: Session = Depends(get_db)):
    user = db.query(User).filter(User.email == body.email).first()
    if not user or user.password != body.password:
        raise HTTPException(status_code=401, detail="Invalid email or password")
    return {"id": user.id, "email": user.email, "role": user.role, "name": user.name}


@app.get("/api/students/{student_id}/dashboard")
def student_dashboard(student_id: str, db: Session = Depends(get_db)):
    enrollments = db.query(Enrollment).filter(Enrollment.student_id == student_id).all()
    assignments = db.query(Assignment).filter(Assignment.student_id == student_id).all()
    if not enrollments:
        raise HTTPException(status_code=404, detail="Student not found")
    return {
        "courses": [{"name": e.course_name, "attendance": e.attendance, "grade": e.grade} for e in enrollments],
        "assignments": [{"title": a.title, "course": a.course_name, "due": a.due} for a in assignments],
    }


@app.get("/api/teachers/{teacher_id}/dashboard")
def teacher_dashboard(teacher_id: str, db: Session = Depends(get_db)):
    courses = db.query(TeacherCourse).filter(TeacherCourse.teacher_id == teacher_id).all()
    roster = db.query(RosterStudent).filter(RosterStudent.teacher_id == teacher_id).all()
    at_risk = db.query(AtRiskStudent).filter(AtRiskStudent.teacher_id == teacher_id).all()
    if not courses:
        raise HTTPException(status_code=404, detail="Teacher not found")
    return {
        "courses": [c.course_name for c in courses],
        "students": [r.student_name for r in roster],
        "at_risk": [{"name": s.student_name, "reason": s.reason} for s in at_risk],
    }
@app.get("/api/admin/analytics")
def admin_analytics(db: Session = Depends(get_db)):
    total_students = db.query(User).filter(User.role == "student").count()
    total_teachers = db.query(User).filter(User.role == "teacher").count()
    total_courses = db.query(Course).count()
    at_risk_students = db.query(AtRiskStudent).count()

    attendances = [e.attendance for e in db.query(Enrollment).all()]
    average_attendance = round(sum(attendances) / len(attendances)) if attendances else 0

    return {
        "total_students": total_students,
        "total_teachers": total_teachers,
        "total_courses": total_courses,
        "at_risk_students": at_risk_students,
        "average_attendance": average_attendance,
    }

@app.get("/api/ai/recommendations/{student_id}")
def ai_recommendations(student_id: str, db: Session = Depends(get_db)):
    rec = db.query(AIRecommendation).filter(AIRecommendation.student_id == student_id).first()
    if not rec:
        raise HTTPException(status_code=404, detail="Recommendations not found")
    return {
        "student_id": student_id,
        "risk_score": rec.risk_score,
        "risk_level": rec.risk_level,
        "weak_subjects": rec.weak_subjects.split(","),
        "breakdown": {
            "attendance": rec.attendance_pct,
            "assignments": rec.assignments_pct,
            "exams": rec.exams_pct,
        },
        "recommendations": rec.recommendations.split("||"),
    }


@app.post("/api/contact")
def contact(body: ContactRequest):
    return {"status": "received", "message": f"Thank you, {body.name}! We will reply soon."}



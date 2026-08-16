from .database import Base, engine, SessionLocal
from .models.models import User, Course, Enrollment, Assignment, TeacherCourse, RosterStudent, AtRiskStudent, AIRecommendation

Base.metadata.create_all(bind=engine)

db = SessionLocal()

if db.query(User).count() == 0:
    demo_users = [
    User(id="S001", email="student@demo.com", password="demo123", role="student", name="Ravi Kumar"),
    User(id="T001", email="teacher@demo.com", password="demo123", role="teacher", name="Dr. Sharma"),
    User(id="A001", email="admin@demo.com", password="demo123", role="admin", name="Admin User"),
]
    db.add_all(demo_users)

if db.query(Course).count() == 0:
    demo_courses = [
        Course(title="Data Structures", teacher="Dr. Sharma", seats=40, description="Arrays, linked lists, trees, graphs, and algorithms."),
        Course(title="Web Development", teacher="Prof. Mehta", seats=35, description="HTML, CSS, JavaScript, React, and REST APIs."),
        Course(title="Machine Learning", teacher="Dr. Patel", seats=30, description="Supervised learning, neural networks, and model evaluation."),
    ]
    db.add_all(demo_courses)
if db.query(Enrollment).count() == 0:
    demo_enrollments = [
        Enrollment(student_id="S001", course_name="Data Structures", attendance=85, grade="B+"),
        Enrollment(student_id="S001", course_name="Web Development", attendance=92, grade="A"),
        Enrollment(student_id="S001", course_name="Machine Learning", attendance=78, grade="B"),
    ]
    db.add_all(demo_enrollments)

if db.query(Assignment).count() == 0:
    demo_assignments = [
        Assignment(student_id="S001", title="Assignment 3 — Binary Trees", course_name="Data Structures", due="Friday"),
        Assignment(student_id="S001", title="Project Submission — Portfolio Site", course_name="Web Development", due="Monday"),
    ]
    db.add_all(demo_assignments)

if db.query(TeacherCourse).count() == 0:
    demo_teacher_courses = [
        TeacherCourse(teacher_id="T001", course_name="Data Structures"),
        TeacherCourse(teacher_id="T001", course_name="Algorithms"),
    ]
    db.add_all(demo_teacher_courses)

if db.query(RosterStudent).count() == 0:
    demo_roster = [
        RosterStudent(teacher_id="T001", student_name="Ravi Kumar", present=1),
        RosterStudent(teacher_id="T001", student_name="Priya Singh", present=1),
        RosterStudent(teacher_id="T001", student_name="Amit Verma", present=1),
        RosterStudent(teacher_id="T001", student_name="Sneha Reddy", present=1),
    ]
    db.add_all(demo_roster)

if db.query(AtRiskStudent).count() == 0:
    demo_at_risk = [
        AtRiskStudent(teacher_id="T001", student_name="Ravi Kumar", reason="Low assignment scores in Mathematics"),
    ]
    db.add_all(demo_at_risk)

if db.query(AIRecommendation).count() == 0:
    demo_ai = AIRecommendation(
        student_id="S001",
        risk_score=62,
        risk_level="Medium",
        weak_subjects="Mathematics,Physics",
        attendance_pct=78,
        assignments_pct=55,
        exams_pct=62,
        recommendations="Revise Calculus — your assignment average is 45%||Attend extra Physics lab sessions this week||Complete 2 pending assignments before Friday||Your attendance is good — keep it above 80%",
    )
    db.add(demo_ai)
    
db.commit()
db.close()

print("Database created and seeded successfully!")
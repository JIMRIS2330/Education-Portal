from sqlalchemy import Column, Integer, String, Float
from ..database import Base

class User(Base):
    __tablename__ = "users"

    id = Column(String, primary_key=True, index=True)
    email = Column(String, unique=True, index=True)
    password = Column(String)
    role = Column(String)  # student | teacher | admin
    name = Column(String)

class Course(Base):
    __tablename__ = "courses"

    id = Column(Integer, primary_key=True, index=True)
    title = Column(String)
    teacher = Column(String)
    seats = Column(Integer)
    description = Column(String)
from sqlalchemy import ForeignKey

class Enrollment(Base):
    __tablename__ = "enrollments"

    id = Column(Integer, primary_key=True, index=True)
    student_id = Column(String, ForeignKey("users.id"))
    course_name = Column(String)
    attendance = Column(Integer)
    grade = Column(String)

class Assignment(Base):
    __tablename__ = "assignments"

    id = Column(Integer, primary_key=True, index=True)
    student_id = Column(String, ForeignKey("users.id"))
    title = Column(String)
    course_name = Column(String)
    due = Column(String)

class TeacherCourse(Base):
    __tablename__ = "teacher_courses"

    id = Column(Integer, primary_key=True, index=True)
    teacher_id = Column(String, ForeignKey("users.id"))
    course_name = Column(String)

class RosterStudent(Base):
    __tablename__ = "roster_students"

    id = Column(Integer, primary_key=True, index=True)
    teacher_id = Column(String, ForeignKey("users.id"))
    student_name = Column(String)
    present = Column(Integer)  # 1 = present, 0 = absent

class AtRiskStudent(Base):
    __tablename__ = "at_risk_students"

    id = Column(Integer, primary_key=True, index=True)
    teacher_id = Column(String, ForeignKey("users.id"))
    student_name = Column(String)
    reason = Column(String)

class AIRecommendation(Base):
    __tablename__ = "ai_recommendations"

    id = Column(Integer, primary_key=True, index=True)
    student_id = Column(String, ForeignKey("users.id"))
    risk_score = Column(Integer)
    risk_level = Column(String)
    weak_subjects = Column(String)   
    attendance_pct = Column(Integer)
    assignments_pct = Column(Integer)
    exams_pct = Column(Integer)
    recommendations = Column(String)  
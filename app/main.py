from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def home():
    return {"message": "API is working!"}

@app.get("/api/courses")
def get_courses():
    return [
        {"id": 1, "title": "Data Structures", "seats": 30},
        {"id": 2, "title": "Mathematics", "seats": 40},
    ]

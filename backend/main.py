from fastapi import FastAPI
from pydantic import BaseModel
from fastapi.middleware.cors import CORSMiddleware
import bcrypt
from database import users_collection, student_collection

app = FastAPI()

# Allow React frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# -----------------------------
# Request Models
# -----------------------------

class UserLogin(BaseModel):
    email: str
    password: str


class RegisterUser(BaseModel):
    name: str
    address: str
    email: str
    password: str


from typing import List

class Student(BaseModel):
    student_name: str
    roll_no: str
    father_name: str
    dob: str
    mobile: str
    email: str
    gender: str
    department: str
    course: str
    subjects: list
    address: str

# -----------------------------
# REGISTER API
# -----------------------------

@app.post("/register")
def register(user: RegisterUser):

    existing_user = users_collection.find_one({"email": user.email})

    if existing_user:
        return {
            "success": False,
            "message": "Email already registered"
        }

    hashed_password = bcrypt.hashpw(
        user.password.encode("utf-8"),
        bcrypt.gensalt()
    ).decode("utf-8")

    users_collection.insert_one({
        "name": user.name,
        "address": user.address,
        "email": user.email,
        "password": hashed_password
    })

    return {
        "success": True,
        "message": "Registration Successful"
    }


# -----------------------------
# LOGIN API
# -----------------------------

@app.post("/login")
def login(user: UserLogin):

    db_user = users_collection.find_one({
        "email": user.email
    })

    if not db_user:
        return {
            "success": False,
            "message": "Invalid Email"
        }

    password_match = bcrypt.checkpw(
        user.password.encode("utf-8"),
        db_user["password"].encode("utf-8")
    )

    if not password_match:
        return {
            "success": False,
            "message": "Wrong Password"
        }

    return {
    "success": True,
    "message": "Login Successful",
    "email": db_user["email"]
}
    


# -----------------------------
# STUDENT FORM API
# -----------------------------

@app.get("/students")
def get_students():

    students = []

    all_students = student_collection.find()

    for student in all_students:
        students.append({
            "id": str(student["_id"]),
            "student_name": student.get("student_name", ""),
            "roll_no": student.get("roll_no", ""),
            "father_name": student.get("father_name", ""),
            "dob": student.get("dob", ""),
            "mobile": student.get("mobile", ""),
            "email": student.get("email", ""),
            "gender": student.get("gender", ""),
            "department": student.get("department", ""),
            "course": student.get("course", ""),
            "subjects": student.get("subjects", []),
            "address": student.get("address", "")
        })

    return {
        "success": True,
        "students": students
    }


# -----------------------------
# GET ALL STUDENTS
# -----------------------------

@app.post("/add-student")
def add_student(student: Student):

    print("EMAIL RECEIVED:", student.email)

    student_collection.insert_one({
        "student_name": student.student_name,
        "roll_no": student.roll_no,
        "father_name": student.father_name,
        "dob": student.dob,
        "mobile": student.mobile,
        "email": student.email,
        "gender": student.gender,
        "department": student.department,
        "course": student.course,
        "subjects": student.subjects,
        "address": student.address
    })

    return {
        "success": True,
        "message": "Student Data Stored Successfully"
    }
print("MAIN FILE LOADED")
from flask import Blueprint, jsonify, request
from flask_jwt_extended import jwt_required

from ..auth_utils import current_user, role_required
from ..extensions import db
from ..models import AttendanceRecord, Course, GradeRecord, StudentProfile, User

resources_bp = Blueprint("resources", __name__)


@resources_bp.get("/students")
@role_required("Admin")
def get_students():
    return jsonify([student.to_dict() for student in StudentProfile.query.order_by(StudentProfile.id.desc()).all()])


@resources_bp.post("/students")
@role_required("Admin")
def create_student():
    data = request.get_json() or {}
    required = ["fullName", "email", "program", "year"]
    missing = [field for field in required if not str(data.get(field, "")).strip()]
    if missing:
        return jsonify({"message": f"Missing required fields: {', '.join(missing)}"}), 400

    email = data["email"].strip().lower()
    if User.query.filter_by(email=email).first():
        return jsonify({"message": "A user with this email already exists."}), 409

    user = User(name=data["fullName"].strip(), email=email, role="Student")
    user.set_password(data.get("temporaryPassword", "student123"))
    db.session.add(user)
    db.session.flush()

    profile = StudentProfile(
        user_id=user.id,
        program=data["program"].strip(),
        year=str(data["year"]),
        status=data.get("status", "Active"),
    )
    db.session.add(profile)
    db.session.commit()
    return jsonify(profile.to_dict()), 201


@resources_bp.get("/courses")
@jwt_required()
def get_courses():
    return jsonify([course.to_dict() for course in Course.query.order_by(Course.id.desc()).all()])


@resources_bp.post("/courses")
@role_required("Admin", "Instructor")
def create_course():
    data = request.get_json() or {}
    required = ["code", "title", "instructor", "creditUnits"]
    missing = [field for field in required if not str(data.get(field, "")).strip()]
    if missing:
        return jsonify({"message": f"Missing required fields: {', '.join(missing)}"}), 400

    course = Course(
        code=data["code"].strip(),
        title=data["title"].strip(),
        instructor=data["instructor"].strip(),
        credit_units=int(data["creditUnits"]),
        enrollment=int(data.get("enrollment", 0)),
    )
    db.session.add(course)
    db.session.commit()
    return jsonify(course.to_dict()), 201


@resources_bp.get("/attendance")
@jwt_required()
def get_attendance():
    user = current_user()
    query = AttendanceRecord.query.order_by(AttendanceRecord.id.desc())
    if user.role == "Student":
        query = query.join(StudentProfile).filter(StudentProfile.user_id == user.id)
    return jsonify([record.to_dict() for record in query.all()])


@resources_bp.patch("/attendance/<record_id>")
@role_required("Admin", "Instructor")
def update_attendance(record_id):
    numeric_id = int(record_id.split("-")[-1])
    record = AttendanceRecord.query.get_or_404(numeric_id)
    data = request.get_json() or {}
    record.sessions_held = int(data.get("sessionsHeld", record.sessions_held))
    record.present = int(data.get("present", record.present))
    db.session.commit()
    return jsonify(record.to_dict())


@resources_bp.get("/grades")
@jwt_required()
def get_grades():
    user = current_user()
    query = GradeRecord.query.order_by(GradeRecord.id.desc())
    if user.role == "Student":
        query = query.join(StudentProfile).filter(StudentProfile.user_id == user.id)
    return jsonify([record.to_dict() for record in query.all()])


@resources_bp.patch("/grades/<record_id>")
@role_required("Admin", "Instructor")
def update_grade(record_id):
    numeric_id = int(record_id.split("-")[-1])
    record = GradeRecord.query.get_or_404(numeric_id)
    data = request.get_json() or {}
    record.score = int(data.get("score", record.score))
    record.grade = str(data.get("grade", record.grade))
    record.remark = str(data.get("remark", record.remark))
    db.session.commit()
    return jsonify(record.to_dict())

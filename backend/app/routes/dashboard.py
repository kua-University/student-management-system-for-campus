from flask import Blueprint, jsonify
from flask_jwt_extended import jwt_required

from ..auth_utils import current_user
from ..models import AttendanceRecord, Course, GradeRecord, StudentProfile

dashboard_bp = Blueprint("dashboard", __name__)


def dashboard_payload(user):
    if user.role == "Admin":
        return {
            "heading": "Lead the Smart Campus School of Computing from one coordinated dashboard.",
            "description": "Track registrations, teaching operations, and student performance with live backend data.",
            "stats": [
                {"label": "Computing students", "value": str(StudentProfile.query.count()), "detail": "Active student records"},
                {"label": "Active modules", "value": str(Course.query.count()), "detail": "School of Computing offerings"},
                {"label": "Attendance", "value": str(AttendanceRecord.query.count()), "detail": "Attendance records captured"},
                {"label": "Grades", "value": str(GradeRecord.query.count()), "detail": "Published grade entries"},
            ],
        }
    if user.role == "Instructor":
        return {
            "heading": "Run your computing courses with cleaner grading, attendance, and communication tools.",
            "description": "Manage School of Computing modules, attendance, and assessment updates from live API data.",
            "stats": [
                {"label": "Assigned modules", "value": str(Course.query.count()), "detail": "Computing courses available"},
                {"label": "Attendance", "value": str(AttendanceRecord.query.count()), "detail": "Attendance records available"},
                {"label": "Grades", "value": str(GradeRecord.query.count()), "detail": "Grade records available"},
                {"label": "Students", "value": str(StudentProfile.query.count()), "detail": "Students in the portal"},
            ],
        }

    student_profile = user.student_profile
    student_grades = GradeRecord.query.filter_by(student_id=student_profile.id).all() if student_profile else []
    student_attendance = AttendanceRecord.query.filter_by(student_id=student_profile.id).all() if student_profile else []
    return {
        "heading": "Follow your computing courses, grades, and campus updates from one student-friendly space.",
        "description": "See only your own School of Computing records, powered by the backend database.",
        "stats": [
            {"label": "Registered modules", "value": str(len({record.course_id for record in student_grades})), "detail": "Courses with grade records"},
            {"label": "Published grades", "value": str(len(student_grades)), "detail": "Published grade items"},
            {"label": "Attendance", "value": str(len(student_attendance)), "detail": "Attendance records visible"},
            {"label": "Status", "value": student_profile.status if student_profile else "N/A", "detail": "Current student status"},
        ],
    }


@dashboard_bp.get("")
@jwt_required()
def get_dashboard():
    user = current_user()
    return jsonify(dashboard_payload(user))

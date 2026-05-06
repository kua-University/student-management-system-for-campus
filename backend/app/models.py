from werkzeug.security import check_password_hash, generate_password_hash

from .extensions import db


class User(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    name = db.Column(db.String(120), nullable=False)
    email = db.Column(db.String(120), unique=True, nullable=False, index=True)
    password_hash = db.Column(db.String(255), nullable=False)
    role = db.Column(db.String(20), nullable=False, index=True)

    student_profile = db.relationship("StudentProfile", back_populates="user", uselist=False)

    def set_password(self, password):
        self.password_hash = generate_password_hash(password)

    def check_password(self, password):
        return check_password_hash(self.password_hash, password)

    def to_dict(self):
        return {
            "id": f"usr-{self.id:03d}",
            "name": self.name,
            "email": self.email,
            "role": self.role,
        }


class StudentProfile(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    user_id = db.Column(db.Integer, db.ForeignKey("user.id"), unique=True, nullable=False)
    program = db.Column(db.String(120), nullable=False)
    year = db.Column(db.String(10), nullable=False)
    status = db.Column(db.String(20), nullable=False, default="Active")

    user = db.relationship("User", back_populates="student_profile")
    attendance_records = db.relationship("AttendanceRecord", back_populates="student")
    grade_records = db.relationship("GradeRecord", back_populates="student")

    def to_dict(self):
        return {
            "id": f"stu-{self.id:03d}",
            "fullName": self.user.name,
            "email": self.user.email,
            "program": self.program,
            "year": self.year,
            "status": self.status,
        }


class Course(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    code = db.Column(db.String(20), unique=True, nullable=False)
    title = db.Column(db.String(120), nullable=False)
    instructor = db.Column(db.String(120), nullable=False)
    credit_units = db.Column(db.Integer, nullable=False)
    enrollment = db.Column(db.Integer, nullable=False, default=0)

    attendance_records = db.relationship("AttendanceRecord", back_populates="course")
    grade_records = db.relationship("GradeRecord", back_populates="course")

    def to_dict(self):
        return {
            "id": f"crs-{self.id:03d}",
            "code": self.code,
            "title": self.title,
            "instructor": self.instructor,
            "creditUnits": str(self.credit_units),
            "enrollment": self.enrollment,
        }


class AttendanceRecord(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    student_id = db.Column(db.Integer, db.ForeignKey("student_profile.id"), nullable=False)
    course_id = db.Column(db.Integer, db.ForeignKey("course.id"), nullable=False)
    sessions_held = db.Column(db.Integer, nullable=False)
    present = db.Column(db.Integer, nullable=False)

    student = db.relationship("StudentProfile", back_populates="attendance_records")
    course = db.relationship("Course", back_populates="attendance_records")

    def to_dict(self):
        rate = "0%" if self.sessions_held == 0 else f"{round((self.present / self.sessions_held) * 100)}%"
        return {
            "id": f"att-{self.id:03d}",
            "student": self.student.user.name,
            "studentEmail": self.student.user.email,
            "course": self.course.code,
            "sessionsHeld": self.sessions_held,
            "present": self.present,
            "rate": rate,
        }


class GradeRecord(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    student_id = db.Column(db.Integer, db.ForeignKey("student_profile.id"), nullable=False)
    course_id = db.Column(db.Integer, db.ForeignKey("course.id"), nullable=False)
    score = db.Column(db.Integer, nullable=False)
    grade = db.Column(db.String(8), nullable=False)
    remark = db.Column(db.String(120), nullable=False)

    student = db.relationship("StudentProfile", back_populates="grade_records")
    course = db.relationship("Course", back_populates="grade_records")

    def to_dict(self):
        return {
            "id": f"grd-{self.id:03d}",
            "student": self.student.user.name,
            "studentEmail": self.student.user.email,
            "course": self.course.code,
            "score": str(self.score),
            "grade": self.grade,
            "remark": self.remark,
        }

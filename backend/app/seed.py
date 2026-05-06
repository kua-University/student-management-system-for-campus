from .extensions import db
from .models import AttendanceRecord, Course, GradeRecord, StudentProfile, User


def _add_user(name, email, password, role, program=None, year=None, status="Active"):
    user = User(name=name, email=email, role=role)
    user.set_password(password)
    db.session.add(user)
    db.session.flush()

    if role == "Student":
        profile = StudentProfile(
            user_id=user.id,
            program=program or "Undeclared",
            year=year or "100",
            status=status,
        )
        db.session.add(profile)
        db.session.flush()
        return user, profile
    return user, None


def seed_database():
    if User.query.first():
        return

    _add_user("Dr. Hana Tesfaye", "admin@smartcampus.edu.et", "admin123", "Admin")
    _add_user("Dr. Abel Bekele", "instructor@smartcampus.edu.et", "teach123", "Instructor")
    _, mekdes = _add_user(
        "Mekdes Alemu",
        "student@smartcampus.edu.et",
        "learn123",
        "Student",
        "Software Engineering",
        "300",
    )
    _, samuel = _add_user(
        "Samuel Tadesse",
        "samuel.tadesse@smartcampus.edu.et",
        "student123",
        "Student",
        "Computer Science",
        "200",
    )
    _, betelhem = _add_user(
        "Betelhem Demissie",
        "betelhem.demissie@smartcampus.edu.et",
        "student123",
        "Student",
        "Information Systems",
        "400",
        "Probation",
    )
    _, natnael = _add_user(
        "Natnael Girma",
        "natnael.girma@smartcampus.edu.et",
        "student123",
        "Student",
        "Cyber Security",
        "300",
    )

    c1 = Course(code="CSC 321", title="Web Engineering", instructor="Dr. Abel Bekele", credit_units=3, enrollment=96)
    c2 = Course(
        code="CSC 315",
        title="Data Structures and Algorithms",
        instructor="Dr. Selamawit Kebede",
        credit_units=4,
        enrollment=124,
    )
    c3 = Course(code="CSC 441", title="Computer Networks", instructor="Dr. Meron Haile", credit_units=3, enrollment=72)
    db.session.add_all([c1, c2, c3])
    db.session.flush()

    db.session.add_all(
        [
            AttendanceRecord(student_id=mekdes.id, course_id=c1.id, sessions_held=18, present=17),
            AttendanceRecord(student_id=samuel.id, course_id=c2.id, sessions_held=18, present=16),
            AttendanceRecord(student_id=betelhem.id, course_id=c3.id, sessions_held=18, present=13),
            AttendanceRecord(student_id=natnael.id, course_id=c1.id, sessions_held=18, present=18),
            GradeRecord(student_id=mekdes.id, course_id=c1.id, score=88, grade="A", remark="Excellent practical work"),
            GradeRecord(student_id=samuel.id, course_id=c2.id, score=74, grade="B+", remark="Strong algorithmic reasoning"),
            GradeRecord(student_id=betelhem.id, course_id=c3.id, score=57, grade="C", remark="Needs more lab practice"),
            GradeRecord(student_id=natnael.id, course_id=c1.id, score=91, grade="A", remark="Outstanding project delivery"),
        ]
    )

    db.session.commit()

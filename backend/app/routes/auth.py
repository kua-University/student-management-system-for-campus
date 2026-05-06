from flask import Blueprint, jsonify, request
from flask_jwt_extended import create_access_token, jwt_required

from ..auth_utils import current_user
from ..extensions import db
from ..models import StudentProfile, User

auth_bp = Blueprint("auth", __name__)


@auth_bp.post("/register")
def register():
    data = request.get_json() or {}

    required = ["name", "email", "password", "role"]
    missing = [field for field in required if not str(data.get(field, "")).strip()]
    if missing:
        return jsonify({"message": f"Missing required fields: {', '.join(missing)}"}), 400

    email = data["email"].strip().lower()
    if User.query.filter_by(email=email).first():
        return jsonify({"message": "This email is already registered."}), 409

    role = data["role"]
    if role not in {"Admin", "Instructor", "Student"}:
        return jsonify({"message": "Unsupported role."}), 400
    if role == "Student" and not str(data.get("program", "")).strip():
        return jsonify({"message": "Program is required for student accounts."}), 400

    user = User(name=data["name"].strip(), email=email, role=role)
    user.set_password(data["password"])
    db.session.add(user)
    db.session.flush()

    if role == "Student":
        profile = StudentProfile(
            user_id=user.id,
            program=data["program"].strip(),
            year=str(data.get("year", "100")),
            status="Active",
        )
        db.session.add(profile)

    db.session.commit()
    token = create_access_token(identity=str(user.id), additional_claims={"role": user.role})
    return jsonify({"token": token, "user": user.to_dict()}), 201


@auth_bp.post("/login")
def login():
    data = request.get_json() or {}
    email = str(data.get("email", "")).strip().lower()
    password = str(data.get("password", ""))
    role = str(data.get("role", ""))

    user = User.query.filter_by(email=email, role=role).first()
    if not user or not user.check_password(password):
        return jsonify({"message": "Email, password, or role did not match any Smart Campus account."}), 401

    token = create_access_token(identity=str(user.id), additional_claims={"role": user.role})
    return jsonify({"token": token, "user": user.to_dict()})


@auth_bp.get("/me")
@jwt_required()
def me():
    user = current_user()
    if not user:
        return jsonify({"message": "User not found."}), 404
    return jsonify(user.to_dict())

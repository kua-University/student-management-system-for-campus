import os


class Config:
    SECRET_KEY = os.getenv("SECRET_KEY", "smart-campus-secret")
    JWT_SECRET_KEY = os.getenv("JWT_SECRET_KEY", "smart-campus-jwt-secret")
    SQLALCHEMY_DATABASE_URI = os.getenv("DATABASE_URL", "sqlite:///smart_campus.db")
    SQLALCHEMY_TRACK_MODIFICATIONS = False
    FRONTEND_ORIGINS = [
        origin.strip()
        for origin in os.getenv(
            "FRONTEND_ORIGINS",
            ",".join(
                [
                    "http://127.0.0.1:4173",
                    "http://localhost:4173",
                    "http://127.0.0.1:5173",
                    "http://localhost:5173",
                ]
            ),
        ).split(",")
        if origin.strip()
    ]

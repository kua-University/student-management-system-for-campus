from flask import Flask

from .config import Config
from .extensions import cors, db, jwt
from .routes.auth import auth_bp
from .routes.dashboard import dashboard_bp
from .routes.resources import resources_bp
from .seed import seed_database


def create_app():
    app = Flask(__name__)
    app.config.from_object(Config)

    db.init_app(app)
    cors.init_app(app, resources={r"/api/*": {"origins": app.config["FRONTEND_ORIGINS"]}})
    jwt.init_app(app)

    app.register_blueprint(auth_bp, url_prefix="/api/auth")
    app.register_blueprint(dashboard_bp, url_prefix="/api/dashboard")
    app.register_blueprint(resources_bp, url_prefix="/api")

    with app.app_context():
        db.create_all()
        seed_database()

    @app.get("/api/health")
    def health_check():
        return {"status": "ok", "service": "smart-campus-backend"}

    return app

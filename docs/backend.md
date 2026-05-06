# Smart Campus Backend

This folder contains a Flask backend for the Smart Campus frontend in the same workspace.

## Stack

- Flask
- SQLite by default
- SQLAlchemy ORM
- JWT authentication
- CORS enabled for the local Vite frontend

## Main API areas

- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET /api/auth/me`
- `GET /api/dashboard`
- `GET/POST /api/students`
- `GET/POST /api/courses`
- `GET/PATCH /api/attendance`
- `GET/PATCH /api/grades`

## Roles

- `Admin`: full access
- `Instructor`: courses, attendance, grades
- `Student`: own grades and own attendance view only

## Demo accounts

- Admin: `admin@smartcampus.edu.et` / `admin123`
- Instructor: `instructor@smartcampus.edu.et` / `teach123`
- Student: `student@smartcampus.edu.et` / `learn123`

## Run locally

1. Start the frontend in one terminal:

```powershell
cd "C:\Users\Lenovo\Desktop\SAD ASSIGNMENT\sad\frontend"
npm run dev
```

Frontend URL:

```text
http://127.0.0.1:5173
```

2. Start the backend in another terminal:

```powershell
cd "C:\Users\Lenovo\Desktop\SAD ASSIGNMENT\sad\backend"
.\.venv\Scripts\python.exe run.py
```

The default API URL is `http://127.0.0.1:5000`.

Backend health check:

```text
http://127.0.0.1:5000/api/health
```

## How to show users the system is working

1. Open the frontend and show the login page.
2. Sign in as Admin, Instructor, and Student.
3. Show that each role sees different pages and permissions.
4. Open the backend health URL in the browser.
5. Explain that the frontend is the website and the backend is the API and database layer.

## Database

This backend uses SQLite by default for local demos.

Database file:

`backend/instance/smart_campus.db`

What this means:

- The database is created automatically when the backend starts for the first time.
- Demo users, students, courses, attendance, and grades are seeded automatically.
- When showing the folder to users or customers, you can point to `backend/instance/smart_campus.db` as the local database file.

If you want to reset the local demo database, stop the backend, delete `backend/instance/smart_campus.db`, and start the backend again.

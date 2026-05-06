# Smart Campus Frontend

This frontend is a user-friendly School of Computing website for Smart Campus.

## What the website includes

- Login and registration for students and instructors
- Role-based dashboards for Admin, Instructor, and Student
- Computing-student registration records
- Computing course management
- Attendance and grades pages
- Campus services, notices, and footer sections
- Responsive layout for desktop and mobile

## Frontend flow

1. Public users open the login page.
2. New students or instructors can register with their own email and password.
3. After login, each role sees different pages:
   - Admin: full control
   - Instructor: course, attendance, and grades management
   - Student: personal dashboard, campus page, and own grades only
4. The interface is designed for School of Computing workflows only.

## Run the frontend

Open a terminal in the frontend folder:

```powershell
cd "C:\Users\Lenovo\Desktop\SAD ASSIGNMENT\sad\frontend"
npm run dev
```

Frontend URL:

```text
http://127.0.0.1:5173
```

## Important folders

- Frontend app: `frontend/src`
- Reusable UI components: `frontend/src/components`
- Layout components: `frontend/src/components/layout`
- Route/auth components: `frontend/src/components/routing`
- Shared UI components: `frontend/src/components/ui`
- Table components: `frontend/src/components/data`
- Pages: `frontend/src/pages`
- Mock service layer: `frontend/src/services`
- Backend API: `backend`

## Demo accounts

- Admin: `admin@smartcampus.edu.et` / `admin123`
- Instructor: `instructor@smartcampus.edu.et` / `teach123`
- Student: `student@smartcampus.edu.et` / `learn123`

## Notes

- The frontend now calls the Flask backend at `http://127.0.0.1:5000/api`.
- The backend folder contains the live API and SQLite database.
- To use the full app correctly, run both frontend and backend together.

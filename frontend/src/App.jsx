import { Navigate, Route, Routes } from "react-router-dom";
import AppShell from "./components/layout/AppShell";
import ProtectedRoute from "./components/routing/ProtectedRoute";
import AttendancePage from "./pages/AttendancePage";
import CampusServicesPage from "./pages/CampusServicesPage";
import CourseManagementPage from "./pages/CourseManagementPage";
import DashboardPage from "./pages/DashboardPage";
import GradesPage from "./pages/GradesPage";
import LoginPage from "./pages/LoginPage";
import StudentManagementPage from "./pages/StudentManagementPage";

function App() {
  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />
      <Route
        path="/"
        element={
          <ProtectedRoute>
            <AppShell />
          </ProtectedRoute>
        }
      >
        <Route index element={<Navigate to="/dashboard" replace />} />
        <Route path="dashboard" element={<DashboardPage />} />
        <Route path="campus" element={<CampusServicesPage />} />
        <Route
          path="students"
          element={
            <ProtectedRoute allowedRoles={["Admin"]}>
              <StudentManagementPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="courses"
          element={
            <ProtectedRoute allowedRoles={["Admin", "Instructor"]}>
              <CourseManagementPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="attendance"
          element={
            <ProtectedRoute allowedRoles={["Admin", "Instructor"]}>
              <AttendancePage />
            </ProtectedRoute>
          }
        />
        <Route
          path="grades"
          element={
            <ProtectedRoute allowedRoles={["Admin", "Instructor", "Student"]}>
              <GradesPage />
            </ProtectedRoute>
          }
        />
      </Route>
      <Route path="*" element={<Navigate to="/dashboard" replace />} />
    </Routes>
  );
}

export default App;

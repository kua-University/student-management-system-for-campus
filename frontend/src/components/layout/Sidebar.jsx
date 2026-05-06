import {
  BookOpen,
  ClipboardCheck,
  GraduationCap,
  Info,
  LayoutDashboard,
  LogOut,
  Users,
  X,
} from "lucide-react";
import { NavLink } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { roleCapabilities } from "../../services/mockData";

const navigationItems = [
  { to: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { to: "/campus", label: "Campus", icon: Info },
  { to: "/students", label: "Students", icon: Users },
  { to: "/courses", label: "Courses", icon: BookOpen },
  { to: "/attendance", label: "Attendance", icon: ClipboardCheck },
  { to: "/grades", label: "Grades", icon: GraduationCap },
];

function Sidebar({ isOpen, onClose }) {
  const { user, logout } = useAuth();
  const allowedNavigation = roleCapabilities[user?.role]?.navigation ?? [];

  return (
    <>
      <aside className={`sidebar ${isOpen ? "open" : ""}`}>
        <div className="sidebar-brand">
          <div className="brand-mark">C</div>
          <div>
            <strong>Smart Campus</strong>
            <p>School of Computing portal</p>
          </div>
          <button className="icon-button mobile-only" type="button" onClick={onClose}>
            <X size={18} />
          </button>
        </div>

        <div className="sidebar-role">
          <p>Signed in as</p>
          <strong>{user?.role}</strong>
        </div>

        <nav className="sidebar-nav">
          {navigationItems
            .filter(({ to }) => allowedNavigation.includes(to))
            .map(({ to, label, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              className={({ isActive }) => `nav-item ${isActive ? "active" : ""}`}
              onClick={onClose}
            >
              <Icon size={18} />
              <span>{label}</span>
            </NavLink>
            ))}
        </nav>

        <button
          className="logout-button"
          type="button"
          onClick={() => {
            logout();
            onClose();
          }}
        >
          <LogOut size={18} />
          <span>Sign out</span>
        </button>
      </aside>
      {isOpen ? <button className="sidebar-backdrop" type="button" onClick={onClose} /> : null}
    </>
  );
}

export default Sidebar;

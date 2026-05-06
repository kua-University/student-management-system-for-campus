import { Bell, Search } from "lucide-react";
import { useLocation } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

const pageTitles = {
  "/dashboard": "Smart Campus Dashboard",
  "/campus": "Campus Services",
  "/students": "Student Management",
  "/courses": "Course Management",
  "/attendance": "Attendance Tracking",
  "/grades": "Grades Overview",
};

function Header({ onMenuClick, menuIcon }) {
  const location = useLocation();
  const { user } = useAuth();

  return (
    <header className="topbar">
      <div className="topbar-section">
        <button className="icon-button mobile-only" type="button" onClick={onMenuClick}>
          {menuIcon}
        </button>
        <div>
          <p className="eyebrow">Smart Campus portal</p>
          <h1>{pageTitles[location.pathname] ?? "Smart Campus Dashboard"}</h1>
        </div>
      </div>
      <div className="topbar-section topbar-actions">
        <label className="searchbar">
          <Search size={16} />
          <input type="text" placeholder="Search computing students, modules..." />
        </label>
        <button className="icon-button" type="button" aria-label="Notifications">
          <Bell size={18} />
        </button>
        <div className="user-chip">
          <span>{user?.name?.slice(0, 1) ?? "U"}</span>
          <div>
            <strong>{user?.name}</strong>
            <p>{user?.role}</p>
          </div>
        </div>
      </div>
    </header>
  );
}

export default Header;

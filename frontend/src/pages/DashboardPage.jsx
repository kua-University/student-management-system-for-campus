import { useEffect, useState } from "react";
import SectionHeader from "../components/ui/SectionHeader";
import StatsCard from "../components/ui/StatsCard";
import { useAuth } from "../context/AuthContext";
import { campusNotices, dashboardContent } from "../services/mockData";
import { getDashboard } from "../services/mockApi";

const accents = ["#1f7a8c", "#bfdb38", "#f39237", "#0b6e4f"];

function DashboardPage() {
  const { user } = useAuth();
  const [apiContent, setApiContent] = useState(null);

  useEffect(() => {
    getDashboard()
      .then(setApiContent)
      .catch(() => setApiContent(null));
  }, []);

  const content = {
    ...(dashboardContent[user.role] ?? dashboardContent.Student),
    ...(apiContent ?? {}),
    highlights: (dashboardContent[user.role] ?? dashboardContent.Student).highlights,
  };

  return (
    <div className="page-grid">
      <section className="hero-panel">
        <div>
          <p className="eyebrow">{user.role} Workspace</p>
          <h2>{content.heading}</h2>
          <p>{content.description}</p>
        </div>
        <div className="hero-badge">
          <span>Active term</span>
          <strong>Spring 2026</strong>
        </div>
      </section>

      <section>
        <SectionHeader
          title="Key metrics"
          description="A quick operational snapshot with mock data ready for real API wiring."
        />
        <div className="stats-grid">
          {content.stats.map((stat, index) => (
            <StatsCard
              key={stat.label}
              label={stat.label}
              value={stat.value}
              detail={stat.detail}
              accent={accents[index % accents.length]}
            />
          ))}
        </div>
      </section>

      <section className="insight-grid">
        <article className="info-panel">
          <h3>Priority actions</h3>
          <ul className="simple-list">
            {content.highlights.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </article>
        <article className="info-panel">
          <h3>System readiness</h3>
          <p>
            The frontend is split into pages, reusable components, and mock service calls so we can
            replace static data with Flask or Django REST endpoints later without changing the UI
            layer. Smart Campus now reads more like a complete computing-campus website with public
            and private flows, not just a placeholder dashboard.
          </p>
        </article>
      </section>

      <section>
        <SectionHeader
          title="Campus notices"
          description="A lightweight notice board for registration and computing lab updates."
        />
        <div className="service-grid">
          {campusNotices.map((notice) => (
            <article key={notice.title} className="info-panel compact-panel">
              <h3>{notice.title}</h3>
              <p>{notice.content}</p>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}

export default DashboardPage;

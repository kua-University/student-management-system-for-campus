import SectionHeader from "../components/ui/SectionHeader";
import { campusNotices, campusServices, quickLinks } from "../services/mockData";

function CampusServicesPage() {
  return (
    <div className="page-grid">
      <section className="hero-panel">
        <div>
          <p className="eyebrow">School of Computing</p>
          <h2>Campus services built for computing students, instructors, and academic support.</h2>
          <p>
            Smart Campus is focused on the real mini-workflows a computing department needs:
            registration, labs, advising, course delivery, and clear academic records.
          </p>
        </div>
        <div className="hero-badge">
          <span>Service focus</span>
          <strong>Computing only</strong>
        </div>
      </section>

      <section>
        <SectionHeader
          title="Core services"
          description="Key campus workflows that make the website more useful in day-to-day academic life."
        />
        <div className="service-grid">
          {campusServices.map((service) => (
            <article key={service.title} className="info-panel compact-panel">
              <h3>{service.title}</h3>
              <p>{service.detail}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="insight-grid">
        <article className="info-panel">
          <h3>Current notices</h3>
          <div className="notice-stack">
            {campusNotices.map((notice) => (
              <div key={notice.title} className="notice-item">
                <strong>{notice.title}</strong>
                <p>{notice.content}</p>
              </div>
            ))}
          </div>
        </article>
        <article className="info-panel">
          <h3>Website flow</h3>
          <ul className="simple-list">
            {quickLinks.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </article>
      </section>
    </div>
  );
}

export default CampusServicesPage;

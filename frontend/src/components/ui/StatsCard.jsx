function StatsCard({ label, value, detail, accent }) {
  return (
    <article className="stats-card">
      <div className="stats-accent" style={{ background: accent }} />
      <p>{label}</p>
      <strong>{value}</strong>
      <span>{detail}</span>
    </article>
  );
}

export default StatsCard;

// Reusable statistics card
function StatCard({ label, value, note, icon: Icon, tone = "blue" }) {
  return (
    <article className="stat-card">
      <div className={`stat-icon ${tone}`}>
        <Icon size={20} />
      </div>

      <p>{label}</p>

      <strong className="stat-value">{value}</strong>

      <span className="stat-note">{note}</span>
    </article>
  );
}

export default StatCard;

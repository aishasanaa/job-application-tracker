const STATUS_CARDS = [
  { key: 'total', label: 'Total', className: 'stat-total' },
  { key: 'wishlist', label: 'Wishlist', className: 'stat-wishlist' },
  { key: 'applied', label: 'Applied', className: 'stat-applied' },
  { key: 'interview', label: 'Interview', className: 'stat-interview' },
  { key: 'offer', label: 'Offer', className: 'stat-offer' },
  { key: 'rejected', label: 'Rejected', className: 'stat-rejected' },
];

export default function StatsCards({ stats }) {
  return (
    <section className="stats-grid" aria-label="Application statistics">
      {STATUS_CARDS.map((item) => (
        <div key={item.key} className={`stat-card ${item.className}`}>
          <span className="stat-label">{item.label}</span>
          <strong className="stat-value">{stats?.[item.key] ?? 0}</strong>
        </div>
      ))}
    </section>
  );
}

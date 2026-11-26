const STATUS_OPTIONS = [
  { value: 'all', label: 'All Statuses' },
  { value: 'wishlist', label: 'Wishlist' },
  { value: 'applied', label: 'Applied' },
  { value: 'interview', label: 'Interview' },
  { value: 'offer', label: 'Offer' },
  { value: 'rejected', label: 'Rejected' },
];

export default function FilterBar({ status, search, onStatusChange, onSearchChange }) {
  return (
    <section className="filter-bar" aria-label="Filter applications">
      <div className="filter-group filter-search">
        <label htmlFor="search-input" className="sr-only">
          Search by company or position
        </label>
        <input
          id="search-input"
          type="search"
          className="input"
          placeholder="Search by company or position..."
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
        />
      </div>

      <div className="filter-group">
        <label htmlFor="status-filter" className="sr-only">
          Filter by status
        </label>
        <select
          id="status-filter"
          className="select"
          value={status}
          onChange={(e) => onStatusChange(e.target.value)}
        >
          {STATUS_OPTIONS.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      </div>
    </section>
  );
}

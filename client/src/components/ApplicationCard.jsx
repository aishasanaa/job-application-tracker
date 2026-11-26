import { Link } from 'react-router-dom';

const STATUSES = ['wishlist', 'applied', 'interview', 'offer', 'rejected'];

function formatDate(dateValue) {
  if (!dateValue) return '';
  const date = new Date(dateValue);
  if (Number.isNaN(date.getTime())) return '';
  return date.toLocaleDateString(undefined, {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
}

function getSafeUrl(url) {
  if (!url || typeof url !== 'string') return null;
  const trimmed = url.trim();
  if (!trimmed) return null;
  try {
    const normalized =
      trimmed.startsWith('http://') || trimmed.startsWith('https://')
        ? trimmed
        : `https://${trimmed}`;
    const parsed = new URL(normalized);
    if (parsed.protocol === 'http:' || parsed.protocol === 'https:') {
      return parsed.href;
    }
    return null;
  } catch {
    return null;
  }
}

export default function ApplicationCard({
  application,
  onStatusChange,
  onDelete,
  updating,
}) {
  const safeJobLink = getSafeUrl(application.jobLink);
  const formattedDate = formatDate(application.appliedDate);

  const handleDeleteClick = () => {
    const confirmed = window.confirm(
      `Delete application for ${application.position} at ${application.company}?`
    );
    if (confirmed) {
      onDelete(application._id);
    }
  };

  return (
    <article className="app-card">
      <div className="app-card-header">
        <div>
          <h3 className="app-position">{application.position}</h3>
          <p className="app-company">{application.company}</p>
        </div>
        <span className={`badge badge-${application.status}`}>
          {application.status}
        </span>
      </div>

      <div className="app-meta">
        {application.location && <span>Location: {application.location}</span>}
        {application.salary && <span>Salary: {application.salary}</span>}
        {formattedDate && <span>Applied: {formattedDate}</span>}
      </div>

      {application.notes && <p className="app-notes">{application.notes}</p>}

      {safeJobLink && (
        <p className="app-link-wrap">
          <a
            href={safeJobLink}
            target="_blank"
            rel="noopener noreferrer"
            className="app-link"
          >
            View Job Posting
          </a>
        </p>
      )}

      <div className="app-card-footer">
        <div className="status-control">
          <label htmlFor={`status-${application._id}`}>Status:</label>
          <select
            id={`status-${application._id}`}
            className="select select-sm"
            value={application.status}
            disabled={updating}
            onChange={(e) => onStatusChange(application._id, e.target.value)}
          >
            {STATUSES.map((status) => (
              <option key={status} value={status}>
                {status.charAt(0).toUpperCase() + status.slice(1)}
              </option>
            ))}
          </select>
        </div>

        <div className="card-actions">
          <Link
            to={`/applications/${application._id}/edit`}
            className="btn btn-secondary btn-sm"
          >
            Edit
          </Link>
          <button
            type="button"
            className="btn btn-danger btn-sm"
            onClick={handleDeleteClick}
          >
            Delete
          </button>
        </div>
      </div>
    </article>
  );
}

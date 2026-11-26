import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

const STATUSES = ['wishlist', 'applied', 'interview', 'offer', 'rejected'];

function toDateInput(value) {
  if (!value) return new Date().toISOString().slice(0, 10);
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return new Date().toISOString().slice(0, 10);
  return date.toISOString().slice(0, 10);
}

export default function ApplicationForm({
  initialData = null,
  onSubmit,
  submitLabel = 'Save Application',
  submitting = false,
  error = '',
}) {
  const [form, setForm] = useState({
    company: '',
    position: '',
    status: 'applied',
    location: '',
    jobLink: '',
    salary: '',
    appliedDate: new Date().toISOString().slice(0, 10),
    notes: '',
  });
  const [validationError, setValidationError] = useState('');

  useEffect(() => {
    if (initialData) {
      setForm({
        company: initialData.company || '',
        position: initialData.position || '',
        status: initialData.status || 'applied',
        location: initialData.location || '',
        jobLink: initialData.jobLink || '',
        salary: initialData.salary || '',
        appliedDate: toDateInput(initialData.appliedDate),
        notes: initialData.notes || '',
      });
    }
  }, [initialData]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setValidationError('');

    if (!form.company.trim() || !form.position.trim()) {
      setValidationError('Company and position are required.');
      return;
    }

    onSubmit({
      company: form.company.trim(),
      position: form.position.trim(),
      status: form.status,
      location: form.location.trim(),
      jobLink: form.jobLink.trim(),
      salary: form.salary.trim(),
      appliedDate: form.appliedDate
        ? new Date(`${form.appliedDate}T00:00:00`).toISOString()
        : undefined,
      notes: form.notes.trim(),
    });
  };

  const displayError = validationError || error;

  return (
    <form className="form-card" onSubmit={handleSubmit}>
      {displayError && <div className="alert alert-error">{displayError}</div>}

      <div className="form-grid">
        <div className="form-group">
          <label htmlFor="company">
            Company <span className="required">*</span>
          </label>
          <input
            id="company"
            name="company"
            type="text"
            className="input"
            value={form.company}
            onChange={handleChange}
            placeholder="e.g. Stripe"
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="position">
            Position <span className="required">*</span>
          </label>
          <input
            id="position"
            name="position"
            type="text"
            className="input"
            value={form.position}
            onChange={handleChange}
            placeholder="e.g. Software Engineer"
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="status">Status</label>
          <select
            id="status"
            name="status"
            className="select"
            value={form.status}
            onChange={handleChange}
          >
            {STATUSES.map((s) => (
              <option key={s} value={s}>
                {s.charAt(0).toUpperCase() + s.slice(1)}
              </option>
            ))}
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="appliedDate">Applied Date</label>
          <input
            id="appliedDate"
            name="appliedDate"
            type="date"
            className="input"
            value={form.appliedDate}
            onChange={handleChange}
          />
        </div>

        <div className="form-group">
          <label htmlFor="location">Location</label>
          <input
            id="location"
            name="location"
            type="text"
            className="input"
            value={form.location}
            onChange={handleChange}
            placeholder="e.g. Remote"
          />
        </div>

        <div className="form-group">
          <label htmlFor="salary">Salary</label>
          <input
            id="salary"
            name="salary"
            type="text"
            className="input"
            value={form.salary}
            onChange={handleChange}
            placeholder="e.g. $120,000"
          />
        </div>
      </div>

      <div className="form-group">
        <label htmlFor="jobLink">Job Link</label>
        <input
          id="jobLink"
          name="jobLink"
          type="text"
          className="input"
          value={form.jobLink}
          onChange={handleChange}
          placeholder="https://company.com/careers/role"
        />
      </div>

      <div className="form-group">
        <label htmlFor="notes">Notes</label>
        <textarea
          id="notes"
          name="notes"
          rows={4}
          className="textarea"
          value={form.notes}
          onChange={handleChange}
          placeholder="Interview details, recruiter info, or follow-ups..."
        />
      </div>

      <div className="form-actions">
        <Link to="/" className="btn btn-secondary">
          Cancel
        </Link>
        <button type="submit" className="btn btn-primary" disabled={submitting}>
          {submitting ? 'Saving...' : submitLabel}
        </button>
      </div>
    </form>
  );
}

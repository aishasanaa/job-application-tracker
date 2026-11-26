import { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../api/axios';
import Navbar from '../components/Navbar';
import StatsCards from '../components/StatsCards';
import FilterBar from '../components/FilterBar';
import ApplicationCard from '../components/ApplicationCard';

export default function Dashboard() {
  const [applications, setApplications] = useState([]);
  const [stats, setStats] = useState(null);
  const [statusFilter, setStatusFilter] = useState('all');
  const [search, setSearch] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [updatingId, setUpdatingId] = useState(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(search);
    }, 250);
    return () => clearTimeout(timer);
  }, [search]);

  const fetchDashboardData = useCallback(async () => {
    setError('');
    try {
      const params = {};
      if (statusFilter && statusFilter !== 'all') params.status = statusFilter;
      if (debouncedSearch.trim()) params.search = debouncedSearch.trim();

      const [appsRes, statsRes] = await Promise.all([
        api.get('/applications', { params }),
        api.get('/applications/stats'),
      ]);

      setApplications(appsRes.data);
      setStats(statsRes.data);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to load applications.');
    } finally {
      setLoading(false);
    }
  }, [statusFilter, debouncedSearch]);

  useEffect(() => {
    fetchDashboardData();
  }, [fetchDashboardData]);

  const handleStatusChange = async (id, nextStatus) => {
    setUpdatingId(id);
    setError('');
    try {
      await api.put(`/applications/${id}`, { status: nextStatus });
      await fetchDashboardData();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to update application status.');
    } finally {
      setUpdatingId(null);
    }
  };

  const handleDelete = async (id) => {
    setError('');
    try {
      await api.delete(`/applications/${id}`);
      await fetchDashboardData();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to delete application.');
    }
  };

  return (
    <div className="page-shell">
      <Navbar />

      <main className="container main-content">
        <StatsCards stats={stats} />

        <FilterBar
          status={statusFilter}
          search={search}
          onStatusChange={setStatusFilter}
          onSearchChange={setSearch}
        />

        {error && <div className="alert alert-error">{error}</div>}

        {loading ? (
          <div className="state-box">
            <div className="spinner" aria-label="Loading applications" />
            <p>Loading applications...</p>
          </div>
        ) : applications.length === 0 ? (
          <div className="state-box">
            <h2>
              {statusFilter !== 'all' || debouncedSearch.trim()
                ? 'No matching applications found'
                : 'No job applications yet'}
            </h2>
            <p className="subtitle">
              {statusFilter !== 'all' || debouncedSearch.trim()
                ? 'Try clearing your search or changing the status filter.'
                : 'Add your first application to start tracking your progress.'}
            </p>
            {statusFilter !== 'all' || debouncedSearch.trim() ? (
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => {
                  setStatusFilter('all');
                  setSearch('');
                }}
              >
                Reset Filters
              </button>
            ) : (
              <Link to="/applications/new" className="btn btn-primary">
                + Add Application
              </Link>
            )}
          </div>
        ) : (
          <section className="cards-grid" aria-label="Job applications">
            {applications.map((app) => (
              <ApplicationCard
                key={app._id}
                application={app}
                onStatusChange={handleStatusChange}
                onDelete={handleDelete}
                updating={updatingId === app._id}
              />
            ))}
          </section>
        )}
      </main>
    </div>
  );
}

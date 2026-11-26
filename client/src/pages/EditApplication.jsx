import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import api from '../api/axios';
import Navbar from '../components/Navbar';
import ApplicationForm from '../components/ApplicationForm';

export default function EditApplication() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [application, setApplication] = useState(null);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');

  useEffect(() => {
    let cancelled = false;
    api
      .get(`/applications/${id}`)
      .then((res) => {
        if (!cancelled) {
          setApplication(res.data);
        }
      })
      .catch((err) => {
        if (!cancelled) {
          setLoadError(err.response?.data?.message || 'Failed to load application.');
        }
      })
      .finally(() => {
        if (!cancelled) {
          setLoading(false);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [id]);

  const handleSubmit = async (payload) => {
    setSubmitError('');
    setSubmitting(true);
    try {
      await api.put(`/applications/${id}`, payload);
      navigate('/', { replace: true });
    } catch (err) {
      setSubmitError(err.response?.data?.message || 'Failed to update application.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="page-shell">
      <Navbar />
      <main className="container main-content form-page">
        <h1 className="page-title">Edit Application</h1>

        {loading ? (
          <div className="state-box">
            <div className="spinner" aria-label="Loading application" />
            <p>Loading application...</p>
          </div>
        ) : loadError ? (
          <div className="state-box">
            <div className="alert alert-error">{loadError}</div>
            <Link to="/" className="btn btn-secondary">
              Back to Dashboard
            </Link>
          </div>
        ) : (
          <ApplicationForm
            initialData={application}
            onSubmit={handleSubmit}
            submitLabel="Update Application"
            submitting={submitting}
            error={submitError}
          />
        )}
      </main>
    </div>
  );
}

import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api/axios';
import Navbar from '../components/Navbar';
import ApplicationForm from '../components/ApplicationForm';

export default function AddApplication() {
  const navigate = useNavigate();
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (payload) => {
    setError('');
    setSubmitting(true);
    try {
      await api.post('/applications', payload);
      navigate('/', { replace: true });
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to add application.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="page-shell">
      <Navbar />
      <main className="container main-content form-page">
        <h1 className="page-title">Add Job Application</h1>
        <ApplicationForm
          onSubmit={handleSubmit}
          submitLabel="Create Application"
          submitting={submitting}
          error={error}
        />
      </main>
    </div>
  );
}

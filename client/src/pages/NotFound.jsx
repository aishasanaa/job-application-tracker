import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';

export default function NotFound() {
  return (
    <div className="page-shell">
      <Navbar />
      <main className="container main-content">
        <div className="state-box">
          <h1>404 — Page Not Found</h1>
          <p className="subtitle">The page you are looking for does not exist.</p>
          <Link to="/" className="btn btn-primary">
            Go to Dashboard
          </Link>
        </div>
      </main>
    </div>
  );
}

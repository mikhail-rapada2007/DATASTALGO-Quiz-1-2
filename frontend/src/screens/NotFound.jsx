import { Link } from 'react-router-dom';

function NotFound() {
  return (
    <section className="hero-cream py-5 border-bottom">
      <div className="container py-5 text-center">
        <p className="text-uppercase small text-muted mb-2">— Error 404</p>
        <h1 className="display-4 fw-normal text-dark hero-serif mb-3">
          Page Not Found
        </h1>
        <p className="text-muted mb-4 col-md-6 mx-auto">
          The page you are looking for might have been moved, renamed, or does
          not exist.
        </p>
        <Link
          to="/"
          className="btn btn-dark rounded-0 text-uppercase small px-4 py-3"
        >
          Back to Home
        </Link>
      </div>
    </section>
  );
}

export default NotFound;
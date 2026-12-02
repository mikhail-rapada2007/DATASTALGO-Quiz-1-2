import { Link } from 'react-router-dom';

function truncateText(text, maxLength = 110) {
  const fullText = Array.isArray(text) ? text.join(' ') : text;
  if (fullText.length <= maxLength) return fullText;
  return fullText.slice(0, maxLength).trimEnd() + '...';
}

function BlogCard({ post, onReadMore }) {
  return (
    <div className="card h-100 rounded-0 border">
      <div className="ratio ratio-16x9 bg-secondary-subtle overflow-hidden">
        <img
          src={post.imageSrc}
          alt={post.title}
          className="w-100 h-100 object-fit-cover"
        />
      </div>
      <div className="card-body d-flex flex-column p-4">
        <div className="d-flex justify-content-between small text-muted text-uppercase mb-2">
          <span>{post.category}</span>
          <span>{post.date}</span>
        </div>
        <h3 className="h5 fw-semibold text-dark mb-2">{post.title}</h3>
        <p className="small text-muted flex-grow-1 mb-3">
          {truncateText(post.content, 110)}
        </p>

        {onReadMore ? (
          <button
            type="button"
            onClick={() => onReadMore(post)}
            className="btn btn-link p-0 text-start small text-dark text-uppercase text-decoration-none fw-semibold"
          >
            Read More →
          </button>
        ) : (
          <Link
            to="/blog"
            className="small text-dark text-uppercase text-decoration-none fw-semibold"
          >
            Read More →
          </Link>
        )}
      </div>
    </div>
  );
}

export default BlogCard;
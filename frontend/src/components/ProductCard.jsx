function ProductCard({ product, onViewDetails }) {
  return (
    <div className="card h-100 rounded-0 border">
      <div className="ratio ratio-4x3 bg-secondary-subtle overflow-hidden">
        <img
          src={product.imageSrc}
          alt={product.name}
          className="w-100 h-100 object-fit-cover"
        />
      </div>
      <div className="card-body d-flex flex-column p-4">
        <div className="d-flex justify-content-between small text-muted text-uppercase mb-2">
          <span>{product.category}</span>
        </div>
        <h3 className="h5 fw-semibold text-dark mb-1">{product.name}</h3>
        <p className="small fw-semibold text-dark mb-3">{product.price}</p>
        <p className="small text-muted flex-grow-1 mb-3">
          {product.description}
        </p>
        <button
          type="button"
          onClick={() => onViewDetails(product)}
          className="btn btn-link p-0 text-start small text-dark text-uppercase text-decoration-none fw-semibold"
        >
          View Details →
        </button>
      </div>
    </div>
  );
}

export default ProductCard;
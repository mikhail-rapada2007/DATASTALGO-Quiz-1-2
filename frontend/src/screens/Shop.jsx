import { useState } from 'react';
import { Link } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import { products } from '../data/shopData';

function Shop() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [activeProduct, setActiveProduct] = useState(null);

  const categories = ['All', ...new Set(products.map((item) => item.category))];

  const filteredProducts =
    selectedCategory === 'All'
      ? products
      : products.filter((item) => item.category === selectedCategory);

  return (
    <div>
      <section className="hero-cream border-bottom py-5">
        <div className="container py-2">
          <p className="text-uppercase small text-muted mb-2">— Apothecary</p>
          <h1 className="display-5 fw-normal text-dark hero-serif mb-2">
            Clinical Skincare Shop
          </h1>
          <p className="text-muted mb-0 col-lg-7">
            Dermatologist-formulated essentials designed to maintain and extend
            your in-clinic results at home.
          </p>
        </div>
      </section>

      <section className="py-5 bg-white">
        <div className="container">
          {activeProduct ? (
            <div>
              <button
                type="button"
                onClick={() => setActiveProduct(null)}
                className="btn btn-outline-dark btn-sm rounded-0 text-uppercase mb-4"
              >
                ← Back to Shop
              </button>

              <div className="row g-4 g-lg-5 align-items-start">
                <div className="col-12 col-lg-6">
                  <div className="ratio ratio-4x3 bg-secondary-subtle overflow-hidden border">
                    <img
                      src={activeProduct.imageSrc}
                      alt={activeProduct.name}
                      className="w-100 h-100 object-fit-cover"
                    />
                  </div>
                </div>

                <div className="col-12 col-lg-6">
                  <p className="small text-muted text-uppercase mb-2">
                    {activeProduct.category}
                  </p>
                  <h2 className="h2 fw-normal text-dark hero-serif mb-2">
                    {activeProduct.name}
                  </h2>
                  <p className="h5 fw-semibold text-dark mb-4">
                    {activeProduct.price}
                  </p>
                  <p className="text-muted lh-lg mb-4">
                    {activeProduct.description}
                  </p>

                  <div className="mb-4">
                    <h6 className="text-uppercase small fw-semibold text-dark mb-2">
                      Key Ingredients
                    </h6>
                    <ul className="small text-muted ps-3 mb-0">
                      {activeProduct.keyIngredients.map((ingredient, index) => (
                        <li key={index} className="mb-1">
                          {ingredient}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <Link
                    to="/clinics"
                    className="btn btn-dark rounded-0 text-uppercase small px-4 py-3"
                  >
                    Inquire at Our Clinics
                  </Link>
                </div>
              </div>
            </div>
          ) : (

            <>
              <div className="d-flex flex-wrap gap-2 mb-4">
                {categories.map((category) => (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setSelectedCategory(category)}
                    className={`btn btn-sm rounded-0 text-uppercase px-3 py-2 ${
                      selectedCategory === category
                        ? 'btn-dark'
                        : 'btn-outline-dark'
                    }`}
                  >
                    {category}
                  </button>
                ))}
              </div>

              <div className="row g-4">
                {filteredProducts.map((product) => (
                  <div
                    className="col-12 col-sm-6 col-md-6 col-lg-4"
                    key={product.id}
                  >
                    <ProductCard
                      product={product}
                      onViewDetails={setActiveProduct}
                    />
                  </div>
                ))}
              </div>
            </>
          )}
        </div>
      </section>
    </div>
  );
}

export default Shop;
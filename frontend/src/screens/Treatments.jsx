import { useState } from 'react';
import { Link } from 'react-router-dom';
import { standardTreatments, eliteTreatments } from '../data/treatmentData';

function Treatments() {
  const [activeTab, setActiveTab] = useState('standard');
  const [openId, setOpenId] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');

  const currentList =
    activeTab === 'standard' ? standardTreatments : eliteTreatments;

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredCategories = currentList
    .map((category) => {
      if (!normalizedQuery) return category;

      const titleMatches = category.title
        .toLowerCase()
        .includes(normalizedQuery);
      const matchingItems = category.items.filter((item) =>
        item.toLowerCase().includes(normalizedQuery)
      );

      if (titleMatches) return category;
      if (matchingItems.length > 0) {
        return { ...category, items: matchingItems };
      }
      return null;
    })
    .filter(Boolean);

  const handleTabChange = (tab) => {
    setActiveTab(tab);
    setOpenId(null);
  };

  const toggleCategory = (id) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <div>

      <section className="hero-cream border-bottom py-5">
        <div className="container py-2">
          <p className="text-uppercase small text-muted mb-2">— Clinical Care</p>
          <h1 className="display-5 fw-normal text-dark hero-serif mb-2">
            Our Treatments
          </h1>
          <p className="text-muted mb-0 col-lg-7">
            Explore our physician-led standard and elite protocols tailored to
            your skin, body, and long-term wellness goals.
          </p>
        </div>
      </section>


      <section className="py-5 bg-white">
        <div className="container">

          <div className="row g-3 align-items-center justify-content-between mb-4 pb-3 border-bottom">
            <div className="col-12 col-md-auto d-flex gap-2">
              <button
                type="button"
                onClick={() => handleTabChange('standard')}
                className={`btn btn-sm rounded-0 text-uppercase px-4 py-2 ${
                  activeTab === 'standard' ? 'btn-dark' : 'btn-outline-dark'
                }`}
              >
                Standard Treatments
              </button>
              <button
                type="button"
                onClick={() => handleTabChange('elite')}
                className={`btn btn-sm rounded-0 text-uppercase px-4 py-2 ${
                  activeTab === 'elite' ? 'btn-dark' : 'btn-outline-dark'
                }`}
              >
                Elite Treatments
              </button>
            </div>

            <div className="col-12 col-md-5 col-lg-4">
              <input
                type="text"
                className="form-control form-control-sm rounded-0 py-2"
                placeholder="Search treatments (e.g. Acne, Facial, Sculptra)..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </div>


          <p className="small text-muted mb-4">
            {activeTab === 'standard'
              ? 'Essential, proven procedures designed to refresh, restore, and maintain your natural beauty and skin health.'
              : 'Advanced, cutting-edge solutions combining luxury care with the latest technology for exceptional, lasting results.'}
          </p>


          {filteredCategories.length === 0 ? (
            <p className="small text-muted py-4">
              No treatments matched “{searchQuery}”. Try another
              keyword or switch tabs.
            </p>
          ) : (
            <div className="border-top">
              {filteredCategories.map((category) => {
                const isOpen =
                  Boolean(normalizedQuery) || openId === category.id;

                return (
                  <div className="border-bottom" key={category.id}>
                    <button
                      type="button"
                      onClick={() => toggleCategory(category.id)}
                      className="btn w-100 d-flex justify-content-between align-items-center text-start px-0 py-3 rounded-0 border-0 shadow-none"
                    >
                      <span className="small fw-semibold text-uppercase text-dark">
                        {category.title}{' '}
                        <span className="text-muted fw-normal">
                          ({category.items.length})
                        </span>
                      </span>
                      <span className="text-gold fw-bold fs-5 lh-1">
                        {isOpen ? '−' : '+'}
                      </span>
                    </button>

                    {isOpen && (
                      <div className="row g-2 pb-4 pt-1">
                        {category.items.map((item, index) => (
                          <div
                            className="col-12 col-sm-6 col-lg-4"
                            key={index}
                          >
                            <div className="p-3 bg-light border-start border-2 small text-dark h-100">
                              {item}
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}

          <div className="text-center mt-5 pt-4 border-top">
            <p className="small text-muted mb-3">
              Not sure which protocol is right for your skin?
            </p>
            <Link
              to="/clinics"
              className="btn btn-dark rounded-0 text-uppercase small px-4 py-3"
            >
              Book a Consultation
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Treatments;
import { Link } from 'react-router-dom';
import { aboutStory, aboutStats } from '../data/aboutUsData';

function About() {
  return (
    <div>

      <section className="hero-cream border-bottom py-5">
        <div className="container py-2">
          <p className="text-uppercase small text-muted mb-2">
            — {aboutStory.eyebrow}
          </p>
          <h1 className="display-5 fw-normal text-dark hero-serif mb-2">
            About Vine Aesthetics
          </h1>
          <p className="text-muted mb-0 col-lg-7">
            Physician-led medical aesthetics and holistic dermatological care
            built on clinical integrity and timeless results.
          </p>
        </div>
      </section>

  
      <section className="py-5 bg-white">
        <div className="container">
          <div className="row g-4 g-lg-5 align-items-center">
            <div className="col-12 col-lg-6">
              <div className="ratio ratio-4x3 bg-secondary-subtle overflow-hidden border">
                <img
                  src={aboutStory.imageSrc}
                  alt="Vine Aesthetics Clinic"
                  className="w-100 h-100 object-fit-cover"
                />
              </div>
            </div>

            <div className="col-12 col-lg-6">
              <p className="small text-uppercase text-gold fw-semibold mb-2">
                Our Heritage
              </p>
              <h2 className="h2 fw-normal text-dark hero-serif mb-4">
                {aboutStory.title}
              </h2>
              {aboutStory.paragraphs.map((paragraph, index) => (
                <p key={index} className="text-muted lh-lg mb-3">
                  {paragraph}
                </p>
              ))}
            </div>
          </div>
        </div>
      </section>


      <section className="bg-dark text-white py-5">
        <div className="container">
          <div className="row g-4 text-center">
            {aboutStats.map((stat) => (
              <div className="col-12 col-md-4" key={stat.id}>
                <p className="display-5 fw-normal hero-serif text-gold mb-1">
                  {stat.value}
                </p>
                <p className="small text-uppercase text-light text-opacity-75 mb-0">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>


      <section className="hero-cream border-top py-5">
        <div className="container text-center py-2">
          <h2 className="h3 fw-normal text-dark hero-serif mb-3">
            Begin Your Skin Journey With Us
          </h2>
          <p className="small text-muted mb-4">
            Explore our treatment protocols or schedule a visit to our Ortigas
            and BGC clinics.
          </p>
          <div className="d-flex flex-wrap justify-content-center gap-3">
            <Link
              to="/treatments"
              className="btn btn-dark rounded-0 text-uppercase small px-4 py-3"
            >
              Explore Treatments
            </Link>
            <Link
              to="/clinics"
              className="btn btn-outline-dark rounded-0 text-uppercase small px-4 py-3"
            >
              Visit Our Clinics
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

export default About;
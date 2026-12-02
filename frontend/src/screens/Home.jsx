import { Link } from 'react-router-dom';
import BlogCard from '../components/BlogCard';
import { topData, bottomBadges, blogPosts, leadership } from '../data/homeData';

function Home() {
  return (
    <div>
      <section className="hero-cream border-bottom py-4 py-lg-5">
        <div className="container">
          <div className="row align-items-center g-0">
            <div className="col-lg-6 py-5 pe-lg-5">
              <p className="text-uppercase small text-muted mb-3">
                —- {topData.titleLine1}
              </p>
              <h1 className="display-5 fw-normal text-dark mb-3 hero-serif">
                {topData.titleLine2}
              </h1>
              <p className="text-dark mb-4 col-lg-10">{topData.subtitle}</p>
              <div>
                <Link
                  to={topData.primaryCta.path}
                  className="btn btn-dark rounded-0 text-uppercase small px-4 py-3"
                >
                  {topData.primaryCta.label}
                </Link>
              </div>
            </div>

            <div className="col-lg-6">
              <div className="ratio ratio-4x3 bg-secondary-subtle overflow-hidden">
                <img
                  src={topData.sidePic.imageSrc}
                  alt={topData.titleLine2}
                  className="w-100 h-100 object-fit-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white border-2 border-top border-bottom border-dark py-4">
        <div className="container">
          <div className="row text-center g-3">
            {bottomBadges.map((badge) => (
              <div className="col-12 col-sm-6 col-md-6 col-lg-3" key={badge.id}>
                <span className="small text-dark">
                  <span className="me-2 text-dark">{badge.icon}</span>
                  {badge.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-5 hero-cream border-top">
        <div className="container py-2">
          <div className="row g-4 g-lg-5 align-items-center">
            <div className="col-12 col-md-5 col-lg-4">
              <div className="bg-secondary-subtle overflow-hidden border">
                <img
                  src={leadership.imageSrc}
                  alt={leadership.name}
                  className="w-100 h-100 object-fit-cover"
                />
              </div>
            </div>

            <div className="col-12 col-md-7 col-lg-8">
              <p className="small text-uppercase text-gold fw-semibold mb-2">
                {leadership.eyebrow}
              </p>
              <h2 className="h2 fw-normal text-dark hero-serif mb-1">
                Meet Our Team
              </h2>
              <p className="small text-uppercase text-dark mb-3">
                {leadership.name} — {leadership.role}
              </p>
              <p className="text-dark lh-lg mb-3">{leadership.bio}</p>
              <p className="small text-dark lh-lg mb-4">
                {leadership.staffCopy}
              </p>
              <Link
                to="/about"
                className="btn btn-outline-dark btn-sm rounded-0 text-uppercase px-4 py-2"
              >
                More About Us →
              </Link>
            </div>
          </div>
        </div>
      </section>
     
      <section className="py-5 bg-white">
        <div className="container py-4">
          <div className="d-flex justify-content-between align-items-end mb-4">
            <div>
              <p className="text-uppercase small text-muted mb-1">Journal</p>
              <h2 className="h3 fw-normal text-dark mb-0 hero-serif">
                Latest from the Blog
              </h2>
            </div>
            <Link
              to="/blog"
              className="text-dark text-uppercase small text-decoration-none border-bottom border-dark pb-1"
            >
              View All Posts
            </Link>
          </div>

          <div className="row g-4">
            {blogPosts.map((post) => (
              <div className="col-12 col-sm-6 col-md-6 col-lg-4" key={post.id}>
                <BlogCard post={post} />
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>

    
  );
  
}
     


export default Home;
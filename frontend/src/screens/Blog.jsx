import { useState } from 'react';
import BlogCard from '../components/BlogCard';
import { blogPosts } from '../data/homeData';

function Blog() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [activePost, setActivePost] = useState(null);

  const categories = ['All', ...new Set(blogPosts.map((post) => post.category))];

  const filteredPosts =
    selectedCategory === 'All'
      ? blogPosts
      : blogPosts.filter((post) => post.category === selectedCategory);

  return (
    <div>
      <section className="hero-cream border-bottom py-5">
        <div className="container py-2">
          <p className="text-uppercase small text-muted mb-2">— Journal</p>
          <h1 className="display-5 fw-normal text-dark hero-serif mb-2">
            The Vine Blog
          </h1>
          <p className="text-muted mb-0 col-lg-7">
            Stories, skincare insights, and clinic milestones from our
            physician-led team.
          </p>
        </div>
      </section>

      <section className="py-5 bg-white">
        <div className="container">
          {activePost ? (
            <div className="row justify-content-center">
              <div className="col-12 col-lg-8">
                <button
                  type="button"
                  onClick={() => setActivePost(null)}
                  className="btn btn-outline-dark btn-sm rounded-0 text-uppercase mb-4"
                >
                  ← Back to All Posts
                </button>

                <div className="d-flex gap-3 small text-muted text-uppercase mb-2">
                  <span>{activePost.category}</span>
                  <span>•</span>
                  <span>{activePost.date}</span>
                </div>

                <h2 className="h2 fw-normal text-dark hero-serif mb-4">
                  {activePost.title}
                </h2>

                <div className="ratio ratio-16x9 bg-secondary-subtle overflow-hidden mb-4">
                  <img
                    src={activePost.imageSrc}
                    alt={activePost.title}
                    className="w-100 h-100 object-fit-cover"
                  />
                </div>

                {Array.isArray(activePost.content) ? (
                  activePost.content.map((paragraph, index) => (
                    <p key={index} className="text-muted lh-lg mb-3">
                      {paragraph}
                    </p>
                  ))
                ) : (
                  <p className="text-muted lh-lg">{activePost.content}</p>
                )}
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
                {filteredPosts.map((post) => (
                  <div
                    className="col-12 col-sm-6 col-md-6 col-lg-4"
                    key={post.id}
                  >
                    <BlogCard post={post} onReadMore={setActivePost} />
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

export default Blog;
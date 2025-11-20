import React from "react";
import "./App.css";

// ==========================
// Dummy Data (inside App.jsx)
// ==========================

const data = {
  hero: {
    title: "Learn the skills that build your career",
    subtitle: "Online courses from industry experts — learn at your own pace.",
    ctas: [
      { text: "Browse Courses", href: "#" },
      { text: "Become an Instructor", href: "#" },
    ],
    image: "/images/hero.jpg", // JPEG
  },
  categories: [
    { id: 1, name: "Development", courses: 1200 },
    { id: 2, name: "Business", courses: 950 },
    { id: 3, name: "Finance & Accounting", courses: 400 },
    { id: 4, name: "IT & Software", courses: 700 },
    { id: 5, name: "Design", courses: 540 },
  ],
  courses: [
    {
      id: "c1",
      title: "React - The Complete Guide",
      instructor: "Jane Smith",
      rating: 4.7,
      price: "$19.99",
      thumbnail: "/images/react-course.png", // PNG
    },
    {
      id: "c2",
      title: "Python for Everybody",
      instructor: "Mohamed Ali",
      rating: 4.6,
      price: "$14.99",
      thumbnail: "/images/python-course.jpg", // JPEG
    },
    {
      id: "c3",
      title: "UI/UX Design Essentials",
      instructor: "Lina Brown",
      rating: 4.5,
      price: "$12.99",
      thumbnail: "/images/uiux-course.jpg", // JPEG
    },
  ],
  trustedCompanies: [
    { id: "t1", name: "Company A", logo: "/images/company-a.svg" }, // SVG
    { id: "t2", name: "Company B", logo: "/images/company-b.svg" },
    { id: "t3", name: "Company C", logo: "/images/company-c.svg" },
    { id: "t4", name: "Company D", logo: "/images/company-d.svg" },
    { id: "t5", name: "Company E", logo: "/images/company-e.svg" },
  ],
};

// ==========================
// ALL COMPONENTS IN ONE FILE
// ==========================

function Navbar() {
  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <div className="navbar-top">
          <div className="brand">
            <span className="brand-logo">U</span>
            <span className="brand-text">UdemyClone</span>
          </div>

          {/* Search bar */}
          <div className="navbar-search">
            <input
              type="text"
              placeholder="Search courses"
              className="search-input"
            />
            <button className="btn btn-primary search-btn">Search</button>
          </div>

          <nav className="nav-links">
            <a href="#">Categories</a>
            <a href="#">Udemy Business</a>
            <a href="#">Teach</a>
            <a href="#">My learning</a>
          </nav>

          <div className="nav-actions">
            <button className="btn btn-outline">Log in</button>
            <button className="btn btn-primary">Sign up</button>
          </div>
        </div>
      </div>
    </header>
  );
}

function Hero({ hero }) {
  return (
    <section className="hero">
      <div className="container hero-grid">
        <div className="hero-copy">
          <h1>{hero.title}</h1>
          <p className="lead">{hero.subtitle}</p>

          <div className="hero-ctas">
            {hero.ctas.map((cta, i) => (
              <a
                key={i}
                className={`btn ${i === 0 ? "btn-primary" : "btn-outline"}`}
                href={cta.href}
              >
                {cta.text}
              </a>
            ))}
          </div>
        </div>

        <div className="hero-media">
          <img src={hero.image} alt="Hero" />
        </div>
      </div>
    </section>
  );
}

function Categories({ categories }) {
  return (
    <section className="categories">
      <div className="container">
        <h2>Top categories</h2>

        <div className="category-list">
          {categories.map((cat) => (
            <div key={cat.id} className="category-card">
              <div className="category-icon">{cat.name[0]}</div>

              <div className="category-info">
                <div className="category-name">{cat.name}</div>
                <div className="category-count">{cat.courses} courses</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function FeaturedCourses({ courses }) {
  return (
    <section className="featured-courses">
      <div className="container">
        <h2>Featured courses</h2>

        <div className="courses-grid">
          {courses.map((course) => (
            <article key={course.id} className="course-card">
              <img
                className="course-thumb"
                src={course.thumbnail}
                alt={course.title}
              />

              <div className="course-body">
                <h3 className="course-title">{course.title}</h3>
                <p className="course-instructor">{course.instructor}</p>

                <div className="course-meta">
                  <span>⭐ {course.rating}</span>
                  <span className="price">{course.price}</span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function TrustedCompanies({ companies }) {
  return (
    <section className="trusted-companies">
      <div className="container">
        <h2>Trusted by teams at</h2>
        <p className="muted">
          Companies of all sizes — from startups to global enterprises.
        </p>

        <div className="companies-grid">
          {companies.map((c) => (
            <div key={c.id} className="company">
              <img src={c.logo} alt={c.name} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ==========================
// MAIN APP COMPONENT
// ==========================

export default function App() {
  return (
    <div className="app">
      <Navbar />
      <Hero hero={data.hero} />
      <Categories categories={data.categories} />
      <FeaturedCourses courses={data.courses} />
      <TrustedCompanies companies={data.trustedCompanies} />

      <footer className="site-footer">
        <div className="container">
          <p>Udemy clone — assignment demo. Dummy data only.</p>
        </div>
      </footer>
    </div>
  );
}

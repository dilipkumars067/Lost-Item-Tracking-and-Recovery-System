import { useNavigate } from "react-router-dom";
import "./Home.css";

function Home() {
  const navigate = useNavigate();

  const email =
    localStorage.getItem("userEmail") || "Guest";

  const initial =
    email.charAt(0).toUpperCase();

  return (
    <div className="fh-home">

      {/* NAVBAR */}

      <header className="fh-navbar">

        <div className="fh-logo">
          FoundHub
        </div>

        <nav className="fh-nav">

          <a href="#features">
            Features
          </a>

          <a href="#how">
            How It Works
          </a>

          <a href="#stats">
            Statistics
          </a>

        </nav>

        <div className="fh-user">

          <div className="fh-avatar">
            {initial}
          </div>

          <button
            className="fh-logout"
            onClick={() => {
              localStorage.clear();
              navigate("/");
            }}
          >
            Logout
          </button>

        </div>

      </header>

      {/* HERO */}

      <section className="hero-v2">

        <div className="hero-left">

          <span className="hero-badge">
            #1 Lost & Found Platform
          </span>

          <h1>
            Recover What
            <span> Matters</span>
          </h1>

          <p>
            Report, search, and recover lost
            belongings faster through our
            secure community-driven platform.
          </p>

          <div className="hero-buttons">

            <button
              className="hero-primary"
              onClick={() => navigate("/post")}
            >
              📦 Report Item
            </button>

            <button
              className="hero-secondary"
              onClick={() => navigate("/search")}
            >
              🔍 Search Items
            </button>

            <button
              className="hero-dark"
              onClick={() => navigate("/myposts")}
            >
              📋 My Posts
            </button>

          </div>

        </div>

        <div className="hero-right">

          <div className="hero-card large">

            <img
              src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=1200"
              alt=""
            />

          </div>

          <div className="floating-card">

            <h3>Recovered Today</h3>

            <span>+128 Items</span>

          </div>

        </div>

      </section>

      {/* STATS */}

      <section
        id="stats"
        className="stats-v2"
      >

        <div className="stat-box">
          <h2>12K+</h2>
          <p>Active Users</p>
        </div>

        <div className="stat-box">
          <h2>5K+</h2>
          <p>Recovered Items</p>
        </div>

        <div className="stat-box">
          <h2>98%</h2>
          <p>Success Rate</p>
        </div>

        <div className="stat-box">
          <h2>24/7</h2>
          <p>Platform Access</p>
        </div>

      </section>

      {/* HOW IT WORKS */}

      <section
        id="how"
        className="timeline"
      >

        <h2>
          How It Works
        </h2>

        <div className="timeline-grid">

          <div className="step">
            <span>01</span>
            <h3>Report Item</h3>
            <p>
              Upload item information and image.
            </p>
          </div>

          <div className="step">
            <span>02</span>
            <h3>Smart Search</h3>
            <p>
              Search matching reports instantly.
            </p>
          </div>

          <div className="step">
            <span>03</span>
            <h3>Verification</h3>
            <p>
              Verify ownership securely.
            </p>
          </div>

          <div className="step">
            <span>04</span>
            <h3>Recovery</h3>
            <p>
              Reconnect with your belongings.
            </p>
          </div>
          <p>Our Portal is a user-friendly platform designed to simplify online management and services.
It allows users to register, log in, and access features securely.
The portal provides a fast and responsive experience across different devices.
Users can manage their information, view records, and perform actions easily.
Data is stored securely using a reliable database system.
The platform focuses on efficiency, accuracy, and a smooth user experience.
Our goal is to deliver a modern, convenient, and reliable digital solution for all users.</p>

        </div>

      </section>                                                                  

      {/* FEATURES */}

      <section
        id="features"
        className="features-v2"
      >

        <h2>
          Powerful Features
        </h2>

        <div className="feature-grid">

          <div className="feature-card">
            <h3>📦 Smart Reporting</h3>

            <p>
              Quickly report lost or found items
              with photos and details.
            </p>
          </div>

          <div className="feature-card">
            <h3>🔍 Fast Search</h3>

            <p>
              Search through thousands of
              reported items instantly.
            </p>
          </div>

          <div className="feature-card">
            <h3>🛡 Secure Recovery</h3>

            <p>
              Connect owners and finders safely.
            </p>
          </div>

          <div className="feature-card">
            <h3>⚡ Real-Time Updates</h3>

            <p>
              Track item status anytime.
            </p>
          </div>

          <div className="feature-card">
            <h3>📱 Mobile Friendly</h3>

            <p>
              Access the platform from anywhere.
            </p>
          </div>

          <div className="feature-card">
            <h3>🌍 Community Driven</h3>

            <p>
              Help others recover valuables.
            </p>
          </div>

        </div>

      </section>

      {/* TRUST */}

      <section className="trust-section">

        <h2>
          Trusted Everywhere
        </h2>

        <div className="trust-grid">

          <div>🏫 Schools</div>
          <div>🎓 Universities</div>
          <div>🏢 Offices</div>
          <div>🏠 Communities</div>

        </div>

      </section>

      {/* CTA */}

      <section className="cta-section">

        <h2>
          Start Recovering Today
        </h2>

        <p>
          Join thousands of users already using
          FoundHub.
        </p>

        <button
          onClick={() => navigate("/post")}
        >
          Get Started
        </button>

      </section>

      {/* FOOTER */}

      <footer className="fh-footer">

        <h2>
          FoundHub
        </h2>

        <p>
          Recovering valuables through
          technology and community.
        </p>

        <span>
          © 2026 FoundHub. All Rights Reserved.
        </span>

      </footer>

    </div>
  );
}

export default Home;
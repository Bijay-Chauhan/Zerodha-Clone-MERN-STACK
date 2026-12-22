import React from "react";

function Hero({ searchQuery, setSearchQuery }) {
  return (
    <section className="support-hero">
      <div className="container">
        <div className="support-navbar">
          <h4>Support Portal</h4>

          <a href="/tickets" className="track-ticket-btn">
            Track tickets →
          </a>
        </div>

        <div className="row align-items-center support-hero-content">
          {/* Left Section */}
          <div className="col-md-7">
            <h1>How can we help you today?</h1>

            <p>
              Search for an answer or browse help topics to find the information
              you need.
            </p>

            <div className="support-search">
              <input
                type="text"
                placeholder="Eg: How do I open my account, activate F&O..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />

              <button type="button" aria-label="Search">
                🔍
              </button>
            </div>

            <div className="quick-links">
              <span>Quick links:</span>

              <a href="#account-opening">Track account opening</a>
              <a href="#segment-activation">Track segment activation</a>
              <a href="#intraday-margins">Intraday margins</a>
              <a href="#kite-manual">Kite user manual</a>
            </div>
          </div>

          {/* Right Section */}
          <div className="col-md-5">
            <div className="featured-card">
              <span className="featured-label">FEATURED</span>

              <h3>Important Updates</h3>

              <p>
                Find the latest announcements, platform updates and important
                information related to your trading account.
              </p>

              <a href="#announcements">Read announcements →</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;

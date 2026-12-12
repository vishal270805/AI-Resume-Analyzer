import React from 'react';
import { Link } from 'react-router-dom';

const Home = () => {
  const token = localStorage.getItem('token');

  return (
    <div className="home-container">
      {/* Hero Section */}
      <section className="hero">
        <h1 className="hero-title" style={{ color: 'var(--color-dark-brown)', fontSize: '3.5rem' }}>
          Elevate Your Resume with <i>AI-Powered</i> Precision
        </h1>
        <p className="hero-subtitle">
          Instantly analyze your CV or resume content using rule-based metrics and advanced AI feedback. Discover your strengths, identify critical weaknesses, and receive tailored career recommendations.
        </p>
        <div>
          {token ? (
            <Link to="/dashboard" className="btn btn-primary" style={{ fontSize: '1.1rem', padding: '0.9rem 2.2rem' }}>
              Go to Dashboard
            </Link>
          ) : (
            <Link to="/register" className="btn btn-primary" style={{ fontSize: '1.1rem', padding: '0.9rem 2.2rem' }}>
              Get Started for Free
            </Link>
          )}
        </div>
      </section>

      {/* Features Section */}
      <section style={{ padding: '4rem 1rem', borderTop: 'var(--border-style)' }}>
        <h2 style={{ textAlign: 'center', marginBottom: '1rem' }}>Platform Features</h2>
        <p style={{ textAlign: 'center', color: 'var(--color-coffee-brown)', marginBottom: '3rem', maxWidth: '600px', margin: '0 auto 3rem' }}>
          Our dual-engine evaluation model combines programmatic scoring logic with generative feedback.
        </p>
        
        <div className="features-grid">
          <div className="feature-card">
            <div className="feature-icon">📊</div>
            <h3 className="feature-title">Resume Scoring</h3>
            <p className="feature-desc">
              Get an instant programmatic score based on crucial sections like Education, Skills, Projects, Experience, and Certifications.
            </p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">✨</div>
            <h3 className="feature-title">AI Feedback</h3>
            <p className="feature-desc">
              Leverage Google Gemini API to scan details, parse descriptions, and provide professional software engineer role comparisons.
            </p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">💪</div>
            <h3 className="feature-title">Strength Analysis</h3>
            <p className="feature-desc">
              Understand what sections are well-formatted, what technologies stand out, and where your credentials shine.
            </p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">🔍</div>
            <h3 className="feature-title">Weakness Detection</h3>
            <p className="feature-desc">
              Find missing structural sections, weak action words, and details that hiring managers might notice.
            </p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">💡</div>
            <h3 className="feature-title">Improvement Suggestions</h3>
            <p className="feature-desc">
              Receive clear, bulleted, actionable guidelines to improve and rewrite your sections, highlighting skills gap closures.
            </p>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section style={{ padding: '4rem 2rem', backgroundColor: 'var(--color-soft-beige)', borderRadius: 'var(--radius-lg)', marginBottom: '4rem' }}>
        <div style={{ maxWidth: '800px', margin: '0 auto', textAlign: 'center' }}>
          <h2 style={{ marginBottom: '1.5rem' }}>Designed for Placement Prep & Portfolios</h2>
          <p style={{ marginBottom: '2rem', color: 'var(--color-text-primary)' }}>
            Whether you are preparing for college placements, applying to internships, or building a portfolio, having a polished resume is your first ticket to land interviews.
          </p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '2rem', marginTop: '3rem' }}>
            <div>
              <h4 style={{ color: 'var(--color-dark-brown)', fontSize: '1.3rem' }}>Easy to Share</h4>
              <p style={{ fontSize: '0.85rem' }}>Perfect to explain in developer interviews and feature on GitHub.</p>
            </div>
            <div>
              <h4 style={{ color: 'var(--color-dark-brown)', fontSize: '1.3rem' }}>Instant Results</h4>
              <p style={{ fontSize: '0.85rem' }}>Copy-paste plain text or upload .txt files to get answers in seconds.</p>
            </div>
            <div>
              <h4 style={{ color: 'var(--color-dark-brown)', fontSize: '1.3rem' }}>Historical Tracking</h4>
              <p style={{ fontSize: '0.85rem' }}>Save and compare multiple resume scores over time on your dashboard.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;

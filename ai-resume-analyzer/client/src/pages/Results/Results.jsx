import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import axios from 'axios';

const Results = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [resume, setResume] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [saveSuccess, setSaveSuccess] = useState(false);

  const token = localStorage.getItem('token');

  useEffect(() => {
    const fetchResults = async () => {
      try {
        setLoading(true);
        setError('');
        
        const config = {
          headers: {
            Authorization: `Bearer ${token}`
          }
        };

        const res = await axios.get(`http://localhost:5000/api/resumes/${id}`, config);
        
        if (res.data.success) {
          setResume(res.data.resume);
        }
      } catch (err) {
        console.error(err);
        setError('Failed to load analysis results. Please verify the URL.');
      } finally {
        setLoading(false);
      }
    };

    if (token) {
      fetchResults();
    } else {
      navigate('/login');
    }
  }, [id, token, navigate]);

  const handleSaveConfirm = () => {
    setSaveSuccess(true);
    setTimeout(() => {
      navigate('/dashboard');
    }, 1500);
  };

  if (loading) {
    return (
      <div className="loader-container">
        <div className="spinner"></div>
        <p className="loader-text">Fetching analysis results...</p>
      </div>
    );
  }

  if (error || !resume) {
    return (
      <div style={{ maxWidth: '600px', margin: '3rem auto', textAlign: 'center' }}>
        <div className="card">
          <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>⚠️</div>
          <h2>Error Loading Results</h2>
          <p style={{ color: 'var(--color-coffee-brown)', margin: '1rem 0 2rem' }}>{error || 'No analysis data found.'}</p>
          <Link to="/dashboard" className="btn btn-primary">Back to Dashboard</Link>
        </div>
      </div>
    );
  }

  return (
    <div style={{ maxWidth: '900px', margin: '1.5rem auto' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <h1 style={{ marginBottom: '0.2rem' }}>Analysis Results</h1>
          <p style={{ color: 'var(--color-coffee-brown)' }}>
            Generated on {new Date(resume.createdAt).toLocaleDateString('en-US', {
              month: 'long',
              day: 'numeric',
              year: 'numeric',
              hour: '2-digit',
              minute: '2-digit'
            })}
          </p>
        </div>
        <div style={{ display: 'flex', gap: '1rem' }}>
          <button onClick={handleSaveConfirm} className="btn btn-primary">
            Save Analysis
          </button>
          <Link to="/analyze" className="btn btn-secondary">
            Analyze Another Resume
          </Link>
        </div>
      </div>

      {saveSuccess && (
        <div className="alert" style={{ backgroundColor: 'var(--color-soft-beige)', border: '1px solid var(--color-warm-brown)', color: 'var(--color-dark-brown)', textAlign: 'center' }}>
          ✓ Analysis saved successfully. Redirecting to dashboard...
        </div>
      )}

      {/* Score Block */}
      <div className="card" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', marginBottom: '2.5rem', padding: '2.5rem' }}>
        <h2 style={{ fontSize: '1.8rem', color: 'var(--color-dark-brown)', marginBottom: '0.5rem' }}>Resume Score</h2>
        <p style={{ color: 'var(--color-coffee-brown)', fontSize: '0.9rem', maxWidth: '500px' }}>
          This score is programmatically calculated using structural rules for education, skills, projects, certifications, and experience.
        </p>

        <div className="score-circle-container">
          <div className="score-circle">
            <span className="score-value">{resume.score}</span>
            <span className="score-total">/ 100</span>
          </div>
        </div>

        <div style={{ fontSize: '1.1rem', fontWeight: 600, color: 'var(--color-dark-brown)' }}>
          {resume.score >= 80 ? 'Excellent Structuring!' : resume.score >= 50 ? 'Average Structuring - Needs Improvement' : 'Weak Structuring - Critical Additions Required'}
        </div>
      </div>

      {/* Strengths & Weaknesses Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(380px, 1fr))', gap: '2rem', marginBottom: '2rem' }}>
        {/* Strengths Card */}
        <div className="card" style={{ backgroundColor: 'var(--color-white)' }}>
          <span className="section-badge badge-strengths">Strengths</span>
          <h3 style={{ color: 'var(--color-dark-brown)', borderBottom: '1px solid var(--color-light-beige)', paddingBottom: '0.5rem', marginBottom: '1rem' }}>
            What you did well:
          </h3>
          
          {resume.strengths && resume.strengths.length > 0 ? (
            <ul className="bullet-list">
              {resume.strengths.map((str, idx) => (
                <li key={idx}>{str}</li>
              ))}
            </ul>
          ) : (
            <p style={{ fontStyle: 'italic', fontSize: '0.9rem' }}>No strengths noted.</p>
          )}
        </div>

        {/* Weaknesses Card */}
        <div className="card" style={{ backgroundColor: 'var(--color-white)' }}>
          <span className="section-badge badge-weaknesses">Weaknesses</span>
          <h3 style={{ color: 'var(--color-dark-brown)', borderBottom: '1px solid var(--color-light-beige)', paddingBottom: '0.5rem', marginBottom: '1rem' }}>
            Areas of improvement:
          </h3>
          
          {resume.weaknesses && resume.weaknesses.length > 0 ? (
            <ul className="bullet-list">
              {resume.weaknesses.map((weak, idx) => (
                <li key={idx}>{weak}</li>
              ))}
            </ul>
          ) : (
            <p style={{ fontStyle: 'italic', fontSize: '0.9rem' }}>No significant weaknesses noted.</p>
          )}
        </div>
      </div>

      {/* Suggestions Card */}
      <div className="card" style={{ marginBottom: '2rem' }}>
        <h3 style={{ color: 'var(--color-dark-brown)', borderBottom: '1px solid var(--color-light-beige)', paddingBottom: '0.5rem', marginBottom: '1.5rem' }}>
          Actionable Suggestions
        </h3>
        
        {resume.suggestions && resume.suggestions.length > 0 ? (
          <ul className="bullet-list">
            {resume.suggestions.map((sug, idx) => (
              <li key={idx}>{sug}</li>
            ))}
          </ul>
        ) : (
          <p style={{ fontStyle: 'italic', fontSize: '0.9rem' }}>No suggestions recorded.</p>
        )}
      </div>

      {/* Career Advice Card */}
      {resume.careerAdvice && (
        <div className="card" style={{ backgroundColor: 'var(--color-soft-beige)', border: '1px solid var(--color-light-beige)' }}>
          <h3 style={{ color: 'var(--color-dark-brown)', borderBottom: '1px solid var(--color-light-beige)', paddingBottom: '0.5rem', marginBottom: '1rem' }}>
            AI Career Guidance
          </h3>
          <p style={{ fontSize: '0.95rem', color: 'var(--color-text-primary)', lineHeight: '1.7', whiteSpace: 'pre-line' }}>
            {resume.careerAdvice}
          </p>
        </div>
      )}

      {/* Source Resume Content Accordion (optional, good to check) */}
      <div className="card" style={{ marginTop: '2.5rem', padding: '1.5rem' }}>
        <details>
          <summary style={{ cursor: 'pointer', fontWeight: 600, color: 'var(--color-coffee-brown)' }}>
            Show Submitted Resume Text
          </summary>
          <pre style={{
            marginTop: '1rem',
            padding: '1rem',
            backgroundColor: 'var(--color-cream-beige)',
            borderRadius: 'var(--radius-md)',
            fontSize: '0.85rem',
            overflowX: 'auto',
            fontFamily: 'monospace',
            whiteSpace: 'pre-wrap'
          }}>
            {resume.resumeText}
          </pre>
        </details>
      </div>
    </div>
  );
};

export default Results;

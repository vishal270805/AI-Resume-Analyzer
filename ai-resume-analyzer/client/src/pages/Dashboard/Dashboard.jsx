import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';

const Dashboard = () => {
  const navigate = useNavigate();
  const [stats, setStats] = useState({ totalAnalyses: 0, averageScore: 0 });
  const [resumes, setResumes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  
  const user = JSON.parse(localStorage.getItem('user') || '{}');
  const token = localStorage.getItem('token');

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        setError('');
        
        const config = {
          headers: {
            Authorization: `Bearer ${token}`
          }
        };

        // Fetch stats
        const statsRes = await axios.get('http://localhost:5000/api/profile/stats', config);
        if (statsRes.data.success) {
          setStats(statsRes.data.stats);
        }

        // Fetch user resumes
        const resumesRes = await axios.get('http://localhost:5000/api/resumes/my-resumes', config);
        if (resumesRes.data.success) {
          setResumes(resumesRes.data.resumes);
        }
      } catch (err) {
        console.error(err);
        setError('Failed to fetch dashboard data. Please try again.');
      } finally {
        setLoading(false);
      }
    };

    if (token) {
      fetchData();
    } else {
      navigate('/login');
    }
  }, [token, navigate]);

  if (loading) {
    return (
      <div className="loader-container">
        <div className="spinner"></div>
        <p className="loader-text">Loading your dashboard...</p>
      </div>
    );
  }

  return (
    <div className="dashboard-container">
      {/* Welcome Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2.5rem', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <h1 style={{ marginBottom: '0.2rem' }}>Welcome, {stats.name || user.name || 'User'}!</h1>
          <p style={{ color: 'var(--color-coffee-brown)' }}>Here is your resume performance summary.</p>
        </div>
        <Link to="/analyze" className="btn btn-primary" style={{ display: 'inline-flex', gap: '0.5rem', alignItems: 'center' }}>
          <span>+</span> Analyze Resume
        </Link>
      </div>

      {error && <div className="alert">{error}</div>}

      {/* Metrics Grid */}
      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-number">{stats.totalAnalyses}</div>
          <div className="stat-label">Total Resumes Analyzed</div>
        </div>
        <div className="stat-card">
          <div className="stat-number">{stats.averageScore}/100</div>
          <div className="stat-label">Average Resume Score</div>
        </div>
      </div>

      {/* Recent Analyses List */}
      <div style={{ marginTop: '3rem' }}>
        <h2 style={{ marginBottom: '1.5rem' }}>Recent Analyses</h2>
        
        {resumes.length === 0 ? (
          <div className="card" style={{ textAlign: 'center', padding: '3.5rem 2rem' }}>
            <div style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>📄</div>
            <h3>No Resumes Analyzed Yet</h3>
            <p style={{ color: 'var(--color-coffee-brown)', marginBottom: '1.5rem', maxWidth: '400px', margin: '0.5rem auto 1.5rem' }}>
              Upload your resume or paste its text to get a comprehensive score and feedback.
            </p>
            <Link to="/analyze" className="btn btn-primary">
              Analyze First Resume
            </Link>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem' }}>
            {resumes.map((resume) => (
              <div
                key={resume._id}
                className="card"
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  padding: '1.5rem 2rem',
                  gap: '1.5rem',
                  flexWrap: 'wrap'
                }}
              >
                <div style={{ flex: '1', minWidth: '250px' }}>
                  <h4 style={{ marginBottom: '0.5rem', fontSize: '1.15rem' }}>
                    Analysis - {new Date(resume.createdAt).toLocaleDateString('en-US', {
                      month: 'short',
                      day: 'numeric',
                      year: 'numeric',
                      hour: '2-digit',
                      minute: '2-digit'
                    })}
                  </h4>
                  <p style={{
                    fontSize: '0.85rem',
                    color: 'var(--color-coffee-brown)',
                    whiteSpace: 'nowrap',
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                    maxWidth: '450px'
                  }}>
                    {resume.resumeText.substring(0, 120)}...
                  </p>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '2rem' }}>
                  <div style={{ textAlign: 'center' }}>
                    <div style={{
                      fontFamily: 'var(--font-heading)',
                      fontSize: '1.5rem',
                      fontWeight: '800',
                      color: 'var(--color-dark-brown)'
                    }}>
                      {resume.score}/100
                    </div>
                    <div style={{ fontSize: '0.7rem', color: 'var(--color-coffee-brown)', textTransform: 'uppercase' }}>
                      Score
                    </div>
                  </div>
                  
                  <Link to={`/results/${resume._id}`} className="btn btn-secondary" style={{ padding: '0.6rem 1.2rem' }}>
                    View Results
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;

import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const ResumeAnalyzer = () => {
  const navigate = useNavigate();
  const [resumeText, setResumeText] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [activeTab, setActiveTab] = useState('paste'); // 'paste' or 'upload'

  const token = localStorage.getItem('token');

  // Sample Resume template to help users test
  const handleLoadTemplate = () => {
    const template = `Education:
B.Tech Computer Science

Skills:
HTML, CSS, JavaScript, React

Projects:
Portfolio Website
Task Manager App

Experience:
Fresher

Certifications:
Web Development`;
    setResumeText(template);
  };

  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    if (file.type !== 'text/plain' && !file.name.endsWith('.txt')) {
      setError('Please upload a plain text (.txt) file only.');
      return;
    }

    setError('');
    const reader = new FileReader();
    reader.onload = (event) => {
      setResumeText(event.target.result);
    };
    reader.onerror = () => {
      setError('Failed to read file. Please try again or copy-paste the text.');
    };
    reader.readAsText(file);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!resumeText.trim()) {
      setError('Please paste or upload some resume content first.');
      return;
    }

    try {
      setLoading(true);
      const config = {
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        }
      };

      const res = await axios.post(
        'http://localhost:5000/api/resumes/analyze',
        { resumeText },
        config
      );

      if (res.data.success) {
        // Redirect to results page for the analyzed resume
        navigate(`/results/${res.data.analysis._id}`);
      }
    } catch (err) {
      console.error(err);
      setError(err.response?.data?.message || 'Error occurred during resume analysis.');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="loader-container" style={{ minHeight: '60vh' }}>
        <div className="spinner"></div>
        <p className="loader-text">Analyzing your resume details...</p>
        <p style={{ color: 'var(--color-coffee-brown)', fontSize: '0.85rem', marginTop: '0.5rem', fontStyle: 'italic' }}>
          Consulting AI Engine & evaluating requirements. Please wait.
        </p>
      </div>
    );
  }

  return (
    <div style={{ maxWidth: '800px', margin: '1.5rem auto' }}>
      <h1 style={{ marginBottom: '0.5rem', textAlign: 'center' }}>Analyze Resume</h1>
      <p style={{ color: 'var(--color-coffee-brown)', textAlign: 'center', marginBottom: '2.5rem' }}>
        Submit details below to check programmatic scoring and get structural AI recommendations.
      </p>

      {error && <div className="alert">{error}</div>}

      <div className="card">
        {/* Navigation Tabs */}
        <div style={{ display: 'flex', borderBottom: 'var(--border-style)', marginBottom: '2rem', gap: '1rem' }}>
          <button
            onClick={() => setActiveTab('paste')}
            className="btn"
            style={{
              background: 'transparent',
              borderBottom: activeTab === 'paste' ? '2.5px solid var(--color-warm-brown)' : 'none',
              color: activeTab === 'paste' ? 'var(--color-dark-brown)' : 'var(--color-text-primary)',
              borderRadius: '0',
              fontWeight: 600,
              padding: '0.75rem 1rem'
            }}
          >
            Paste Text Content
          </button>
          <button
            onClick={() => setActiveTab('upload')}
            className="btn"
            style={{
              background: 'transparent',
              borderBottom: activeTab === 'upload' ? '2.5px solid var(--color-warm-brown)' : 'none',
              color: activeTab === 'upload' ? 'var(--color-dark-brown)' : 'var(--color-text-primary)',
              borderRadius: '0',
              fontWeight: 600,
              padding: '0.75rem 1rem'
            }}
          >
            Upload .txt File
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          {activeTab === 'paste' ? (
            <div className="form-group">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
                <label className="form-label" style={{ marginBottom: '0' }}>Paste Resume Text</label>
                <button
                  type="button"
                  onClick={handleLoadTemplate}
                  className="btn btn-secondary"
                  style={{ padding: '0.25rem 0.75rem', fontSize: '0.75rem', fontWeight: 500 }}
                >
                  Load Demo Template
                </button>
              </div>
              <textarea
                className="form-control"
                rows="12"
                value={resumeText}
                onChange={(e) => setResumeText(e.target.value)}
                placeholder="Paste your education, skills, projects, certifications, and experience details here..."
                style={{ fontFamily: 'monospace', fontSize: '0.9rem', lineHeight: '1.4' }}
              />
            </div>
          ) : (
            <div className="form-group" style={{ padding: '2rem 1rem', border: '2px dashed var(--color-light-beige)', borderRadius: 'var(--radius-md)', textAlign: 'center', marginBottom: '2rem' }}>
              <div style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>📁</div>
              <h4 style={{ marginBottom: '0.5rem' }}>Select Plain Text File</h4>
              <p style={{ color: 'var(--color-coffee-brown)', fontSize: '0.85rem', marginBottom: '1.5rem' }}>
                Only plain text (.txt) files are supported. Maximum file size: 2MB.
              </p>
              
              <input
                type="file"
                accept=".txt"
                onChange={handleFileUpload}
                style={{ display: 'none' }}
                id="file-upload-input"
              />
              <label htmlFor="file-upload-input" className="btn btn-secondary" style={{ cursor: 'pointer' }}>
                Browse File
              </label>

              {resumeText && (
                <div style={{ marginTop: '2rem', textAlign: 'left' }}>
                  <h4 style={{ marginBottom: '0.5rem' }}>File Loaded Successfully (Preview):</h4>
                  <textarea
                    className="form-control"
                    rows="6"
                    value={resumeText}
                    onChange={(e) => setResumeText(e.target.value)}
                    style={{ fontFamily: 'monospace', fontSize: '0.85rem' }}
                  />
                </div>
              )}
            </div>
          )}

          <div style={{ display: 'flex', gap: '1rem', marginTop: '2rem' }}>
            <button
              type="submit"
              className="btn btn-primary"
              style={{ flex: 1, padding: '1rem' }}
            >
              Analyze Resume
            </button>
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => navigate('/dashboard')}
              style={{ padding: '1rem 1.5rem' }}
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ResumeAnalyzer;

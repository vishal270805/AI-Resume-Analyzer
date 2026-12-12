
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const Profile = () => {
  const navigate = useNavigate();
  const [profileData, setProfileData] = useState({
    name: '',
    email: '',
    createdAt: '',
    totalAnalyses: 0,
    averageScore: 0
  });
  const [isEditing, setIsEditing] = useState(false);
  const [editName, setEditName] = useState('');
  const [editEmail, setEditEmail] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  const token = localStorage.getItem('token');

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        setLoading(true);
        setError('');

        const config = {
          headers: {
            Authorization: `Bearer ${token}`
          }
        };

        const res = await axios.get(
          `${import.meta.env.VITE_API_URL}/api/profile/stats`,
          config
        );

        if (res.data.success) {
          const { name, email, createdAt, totalAnalyses, averageScore } = res.data.stats;
          setProfileData({ name, email, createdAt, totalAnalyses, averageScore });
          setEditName(name);
          setEditEmail(email);
        }
      } catch (err) {
        console.error(err);
        setError('Failed to fetch profile details.');
      } finally {
        setLoading(false);
      }
    };

    if (token) {
      fetchProfile();
    } else {
      navigate('/login');
    }
  }, [token, navigate]);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/');
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    setError('');
    setSuccessMsg('');

    if (!editName.trim() || !editEmail.trim()) {
      setError('Name and Email cannot be empty.');
      return;
    }

    try {
      const config = {
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        }
      };

      const res = await axios.put(
        `${import.meta.env.VITE_API_URL}/api/profile/update`,
        { name: editName, email: editEmail },
        config
      );

      if (res.data.success) {
        setSuccessMsg('Profile updated successfully.');
        setProfileData((prev) => ({
          ...prev,
          name: res.data.user.name,
          email: res.data.user.email
        }));

        // Sync user in localStorage
        localStorage.setItem('user', JSON.stringify({
          _id: res.data.user._id,
          name: res.data.user.name,
          email: res.data.user.email
        }));

        setIsEditing(false);
      }
    } catch (err) {
      console.error(err);
      setError(err.response?.data?.message || 'Failed to update profile.');
    }
  };

  if (loading) {
    return (
      <div className="loader-container">
        <div className="spinner"></div>
        <p className="loader-text">Loading profile stats...</p>
      </div>
    );
  }

  return (
    <div style={{ maxWidth: '650px', margin: '2rem auto' }}>
      <h1 style={{ marginBottom: '1.5rem', textAlign: 'center' }}>My Profile</h1>

      {error && <div className="alert">{error}</div>}
      {successMsg && (
        <div className="alert" style={{ backgroundColor: 'var(--color-soft-beige)', border: '1px solid var(--color-warm-brown)', color: 'var(--color-dark-brown)' }}>
          ✓ {successMsg}
        </div>
      )}

      <div className="card">
        {isEditing ? (
          <form onSubmit={handleUpdate}>
            <h3 style={{ marginBottom: '1.5rem', borderBottom: '1px solid var(--color-light-beige)', paddingBottom: '0.5rem' }}>
              Edit Details
            </h3>

            <div className="form-group">
              <label className="form-label" htmlFor="edit-name">Full Name</label>
              <input
                type="text"
                id="edit-name"
                className="form-control"
                value={editName}
                onChange={(e) => setEditName(e.target.value)}
              />
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="edit-email">Email Address</label>
              <input
                type="email"
                id="edit-email"
                className="form-control"
                value={editEmail}
                onChange={(e) => setEditEmail(e.target.value)}
              />
            </div>

            <div style={{ display: 'flex', gap: '1rem', marginTop: '2rem' }}>
              <button type="submit" className="btn btn-primary" style={{ flex: 1 }}>
                Save Changes
              </button>
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => {
                  setIsEditing(false);
                  setEditName(profileData.name);
                  setEditEmail(profileData.email);
                  setError('');
                }}
                style={{ padding: '0.75rem 1.5rem' }}
              >
                Cancel
              </button>
            </div>
          </form>
        ) : (
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem', borderBottom: '1px solid var(--color-light-beige)', paddingBottom: '0.5rem' }}>
              <h3 style={{ margin: 0 }}>Account Information</h3>
              <button
                onClick={() => setIsEditing(true)}
                className="btn btn-secondary"
                style={{ padding: '0.4rem 0.9rem', fontSize: '0.8rem', fontWeight: 500 }}
              >
                Edit Profile
              </button>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '1rem', marginBottom: '2rem' }}>
              <div style={{ fontWeight: 600, color: 'var(--color-coffee-brown)' }}>Full Name:</div>
              <div>{profileData.name}</div>

              <div style={{ fontWeight: 600, color: 'var(--color-coffee-brown)' }}>Email:</div>
              <div style={{ wordBreak: 'break-all' }}>{profileData.email}</div>

              <div style={{ fontWeight: 600, color: 'var(--color-coffee-brown)' }}>Member Since:</div>
              <div>
                {new Date(profileData.createdAt).toLocaleDateString('en-US', {
                  month: 'long',
                  day: 'numeric',
                  year: 'numeric'
                })}
              </div>
            </div>

            <h3 style={{ marginBottom: '1rem', borderBottom: '1px solid var(--color-light-beige)', paddingBottom: '0.5rem' }}>
              Resume Statistics
            </h3>

            <div className="stats-grid" style={{ gap: '1rem', marginBottom: '2.5rem' }}>
              <div className="stat-card" style={{ padding: '1rem' }}>
                <div className="stat-number" style={{ fontSize: '2rem' }}>{profileData.totalAnalyses}</div>
                <div className="stat-label" style={{ fontSize: '0.7rem' }}>Total Analyzed</div>
              </div>
              <div className="stat-card" style={{ padding: '1rem' }}>
                <div className="stat-number" style={{ fontSize: '2rem' }}>{profileData.averageScore}/100</div>
                <div className="stat-label" style={{ fontSize: '0.7rem' }}>Average Score</div>
              </div>
            </div>

            <div style={{ display: 'flex', gap: '1rem', borderTop: '1px solid var(--color-light-beige)', paddingTop: '1.5rem' }}>
              <button
                onClick={handleLogout}
                className="btn btn-danger btn-block"
              >
                Log Out of Account
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Profile;

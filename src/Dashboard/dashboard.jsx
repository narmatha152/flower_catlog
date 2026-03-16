import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { getDesigns, deleteDesign } from '../servise';
import ImageCarousel from '../components/ImageCarousel';
import { FiEdit2, FiTrash2, FiPlus } from 'react-icons/fi';
import './dashboard.css';

const Dashboard = () => {
  const [designs, setDesigns] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) {
      navigate('/admin/login');
      return;
    }
    
    const fetchDesigns = async () => {
      try {
        setLoading(true);
        const data = await getDesigns();
        setDesigns(data);
      } catch (err) {
        setError('Failed to fetch designs. You might need to login again.');
        if (err.response && err.response.status === 401) {
          localStorage.removeItem('token');
          navigate('/admin/login');
        }
      } finally {
        setLoading(false);
      }
    };

    fetchDesigns();
  }, [navigate]);

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this design?')) {
      try {
        await deleteDesign(id);
        setDesigns(designs.filter(d => (d._id || d.id) !== id));
      } catch (err) {
        console.error('Failed to delete design:', err);
        alert('Failed to delete design');
      }
    }
  };

  if (loading) return <div className="spinner" style={{marginTop: '4rem'}}></div>;

  return (
    <div className="dashboard-container">
      <div className="dashboard-header">
        <h1 className="dashboard-title">Dashboard</h1>
        <Link to="/add-design" className="auth-btn" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', textDecoration: 'none' }}>
          <FiPlus /> Add Design
        </Link>
      </div>

      {error && <div className="error-message" style={{marginBottom: '1rem'}}>{error}</div>}

      {designs.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '4rem 1rem', color: 'var(--text-muted)' }}>
          <p>No designs found. Adding some!</p>
        </div>
      ) : (
        <div className="dashboard-grid">
          {designs.map((design) => {
             const id = design._id || design.id;
             return (
              <div key={id} className="design-card">
                <ImageCarousel images={design.images} />
                <div className="card-content">
                  <h3 className="card-title">{design.title}</h3>
                  <div className="admin-actions">
                    <button className="edit-btn" onClick={() => navigate(`/edit-design/${id}`, { state: { design } })}>
                      <FiEdit2 /> Edit
                    </button>
                    <button className="delete-btn" onClick={() => handleDelete(id)}>
                      <FiTrash2 /> Delete
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default Dashboard;

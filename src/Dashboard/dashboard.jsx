import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { getDesigns, deleteDesign } from '../servise';
import ImageCarousel from '../components/ImageCarousel';
import { FiEdit2, FiTrash2, FiPlus, FiArrowLeft } from 'react-icons/fi';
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

  if (loading) return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '60vh' }}>
        <div className="spinner"></div>
        <p style={{ color: 'var(--text-secondary)', marginTop: '1rem', fontWeight: 500 }}>Loading your catalog...</p>
    </div>
  );

  return (  
    <div className="container-dashboard">
      <div className="dashboard-header">
        {/* <div>
            <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-secondary)', marginBottom: '0.5rem', fontSize: '0.85rem', fontWeight: 600 }}>
                <FiArrowLeft /> View Live Catalog
            </Link>
            <h1 className="dashboard-title">Design Management</h1>
        </div> */}
        {/* <Link to="/add-design" className="auth-btn" style={{ width: 'auto', display: 'flex', alignItems: 'center', gap: '0.6rem', padding: '0.8rem 1.5rem', textDecoration: 'none' }}>
          <FiPlus size={20} /> <span style={{ display: 'inline' }}>New Design</span>
        </Link> */}
      </div>

      {error && <div className="error-message" style={{ marginBottom: '2rem' }}>{error}</div>}

      {designs.length === 0 ? (
        <div className="card" style={{ textAlign: 'center', padding: '5rem 2rem', background: 'white' }}>
          <div style={{ background: 'var(--background)', width: '80px', height: '80px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1.5rem', color: 'var(--primary)' }}>
            <FiPlus size={40} />
          </div>
          <h2 style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>No flowers yet!</h2>
          <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem' }}>Your catalog is empty. Start by adding your first floral design.</p>
          <Link to="/add-design" className="auth-btn" style={{ width: 'auto', display: 'inline-flex', padding: '0.9rem 2.5rem' }}>
            Add Your First Design
          </Link>
        </div>
      ) : (
        <div className="flex-row">
          {designs.map((design) => {
             const id = design._id || design.id;
             return (
              <div key={id} className="col-lg-2 col-md-3 col-sm-4 col-6">
                <div className="design-card">
                  <ImageCarousel images={design.images} />
                  <div className="card-content">
                    <h3 className="card-title">{design.title}</h3>
                    {design.description && <p className="card-description">{design.description}</p>}
                    <div className="admin-actions">
                      <button className="edit-btn" onClick={() => navigate(`/edit-design/${id}`, { state: { design } })}>
                        <FiEdit2 size={14} /> Edit
                      </button>
                      <button className="delete-btn" onClick={() => handleDelete(id)}>
                        <FiTrash2 size={14} /> Delete
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      <style>{`
        @media (max-width: 640px) {
            .dashboard-header {
                flex-direction: column;
                align-items: flex-start;
                gap: 1.5rem;
            }
            .auth-btn {
                width: 100%;
                justify-content: center;
            }
        }
      `}</style>
    </div>
  );
};

export default Dashboard;

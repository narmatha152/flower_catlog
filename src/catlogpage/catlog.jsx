import React, { useState, useCallback, useEffect } from 'react';
import { getDesigns } from '../servise';
import DesignCard from '../components/DesignCard';
import './catlog.css';

const Catalog = () => {
  const [designs, setDesigns] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchDesigns = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await getDesigns();
      setDesigns(data);
    } catch (err) {
      console.error('Error fetching designs:', err);
      setError('Failed to load catalog. Please try again later.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchDesigns();
  }, [fetchDesigns]);

  if (loading) {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', height: '60vh' }}>
        <div className="spinner"></div>
        <p style={{ color: 'var(--text-secondary)', marginTop: '1rem', fontWeight: 500 }}>Fetching beautiful designs...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div style={{ textAlign: 'center', padding: '4rem 1.5rem', maxWidth: '400px', margin: '0 auto' }}>
        <div style={{ background: '#FFF5F5', color: '#C53030', padding: '1.5rem', borderRadius: '12px', marginBottom: '1.5rem' }}>
            <p style={{ fontWeight: 600 }}>{error}</p>
        </div>
        <button
          onClick={fetchDesigns}
          className="btn-primary"
          style={{ width: '100%' }}
        >
          Try Again
        </button>
      </div>
    );
  }

  if (designs.length === 0) {
    return (
      <div style={{ textAlign: 'center', padding: '6rem 1.5rem', color: 'var(--text-secondary)' }}>
        <div style={{ fontSize: '3rem', marginBottom: '1rem', opacity: 0.5 }}>🌸</div>
        <h2 style={{ color: 'var(--text-primary)', marginBottom: '0.5rem' }}>Catalog Coming Soon</h2>
        <p>We are currently updating our collection with new floral designs.</p>
      </div>
    );
  }

  return (
    <div className="gallery-container">
      <div className="flex-row">
        {designs.map((design) => (
          <div key={design._id || design.id} className="col-lg-2 col-md-3 col-sm-4 col-6">
             <DesignCard design={design} />
          </div>
        ))}
      </div>
    </div>
  );
};

export default Catalog;

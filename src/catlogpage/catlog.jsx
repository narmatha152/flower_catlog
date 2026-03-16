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
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '50vh' }}>
        <div className="spinner"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div style={{ textAlign: 'center', padding: '2rem', color: '#ef4444' }}>
        <p>{error}</p>
        <button
          onClick={fetchDesigns}
          style={{ marginTop: '1rem', padding: '0.5rem 1rem', background: '#e5e7eb', borderRadius: '4px', cursor: 'pointer' }}
        >
          Retry
        </button>
      </div>
    );
  }

  if (designs.length === 0) {
    return (
      <div style={{ textAlign: 'center', padding: '4rem 1rem', color: 'var(--text-muted)' }}>
        <p>No designs available yet.</p>
      </div>
    );
  }

  return (
    <div className="gallery-container">
      <div className="gallery-grid">
        {designs.map((design) => (
          <DesignCard key={design._id || design.id} design={design} />
        ))}
      </div>
    </div>
  );
};

export default Catalog;

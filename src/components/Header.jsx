import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FiPlus, FiPhone, FiLogOut, FiMenu } from 'react-icons/fi';

const Header = () => {
  const navigate = useNavigate();
  const token = localStorage.getItem('token');
  const phoneNumber = "8682915298";

  const handleLogout = () => {
    localStorage.removeItem('token');
    navigate('/admin/login');
  };

  return (
    <header className="header">
      <div className="header-content">
        <Link to="/" className="header-logo">
          FLORAL<span>CATALOG</span>
        </Link>
        <div className="header-actions">
          <div className="phone-number" style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'white', fontWeight: 600, marginRight: '1.5rem', cursor: 'default', opacity: 0.95, transition: 'opacity 0.2s' }}>
            <FiPhone size={18} /> <span>{phoneNumber}</span>
          </div>
          {token && (
            <>
              <Link to="/dashboard" className="nav-link" style={{ color: 'white', fontWeight: 600, marginRight: '1rem', fontSize: '0.95rem', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                Dashboard
              </Link>
              <Link to="/add-design" className="add-btn" aria-label="Add Design" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', width: '38px', height: '38px', borderRadius: '50%', background: 'rgba(255,255,255,0.2)', color: 'white', transition: 'all 0.2s' }}>
                <FiPlus size={22} />
              </Link>
              <button onClick={handleLogout} className="logout-btn" aria-label="Logout" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', width: '38px', height: '38px', borderRadius: '50%', background: 'rgba(255,255,255,0.2)', color: 'white', transition: 'all 0.2s', marginLeft: '0.75rem' }}>
                <FiLogOut size={20} />
              </button>
            </>
          )}
        </div>
      </div>
      <style >{`
        .header-logo span {
          font-weight: 300;
          opacity: 0.9;
          margin-left: 2px;
        }
        .add-btn:hover, .logout-btn:hover {
          background: rgba(255,255,255,0.3) !important;
          transform: scale(1.05);
        }
      `}</style>
    </header>
  );
};

export default Header;

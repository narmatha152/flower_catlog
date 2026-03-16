import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FiPlus, FiPhone, FiLogOut } from 'react-icons/fi';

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
          Flower Catalog
        </Link>
        <div className="header-actions">
          {token ? (
            <>
              <Link to="/add-design" className="add-btn" aria-label="Add Design">
                <FiPlus />
              </Link>
              <button onClick={handleLogout} className="add-btn" style={{ background: '#ef4444' }} aria-label="Logout">
                <FiLogOut />
              </button>
            </>
          ) : null}
          <div className="phone-number">
            <FiPhone /> {phoneNumber}
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;

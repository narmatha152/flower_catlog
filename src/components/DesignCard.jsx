import React from 'react';
import { FiPhone } from 'react-icons/fi';
import { FaWhatsapp } from 'react-icons/fa';
import ImageCarousel from './ImageCarousel';

const DesignCard = ({ design }) => {
  const phoneNumber = "918682915298"; // WhatsApp format

  const handleCall = () => {
    window.location.href = `tel:+918682915298`;
  };

  const handleWhatsApp = () => {
    window.open(`https://wa.me/${phoneNumber}`, '_blank');
  };

  return (
    <div className="design-card">
      <ImageCarousel images={design.images} />
      <div className="card-content">
        <h3 className="card-title">{design.title}</h3>
        {design.description && <p className="card-description">{design.description}</p>}
        <div className="card-actions">
          <button onClick={handleCall} className="action-btn call-btn">
            <FiPhone /> Call
          </button>
          <button onClick={handleWhatsApp} className="action-btn whatsapp-btn">
            <FaWhatsapp size={18} /> WhatsApp
          </button>
        </div>
      </div>
    </div>
  );
};

export default DesignCard;

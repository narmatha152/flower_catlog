import React from 'react';
import { FiPhone } from 'react-icons/fi';
import { FaWhatsapp } from 'react-icons/fa';
import ImageCarousel from './ImageCarousel';

const DesignCard = ({ design }) => {
  const phoneNumber = "918682915298"; // WhatsApp format

  const handleCall = () => {
    window.location.href = `tel:+918682915298`;
  };

  const handleWhatsApp = async () => {
    const mainImage = design.images && design.images.length > 0 ? design.images[0] : null;
    const shareTitle = `Flower Design: ${design.title}`;
    const shareText = `Check out this design from Floral Catalog! \n\n${design.description || ''}`;

    // Try Web Share API (Produces the "Just a Photo" look you want)
    if (navigator.share && mainImage) {
      try {
        const response = await fetch(mainImage);
        const blob = await response.blob();
        const file = new File([blob], 'design.jpg', { type: blob.type });

        if (navigator.canShare && navigator.canShare({ files: [file] })) {
          await navigator.share({
            files: [file],
            title: shareTitle,
            text: shareText,
          });
          return; 
        }
      } catch (err) {
        console.warn('Native share failed...', err);
      }
    }

    // Fallback for Desktop (Shows the link, but live sites will show a preview photo)
    const whatsappMsg = encodeURIComponent(`${shareTitle}\n${shareText}\n\nView Image: ${mainImage}`);
    window.open(`https://wa.me/${phoneNumber}?text=${whatsappMsg}`, '_blank');
  };

  return (
    <div className="design-card">
      <ImageCarousel images={design.images} />
      <div className="card-content">
        <h3 className="card-title">{design.title}</h3>
        {design.description && <p className="card-description">{design.description}</p>}
        <div className="card-actions">
          <button onClick={handleCall} className="action-btn call-btn">
            <FiPhone size={16} /> <span>Call</span>
          </button>
          <button onClick={handleWhatsApp} className="action-btn whatsapp-btn">
            <FaWhatsapp size={18} /> <span>WhatsApp</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default DesignCard;

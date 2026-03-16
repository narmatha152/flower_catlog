import React, { useState } from 'react';
import { FiChevronLeft, FiChevronRight } from 'react-icons/fi';

const ImageCarousel = ({ images }) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  if (!images || images.length === 0) {
    return (
      <div className="image-carousel flex items-center justify-center bg-gray-100">
        <span className="text-gray-400">No image</span>
      </div>
    );
  }

  const handlePrev = (e) => {
    e.stopPropagation();
    setCurrentIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  const handleNext = (e) => {
    e.stopPropagation();
    setCurrentIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  };

  return (
    <div className="image-carousel">
      <img src={images[currentIndex]} alt={`Design preview ${currentIndex + 1}`} className="main-image" />
      
      {images.length > 1 && (
        <>
          <button onClick={handlePrev} className="prev-btn" aria-label="Previous image">
            <FiChevronLeft size={20} />
          </button>
          <button onClick={handleNext} className="next-btn" aria-label="Next image">
            <FiChevronRight size={20} />
          </button>
          <div className="image-indicators">
            {images.map((_, index) => (
              <span
                key={index}
                className={`indicator ${index === currentIndex ? 'active' : ''}`}
                onClick={(e) => {
                  e.stopPropagation();
                  setCurrentIndex(index);
                }}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
};

export default ImageCarousel;

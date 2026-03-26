import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation, useParams } from 'react-router-dom';
import { addDesign, updateDesign, deleteImage } from '../servise';
import { FiUpload, FiX, FiArrowLeft } from 'react-icons/fi';
import './dashboard.css';

const AddDesign = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { id } = useParams();
  
  const editingDesign = location.state?.design;
  const isEditing = !!id && !!editingDesign;

  const [title, setTitle] = useState(editingDesign?.title || '');
  const [description, setDescription] = useState(editingDesign?.description || '');
  const [existingImages, setExistingImages] = useState(editingDesign?.images || []);
  const [newImages, setNewImages] = useState([]);
  const [allPreviews, setAllPreviews] = useState(editingDesign?.images || []);
  const [mainPreviewIndex, setMainPreviewIndex] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) {
      navigate('/admin/login');
    }
  }, [navigate]);

  useEffect(() => {
    // Generate previews for new images
    const newPreviews = newImages.map(file => URL.createObjectURL(file));
    setAllPreviews([...existingImages, ...newPreviews]);
  }, [newImages, existingImages]);

  const handleImageChange = (e) => {
    const files = Array.from(e.target.files);
    if (existingImages.length + newImages.length + files.length > 4) {
      setError('You can only upload up to 4 images');
      return;
    }
    setError('');
    setNewImages((prev) => [...prev, ...files]);
  };

  const removeImage = async (e, index, type, url) => {
    e.stopPropagation();
    if (type === 'existing') {
      try {
        await deleteImage(id, url);
        const updatedExisting = existingImages.filter((_, i) => i !== index);
        setExistingImages(updatedExisting);
        if (mainPreviewIndex >= updatedExisting.length + newImages.length && mainPreviewIndex > 0) {
            setMainPreviewIndex(0);
        }
      } catch (err) {
        console.error('Delete image error:', err);
        setError('Failed to delete image from server.');
      }
    } else {
        const updatedNew = newImages.filter((_, i) => i !== index);
        setNewImages(updatedNew);
        if (mainPreviewIndex >= existingImages.length + updatedNew.length && mainPreviewIndex > 0) {
            setMainPreviewIndex(0);
        }
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title) {
        setError('Title is required');
        return;
    }
    if (existingImages.length === 0 && newImages.length === 0) {
      setError('At least one image is required');
      return;
    }

    setLoading(true);
    setError('');

    const formData = new FormData();
    formData.append('title', title);
    if (description) {
        formData.append('description', description);
    }
    newImages.forEach(img => {
      formData.append('images', img);
    });

    try {
      if (isEditing) {
        formData.append('existingImages', JSON.stringify(existingImages));
        await updateDesign(id, formData);
      } else {
        await addDesign(formData);
      }
      navigate('/dashboard');
    } catch (err) {
      setError('Failed to save design. ' + (err.response?.data?.message || ''));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="dashboard-container">
      <div className="form-container">
        <button onClick={() => navigate('/dashboard')} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-secondary)', marginBottom: '1.5rem', fontSize: '0.9rem', fontWeight: 500 }}>
           <FiArrowLeft /> Back to Dashboard
        </button>
        
        <h2 className="dashboard-title" style={{ marginBottom: '2rem' }}>
          {isEditing ? 'Edit Design' : 'Add New Design'}
        </h2>
        
        {error && <div className="error-message">{error}</div>}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">Name of Design</label>
            <input
              type="text"
              className="form-input"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Lavender Dream Garland"
              required
            />
          </div>

          <div className="form-group">
            <label className="form-label">Description (What makes it special?)</label>
            <textarea
              className="form-input"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Add details about the design"
              rows={3}
            />
          </div>

          <div className="image-picker-container">
             <label className="form-label" style={{ marginBottom: '1rem', display: 'block' }}>Design Gallery (Max 4)</label>
             
             <div className="main-preview-container">
                {allPreviews.length > 0 ? (
                    <img 
                        src={allPreviews[mainPreviewIndex]} 
                        alt="Main Preview" 
                        className="main-preview-image" 
                        style={{ width: '100px', height: '100px', borderRadius: '12px', border: '1px solid #E0E0E0' }} 
                    />
                ) : (
                    <div style={{ width: '100px', height: '100px', borderRadius: '12px', border: '1px solid #E0E0E0', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#F9F9F9', color: '#D1D1D1' }}>
                        <FiUpload size={32} />
                    </div>
                )}
                
                {allPreviews.length > 0 && (
                    <div className="thumbnails-container" style={{ marginTop: '1rem' }}>
                        {allPreviews.map((preview, idx) => (
                            <img 
                                key={idx} 
                                src={preview} 
                                alt={`Thumbnail ${idx+1}`} 
                                className={`thumbnail ${idx === mainPreviewIndex ? 'active' : ''}`}
                                onClick={() => setMainPreviewIndex(idx)}
                                style={{ 
                                    width: '50px', 
                                    height: '50px', 
                                    objectFit: 'cover', 
                                    borderRadius: '8px', 
                                    cursor: 'pointer',
                                    border: idx === mainPreviewIndex ? '2px solid var(--primary)' : '1px solid #E0E0E0',
                                    opacity: idx === mainPreviewIndex ? 1 : 0.6
                                }}
                            />
                        ))}
                    </div>
                )}
             </div>

             <div className="image-previews" style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '10px', marginTop: '1.5rem' }}>
                {/* Existing Images */}
                {existingImages.map((img, idx) => (
                    <div key={`existing-${idx}`} className="preview-item" onClick={() => setMainPreviewIndex(idx)} style={{ cursor: 'pointer' }}>
                        <img src={img} alt={`Existing ${idx}`} />
                        <div className="remove-img-btn" onClick={(e) => removeImage(e, idx, 'existing', img)}>
                            <FiX size={12} />
                        </div>
                    </div>
                ))}
                
                {/* New Images */}
                {newImages.map((img, idx) => (
                    <div key={`new-${idx}`} className="preview-item" onClick={() => setMainPreviewIndex(existingImages.length + idx)} style={{ cursor: 'pointer' }}>
                        <img src={URL.createObjectURL(img)} alt={`New ${idx}`} />
                        <div className="remove-img-btn" onClick={(e) => removeImage(e, idx, 'new')}>
                            <FiX size={12} />
                        </div>
                    </div>
                ))}

                {existingImages.length + newImages.length < 4 && (
                    <label className="preview-item upload-placeholder">
                        <FiUpload size={20} />
                        <span style={{ fontSize: '10px' }}>Add</span>
                        <input
                            type="file"
                            multiple
                            accept="image/*"
                            className="hidden-input"
                            onChange={handleImageChange}
                        />
                    </label>
                )}
             </div>
          </div>

          <button type="submit" className="auth-btn" disabled={loading}>
            {loading ? (
                <span style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <div className="spinner-small"></div> Saving...
                </span>
            ) : (isEditing ? 'Update Design' : 'Publish Design')}
          </button>
        </form>
      </div>
      <style>{`
        .spinner-small {
            width: 18px;
            height: 18px;
            border: 2px solid rgba(255,255,255,0.3);
            border-top-color: white;
            border-radius: 50%;
            animation: spin 0.8s linear infinite;
        }
      `}</style>
    </div>
  );
};

export default AddDesign;

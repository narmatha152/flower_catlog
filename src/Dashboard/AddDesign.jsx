import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation, useParams } from 'react-router-dom';
import { addDesign, updateDesign, deleteImage } from '../servise';
import { FiUpload, FiX } from 'react-icons/fi';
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
    if (newImages.length > 0) {
      const newPreviews = newImages.map(file => URL.createObjectURL(file));
      setAllPreviews([...existingImages, ...newPreviews]);
    } else {
      setAllPreviews([...existingImages]);
    }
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

  const removeImage = async (index, type, url) => {
    if (type === 'existing') {
      try {
        await deleteImage(id, url);
        setExistingImages(prev => prev.filter((_, i) => i !== index));
      } catch (err) {
        console.error('Delete image error:', err);
        setError('Failed to delete image from server.');
      }
    } else {
      setNewImages(prev => prev.filter((_, i) => i !== index));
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
        // Assume update API handles new images correctly 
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
        <h2 className="dashboard-title" style={{ marginBottom: '2rem' }}>
          {isEditing ? 'Edit Design' : 'Add New Design'}
        </h2>
        
        {error && <div className="error-message" style={{ marginBottom: '1rem', textAlign:'center' }}>{error}</div>}

        <form onSubmit={handleSubmit}>
          <div className="form-group" style={{ marginBottom: '1.5rem' }}>
            <label className="form-label">Title</label>
            <input
              type="text"
              className="form-input"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Temple Garland"
              required
            />
          </div>

          <div className="form-group" style={{ marginBottom: '1.5rem' }}>
            <label className="form-label">Description (Optional)</label>
            <textarea
              className="form-input"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Add details about the design"
              rows={3}
            />
          </div>

          <div className="image-picker-container">
             <label className="form-label">Images (Max 4)</label>
             
             {allPreviews.length > 0 && (
                 <div className="main-preview-container">
                     <img src={allPreviews[mainPreviewIndex]} alt="Main Preview" className="main-preview-image" />
                     <div className="thumbnails-container">
                         {allPreviews.map((preview, idx) => (
                             <img 
                                key={idx} 
                                src={preview} 
                                alt={`Thumbnail ${idx+1}`} 
                                className={`thumbnail ${idx === mainPreviewIndex ? 'active' : ''}`}
                                onClick={() => setMainPreviewIndex(idx)}
                             />
                         ))}
                     </div>
                 </div>
             )}

             <div className="image-previews">
                {/* Existing Images */}
                {existingImages.map((img, idx) => (
                    <div key={`existing-${idx}`} className="preview-item">
                        <img src={img} alt={`Existing ${idx}`} />
                        <div className="remove-img-btn" onClick={() => removeImage(idx, 'existing', img)}>
                            <FiX size={14} />
                        </div>
                    </div>
                ))}
                
                {/* New Images */}
                {newImages.map((img, idx) => (
                    <div key={`new-${idx}`} className="preview-item">
                        <img src={URL.createObjectURL(img)} alt={`New ${idx}`} />
                        <div className="remove-img-btn" onClick={() => removeImage(idx, 'new')}>
                            <FiX size={14} />
                        </div>
                    </div>
                ))}

                {existingImages.length + newImages.length < 4 && (
                    <label className="preview-item" style={{ border: '2px dashed var(--border)', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', background: '#fdfdfd' }}>
                        <FiUpload size={24} color="var(--text-muted)" />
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

          <button type="submit" className="auth-btn" style={{ width: '100%' }} disabled={loading}>
            {loading ? 'Saving...' : (isEditing ? 'Update Design' : 'Add Design')}
          </button>
        </form>
      </div>
    </div>
  );
};

export default AddDesign;

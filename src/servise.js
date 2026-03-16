import axios from 'axios';

const API_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api';

const getAuthHeaders = () => {
    const token = localStorage.getItem('token');
    return token ? { Authorization: `Bearer ${token}` } : {};
};

export const loginAdmin = async (phone, password) => {
    const response = await axios.post(`${API_URL}/login`, { phone, password });
    return response.data;
};

export const getDesigns = async () => {
    const response = await axios.get(`${API_URL}/designs`);
    return response.data;
};

export const addDesign = async (formData) => {
    const response = await axios.post(`${API_URL}/add`, formData, {
        headers: {
            ...getAuthHeaders(),
            'Content-Type': 'multipart/form-data',
        },
    });
    return response.data;
};

export const updateDesign = async (id, formData) => {
    const response = await axios.put(`${API_URL}/update/${id}`, formData, {
        headers: {
            ...getAuthHeaders(),
            'Content-Type': 'multipart/form-data',
        },
    });
    return response.data;
};

export const deleteDesign = async (id) => {
    const response = await axios.delete(`${API_URL}/delete/${id}`, {
        headers: getAuthHeaders(),
    });
    return response.data;
};

export const forgotPassword = async (phone, newPassword, confirmPassword) => {
    const response = await axios.post(`${API_URL}/forgot-password`, { phone, newPassword, confirmPassword });
    return response.data;
};

export const deleteImage = async (designId, imageUrl) => {
    const response = await axios.delete(`${API_URL}/designs/${designId}/image`, {
        headers: getAuthHeaders(),
        data: { imageUrl } 
    });
    return response.data;
};

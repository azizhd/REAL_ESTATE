import axios from "axios";

const API_URL = "http://localhost:5000/api/property";

export const getAllProperties = async () => {
  const response = await axios.get(API_URL);
  return response.data.properties || [];
};

export const deleteProperty = async (id, token) => {
  const config = { headers: { Authorization: `Bearer ${token}` } };
  const response = await axios.delete(`${API_URL}/${id}`, config);
  return response.data;
};

export const createProperty = async (propertyData, token) => {
  const config = { headers: { Authorization: `Bearer ${token}` } };
  const response = await axios.post(API_URL, propertyData, config);
  return response.data;
};

export const updateProperty = async (id, propertyData, token) => {
  const config = { headers: { Authorization: `Bearer ${token}` } };
  const response = await axios.put(`${API_URL}/${id}`, propertyData, config);
  return response.data;
};

export const getReviews = async (id) => {
  const response = await axios.get(`${API_URL}/${id}/reviews`);
  return response.data.reviews;
};

export const addReview = async (id, reviewData, token) => {
  const config = { headers: { Authorization: `Bearer ${token}` } };
  const response = await axios.post(`${API_URL}/${id}/reviews`, reviewData, config);
  return response.data.review;
};

export const searchProperties = async (query) => {
  // query can be { title: "Villa", location: "Tunis" }
  const params = new URLSearchParams(query).toString();
  const response = await axios.get(`${API_URL}/search?${params}`);
  return response.data.properties || [];
};
export const deleteReview = async (reviewId, token) => {
  const config = { headers: { Authorization: `Bearer ${token}` } };
  const response = await axios.delete(
    `${API_URL}/reviews/${reviewId}`,
    config
  );
  return response.data;
};



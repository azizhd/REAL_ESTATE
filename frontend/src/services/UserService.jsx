import axios from "axios";

const API_URL = "http://localhost:5000/api/user";

export const getFavorites = async (token) => {
  const config = { headers: { Authorization: `Bearer ${token}` } };
  const response = await axios.get(`${API_URL}/favorites`, config);
  return response.data.favorites || []; // ensure it returns array of property objects
};

export const addFavorite = async (propertyId, token) => {
  const config = { headers: { Authorization: `Bearer ${token}` } };
  const response = await axios.post(`${API_URL}/favorites/${propertyId}`, {}, config);
  return response.data;
};

export const removeFavorite = async (propertyId, token) => {
  const config = { headers: { Authorization: `Bearer ${token}` } };
  const response = await axios.delete(`${API_URL}/favorites/${propertyId}`, config);
  return response.data;
};

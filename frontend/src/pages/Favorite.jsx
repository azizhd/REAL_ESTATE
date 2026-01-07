import React, { useEffect, useState, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { getFavorites, removeFavorite } from '../services/UserService';

const Favorite = () => {
  const { token } = useContext(AuthContext);
  const [favorites, setFavorites] = useState([]);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/immutability
    if (token) fetchFavorites();
  }, [token]);

  const fetchFavorites = async () => {
    try {
      const data = await getFavorites(token);
      setFavorites(data); // should be full property objects
    } catch (err) {
      console.error("Failed to fetch favorites", err);
    }
  };

  const handleRemove = async (propertyId) => {
    try {
      await removeFavorite(propertyId, token);
      setFavorites(prev => prev.filter(fav => fav._id !== propertyId));
    } catch (err) {
      console.error(err);
      alert("Failed to remove favorite");
    }
  };

  if (!token) return <p style={{ color: 'white' }}>Please login to see your favorite properties.</p>;

  return (
    <div style={{ padding: '20px', color: 'white' }}>
      <h2>Your Favorite Properties</h2>
      {favorites.length === 0 ? (
        <p>No favorite properties yet.</p>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '20px' }}>
          {favorites.map(property => (
            <div key={property._id} style={{ background: '#1f2937', padding: '15px', borderRadius: '10px' }}>
              <img src={property.imageUrl || "https://via.placeholder.com/300x150"} alt={property.title} style={{ width: '100%', borderRadius: '8px' }} />
              <h3>{property.title}</h3>
              <p>${property.price}</p>
              <button
                style={{ background: '#ef4444', color: 'white', padding: '6px 12px', border: 'none', borderRadius: '5px', cursor: 'pointer' }}
                onClick={() => handleRemove(property._id)}
              >
                Remove
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Favorite;

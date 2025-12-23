import React, { useState, useEffect, useCallback } from 'react';
import { getReviews, addReview, deleteReview } from '../services/PropertyService';

const ReviewList = ({ propertyId, token, role }) => {
  const [reviews, setReviews] = useState([]);
  const [comment, setComment] = useState('');
  const [rating, setRating] = useState(5);

  const fetchReviews = useCallback(async () => {
    try {
      const data = await getReviews(propertyId);
      setReviews(data || []);
    } catch (error) {
      console.error("Failed to fetch reviews", error);
    }
  }, [propertyId]);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    fetchReviews();
  }, [fetchReviews]);

  const handleDelete = async (reviewId) => {
    if (!window.confirm("Delete this review?")) return;

    try {
      await deleteReview(reviewId, token);
      setReviews(prev => prev.filter(r => r._id !== reviewId));
    // eslint-disable-next-line no-unused-vars
    } catch (err) {
      alert("Failed to delete review");
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!token) {
      alert("Please login to add a review");
      return;
    }
    try {
      await addReview(propertyId, { comment, rating }, token);
      setComment('');
      setRating(5);
      fetchReviews();
    } catch (error) {
      alert(error.response?.data?.message || "Failed to add review");
    }
  };

  return (
    <div style={{ marginTop: '10px' }}>
      <h4 style={{ color: 'white' }}>Reviews</h4>

      {/* Scrollable review box */}
      <div style={{
        maxHeight: '150px',
        overflowY: 'auto',
        paddingRight: '5px'
      }}>
        {reviews.length === 0 && (
          <p style={{ color: '#9ca3af', fontSize: '0.85rem' }}>
            No reviews yet
          </p>
        )}

        {reviews.map(review => (
          <div
            key={review._id}
            style={{
              background: '#111827',
              padding: '8px',
              borderRadius: '6px',
              marginBottom: '6px',
              fontSize: '0.85rem'
            }}
          >
            <strong>{review.user?.username || 'User'}</strong>
            <div style={{ color: '#f59e0b' }}>
              {'★'.repeat(review.rating)}
            </div>
            <p>{review.comment}</p>

            {role === 'admin' && (
              <button
                onClick={() => handleDelete(review._id)}
                style={{
                  backgroundColor: '#ef4444',
                  color: 'white',
                  border: 'none',
                  padding: '4px 8px',
                  borderRadius: '4px',
                  cursor: 'pointer',
                  fontSize: '0.75rem'
                }}
              >
                Delete
              </button>
            )}
          </div>
        ))}
      </div>

      {/* Add review (users only) */}
      {token && role !== 'admin' && (
        <form onSubmit={handleSubmit} style={{ marginTop: '10px' }}>
          <select value={rating} onChange={e => setRating(e.target.value)}>
            {[1,2,3,4,5].map(r => (
              <option key={r} value={r}>{r} Star</option>
            ))}
          </select>

          <textarea
            value={comment}
            onChange={e => setComment(e.target.value)}
            placeholder="Write a review..."
            required
          />

          <button type="submit">Submit</button>
        </form>
      )}
    </div>
  );
};

export default ReviewList;

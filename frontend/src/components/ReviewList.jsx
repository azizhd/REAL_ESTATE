import React, { useState, useEffect, useCallback } from "react";
import { getReviews, addReview, deleteReview } from "../services/PropertyService";

const ReviewList = ({ propertyId, token, role }) => {
  const [reviews, setReviews] = useState([]);
  const [comment, setComment] = useState("");
  const [rating, setRating] = useState(5);
  const [hoverRating, setHoverRating] = useState(0);

  const fetchReviews = useCallback(async () => {
    try {
      const data = await getReviews(propertyId);
      setReviews(data || []);
    } catch {
      console.error("Failed to fetch reviews");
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
      setReviews((prev) => prev.filter((r) => r._id !== reviewId));
    } catch {
      alert("Failed to delete review");
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!token) return alert("Please login to review");

    try {
      await addReview(propertyId, { comment, rating }, token);
      setComment("");
      setRating(5);
      fetchReviews();
    } catch {
      alert("Failed to add review");
    }
  };

  return (
    <div style={styles.section}>
      <h3 style={styles.title}>Reviews</h3>

      {/* Existing Reviews */}
      <div style={styles.reviewBox}>
        {reviews.length === 0 && (
          <p style={styles.noReview}>No reviews yet — be the first!</p>
        )}

        {reviews.map((review) => (
          <div key={review._id} style={styles.reviewCard}>
            <div style={styles.cardHeader}>
              <strong style={{ color: "white" }}>
                {review.user?.username || "User"}
              </strong>

              {/* Rating stars */}
              <span style={styles.stars}>
                {"★".repeat(review.rating)}
                {"☆".repeat(5 - review.rating)}
              </span>
            </div>

            <p style={styles.comment}>{review.comment}</p>

            {role === "admin" && (
              <button style={styles.deleteBtn} onClick={() => handleDelete(review._id)}>
                ✕
              </button>
            )}
          </div>
        ))}
      </div>

      {/* Add Review */}
      {token && role !== "admin" && (
        <form onSubmit={handleSubmit} style={styles.form}>
          {/* Star rating selectable */}
          <div style={styles.starSelect}>
            {[1, 2, 3, 4, 5].map((num) => (
              <span
                key={num}
                onMouseEnter={() => setHoverRating(num)}
                onMouseLeave={() => setHoverRating(0)}
                onClick={() => setRating(num)}
                style={{
                  cursor: "pointer",
                  fontSize: "1.5rem",
                  color: (hoverRating || rating) >= num ? "#f59e0b" : "#6b7280",
                  transition: "0.2s",
                }}
              >
                ★
              </span>
            ))}
          </div>

          <textarea
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            placeholder="Write your experience..."
            required
            style={styles.textarea}
          />

          <button type="submit" style={styles.submitBtn}>
            Submit Review
          </button>
        </form>
      )}
    </div>
  );
};

export default ReviewList;

const styles = {
  section: { marginTop: "20px" },
  title: { color: "#60a5fa", marginBottom: "8px" },

  reviewBox: {
    maxHeight: "200px",
    overflowY: "auto",
    paddingRight: "6px",
    marginBottom: "12px",
  },

  reviewCard: {
    background: "#1f2937",
    padding: "10px 12px",
    borderRadius: "8px",
    marginBottom: "8px",
    position: "relative",
    boxShadow: "0 4px 8px rgba(0,0,0,0.2)",
  },

  cardHeader: {
    display: "flex",
    justifyContent: "space-between",
    marginBottom: "4px",
  },

  stars: { color: "#fbbf24", fontSize: "0.9rem" },
  comment: { color: "#d1d5db", fontSize: "0.9rem", lineHeight: 1.4 },
  noReview: { color: "#9ca3af", fontSize: "0.85rem" },

  deleteBtn: {
    position: "absolute",
    top: "6px",
    right: "8px",
    background: "#ef4444",
    color: "white",
    border: "none",
    borderRadius: "50%",
    width: "22px",
    height: "22px",
    cursor: "pointer",
    fontSize: "0.8rem",
  },

  form: { display: "flex", flexDirection: "column", gap: "8px" },

  starSelect: {
    display: "flex",
    gap: "4px",
    marginBottom: "4px",
  },

  textarea: {
    background: "#111827",
    color: "white",
    padding: "8px",
    borderRadius: "6px",
    border: "1px solid #374151",
    resize: "none",
    height: "60px",
  },

  submitBtn: {
    background: "#3b82f6",
    border: "none",
    padding: "8px 12px",
    borderRadius: "6px",
    color: "white",
    cursor: "pointer",
    fontWeight: "bold",
    transition: "0.2s",
  },
};

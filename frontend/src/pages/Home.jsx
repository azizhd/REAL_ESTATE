/* eslint-disable no-empty */
import React, { useEffect, useState, useContext, useCallback } from "react";
import { AuthContext } from "../context/AuthContext";
import {
  getAllProperties,
  deleteProperty,
  updateProperty,
  searchProperties
} from "../services/PropertyService";
import {
  getFavorites,
  addFavorite,
  removeFavorite
} from "../services/UserService";
import CreatePropertyForm from "../components/CreatePropertyform";
import UpdatePropertyForm from "../components/UpdatePropertyform";
import ReviewList from "../components/ReviewList";
import PaymentModal from "../components/PaymentModal";

const Home = () => {
  const [properties, setProperties] = useState([]);
  const [favorites, setFavorites] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchQuery, setSearchQuery] = useState({ title: "", location: "" });

  const { token } = useContext(AuthContext);
  const [role, setRole] = useState(null);
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [editingProperty, setEditingProperty] = useState(null);
  const [paymentProperty, setPaymentProperty] = useState(null);

  const fetchProperties = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await getAllProperties();
      setProperties(data);
    } catch (err) {
      console.error(err);
      setError("Failed to fetch properties. Please try again later.");
    } finally {
      setLoading(false);
    }
  }, []);

  const fetchFavoritesList = useCallback(async () => {
    if (!token) return;
    try {
      const data = await getFavorites(token);
      setFavorites(data.map(fav => fav._id));
    } catch (err) {
      console.error("Failed to fetch favorites", err);
    }
  }, [token]);

  useEffect(() => {
    if (token) {
      try {
        const payload = JSON.parse(atob(token.split(".")[1]));
        setRole(payload.role);
      } catch {}
      fetchFavoritesList();
    }
    fetchProperties();
  }, [token, fetchProperties, fetchFavoritesList]);

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this property?")) return;
    try {
      await deleteProperty(id, token);
      setProperties((prev) => prev.filter((p) => p._id !== id));
    } catch {
      alert("Delete failed");
    }
  };

  const handleSearch = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const results = await searchProperties(searchQuery);
      setProperties(results);
    } catch (err) {
      console.error(err);
      setError("Search failed.");
    } finally {
      setLoading(false);
    }
  };

  const handlePaymentSuccess = async (propertyId) => {
    try {
      await updateProperty(propertyId, { status: "unavailable" }, token);
      setProperties((prev) =>
        prev.map((p) => (p._id === propertyId ? { ...p, status: "unavailable" } : p))
      );
    } catch (err) {
      console.error(err);
      alert("Failed to update property status.");
    }
  };

  const toggleFavorite = async (propertyId) => {
    try {
      if (favorites.includes(propertyId)) {
        await removeFavorite(propertyId, token);
        setFavorites(prev => prev.filter(id => id !== propertyId));
      } else {
        await addFavorite(propertyId, token);
        setFavorites(prev => [...prev, propertyId]);
      }
    } catch (err) {
      console.error(err);
      alert("Failed to update favorites");
    }
  };

  return (
    <div style={styles.page}>
      <div style={styles.container}>
        {/* HEADER */}
        <div style={styles.header}>
          <div>
            <h1 style={styles.title}>Property Listings</h1>
            <h2 style={styles.subtitle}>Find Your Dream Home Today</h2>
          </div>
          {role === "admin" && (
            <button style={styles.createBtn} onClick={() => setShowCreateForm(true)}>
              + Create New Property
            </button>
          )}
        </div>

        {/* SEARCH BAR */}
        <form onSubmit={handleSearch} style={{ marginBottom: "20px", display: "flex", gap: "10px" }}>
          <input
            type="text"
            placeholder="Search title"
            value={searchQuery.title}
            onChange={(e) => setSearchQuery({ ...searchQuery, title: e.target.value })}
            style={styles.searchInput}
          />
          <button type="submit" style={styles.searchBtn}>Search</button>
        </form>

        {loading && <p style={{ color: "white" }}>Loading properties...</p>}
        {error && <p style={{ color: "red" }}>{error}</p>}

        {/* GRID */}
        <div style={styles.grid}>
          {properties.map((property) => (
            <div key={property._id} style={styles.card}>
              <div>
                <img
                  src={property.imageUrl || "https://via.placeholder.com/400x200"}
                  alt={property.title}
                  style={styles.image}
                />
                <h3 style={styles.cardTitle}>{property.title}</h3>
                <p style={styles.desc}>{property.description}</p>
              </div>
              <div>
                <div style={styles.meta}>
                  <span style={styles.price}>${property.price}</span>
                  <span
                    style={{
                      ...styles.status,
                      backgroundColor:
                        property.status === "available"
                          ? "#22c55e"
                          : property.status === "sold"
                          ? "#ef4444"
                          : "#3b82f6",
                    }}
                  >
                    {property.status.toUpperCase()}
                  </span>
                </div>

                <div style={styles.actions}>
                  {role === "admin" ? (
                    <>
                      <button
                        style={styles.updateBtn}
                        onClick={() => setEditingProperty(property)}
                      >
                        Update
                      </button>
                      <button
                        style={styles.deleteBtn}
                        onClick={() => handleDelete(property._id)}
                      >
                        Delete
                      </button>
                    </>
                  ) : (
                    <>
                      <button
                        style={{
                          ...styles.actionBtn,
                          backgroundColor: favorites.includes(property._id) ? '#ef4444' : '#6366f1'
                        }}
                        onClick={() => toggleFavorite(property._id)}
                      >
                        {favorites.includes(property._id) ? 'Remove from Favorites' : 'Add to Favorites'}
                      </button>
                      <button
                        style={styles.actionBtn}
                        onClick={() => setPaymentProperty(property)}
                        disabled={property.status !== "available"}
                      >
                        Buy
                      </button>
                    </>
                  )}
                </div>

                {/* REVIEW SECTION */}
                <div style={styles.reviewContainer}>
                  <ReviewList propertyId={property._id} token={token} role={role} />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* MODALS */}
        {showCreateForm && (
          <CreatePropertyForm
            token={token}
            onClose={() => setShowCreateForm(false)}
            onCreated={fetchProperties}
          />
        )}
        {editingProperty && (
          <UpdatePropertyForm
            property={editingProperty}
            token={token}
            onClose={() => setEditingProperty(null)}
            onUpdated={fetchProperties}
          />
        )}
        {paymentProperty && (
          <PaymentModal
            property={paymentProperty}
            onClose={() => setPaymentProperty(null)}
            onSuccess={handlePaymentSuccess}
          />
        )}
      </div>
    </div>
  );
};

const styles = {
  page: {
    minHeight: "100vh",
    backgroundColor: "#111827",
    color: "#d1d5db",
    padding: "30px 15px",
  },
  container: {
    maxWidth: "1200px",
    margin: "0 auto",
    position: "relative",
    zIndex: 1,
  },
  header: { display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "30px", flexWrap: "wrap" },
  title: { color: "white", fontSize: "2rem" },
  subtitle: { color: "#3b82f6", fontSize: "1.2rem", fontWeight: "500", marginTop: "5px" },
  searchInput: { flex: 1, padding: "8px", borderRadius: "5px", border: "1px solid #4b5563", backgroundColor: "#374151", color: "white" },
  searchBtn: { backgroundColor: "#6366f1", color: "white", border: "none", padding: "8px 12px", borderRadius: "5px", cursor: "pointer" },
  grid: { display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))", gap: "25px" },
  card: { backgroundColor: "#1f2937", borderRadius: "12px", padding: "18px", display: "flex", flexDirection: "column", justifyContent: "space-between", boxShadow: "0 8px 16px rgba(0,0,0,0.35)" },
  image: { width: "100%", height: "200px", objectFit: "cover", borderRadius: "8px", marginBottom: "12px" },
  cardTitle: { color: "white", fontSize: "1.25rem", marginBottom: "6px" },
  desc: { fontSize: "0.95rem", lineHeight: 1.4 },
  meta: { display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: "15px" },
  price: { color: "white", fontSize: "1.2rem", fontWeight: "bold" },
  status: { color: "white", fontSize: "0.75rem", padding: "4px 10px", borderRadius: "999px" },
  actions: { display: "flex", gap: "10px", marginTop: "15px", flexWrap: "wrap" },
  reviewContainer: { maxHeight: "120px", overflowY: "auto", marginTop: "15px", paddingRight: "5px" },
  createBtn: { backgroundColor: "#10b981", color: "white", border: "none", padding: "10px 16px", borderRadius: "6px", cursor: "pointer" },
  updateBtn: { backgroundColor: "#f59e0b", color: "white", border: "none", padding: "8px 12px", borderRadius: "6px", cursor: "pointer" },
  deleteBtn: { backgroundColor: "#ef4444", color: "white", border: "none", padding: "8px 12px", borderRadius: "6px", cursor: "pointer" },
  actionBtn: { backgroundColor: "#6366f1", color: "white", border: "none", padding: "8px 12px", borderRadius: "6px", flex: 1, cursor: "pointer" },
};

export default Home;

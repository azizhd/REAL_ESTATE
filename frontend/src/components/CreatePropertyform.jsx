import { useState } from "react";
import { createProperty } from "../services/PropertyService";

const CreatePropertyForm = ({ token, onClose, onCreated }) => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");
  const [image, setImage] = useState("");
  const [status, setStatus] = useState("available"); // default status
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const propertyData = { title, description, price: Number(price), imageUrl: image, status };
      await createProperty(propertyData, token);
      onCreated(); // refresh list
      onClose(); // close form
    } catch (err) {
      console.error(err);
      setError("Failed to create property. Check your inputs.");
    }
  };

  return (
    <div style={styles.overlay}>
      <div style={styles.formCard}>
        <h2 style={{ color: 'white', margin: 0 }}>Create New Property</h2>
        {error && <p style={{ color: "red" }}>{error}</p>}
        <form onSubmit={handleSubmit} style={styles.form}>
          <div style={styles.inputGroup}>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Title"
              style={styles.input}
              required
            />
          </div>

          <div style={styles.inputGroup}>
            <input
              type="text"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Description"
              style={styles.input}
              required
            />
          </div>

          <div style={styles.inputGroup}>
            <input
              type="number"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              placeholder="Price"
              style={styles.input}
              required
            />
          </div>

          <div style={styles.inputGroup}>
            <input
              type="text"
              value={image}
              onChange={(e) => setImage(e.target.value)}
              placeholder="Image URL"
              style={styles.input}
            />
          </div>

          <div style={styles.inputGroup}>
            <label style={{color: '#d1d5db', marginBottom: '5px'}}>Status</label>
            <select value={status} onChange={(e) => setStatus(e.target.value)} style={styles.select}>
              <option value="available">Available</option>
              <option value="sold">Sold</option>
              <option value="rented">Rented</option>
            </select>
          </div>

          <div style={styles.buttonGroup}>
            <button type="submit" style={styles.createBtn}>Create</button>
            <button type="button" onClick={onClose} style={styles.cancelBtn}>Cancel</button>
          </div>
        </form>
      </div>
    </div>
  );
};

const styles = {
  overlay: {
    position: "fixed",
    inset: 0,
    backgroundColor: "rgba(0,0,0,0.7)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    zIndex: 1000,
  },
  formCard: {
    backgroundColor: "#1f2937",
    padding: "25px",
    borderRadius: "10px",
    width: "400px",
    display: "flex",
    flexDirection: "column",
    gap: "15px",
    border: "1px solid #374151",
  },
  form: {
    display: "flex",
    flexDirection: "column",
    gap: "20px",
  },
  inputGroup: {
    display: "flex",
    flexDirection: "column",
  },
  input: {
    backgroundColor: '#374151',
    color: 'white',
    border: '1px solid #4b5563',
    borderRadius: '5px',
    padding: '12px',
    fontSize: '1rem',
  },
  select: {
    backgroundColor: '#374151',
    color: 'white',
    border: '1px solid #4b5563',
    borderRadius: '5px',
    padding: '12px',
    fontSize: '1rem',
  },
  createBtn: {
    backgroundColor: "#10b981",
    color: "white",
    border: "none",
    padding: "10px 15px",
    borderRadius: "5px",
    cursor: "pointer",
    flex: 1,
  },
  cancelBtn: {
    backgroundColor: "#ef4444",
    color: "white",
    border: "none",
    padding: "10px 15px",
    borderRadius: "5px",
    cursor: "pointer",
    flex: 1,
  },
  buttonGroup: {
    display: "flex",
    gap: "10px",
    marginTop: "10px",
  },
};

export default CreatePropertyForm;

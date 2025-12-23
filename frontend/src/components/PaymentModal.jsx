import React, { useState, useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import axios from "axios";

const PaymentModal = ({ property, onClose, onSuccess }) => {
  const { token } = useContext(AuthContext);
  const [paymentMethod, setPaymentMethod] = useState("card");
  const [loading, setLoading] = useState(false);

  const handlePayment = async () => {
    setLoading(true);
    try {
      const response = await axios.post(
        "http://localhost:5000/api/payments",
        {
          property: property._id,
          amount: property.price,
          paymentMethod,
        },
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      if (response.data.success) {
        alert("Payment successful!");
        onSuccess(property._id);
        onClose();
      } else {
        alert("Payment failed: " + response.data.message);
      }
    } catch (err) {
      console.error(err);
      alert("Payment failed: " + (err.response?.data?.message || err.message));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.overlay}>
      <div style={styles.modal}>
        <h2 style={styles.title}>Pay for {property.title}</h2>
        <p style={styles.amount}>Amount: ${property.price}</p>

        <div style={styles.paymentMethods}>
          <label style={paymentMethod === "card" ? styles.selectedOption : styles.option}>
            <input
              type="radio"
              name="payment"
              value="card"
              checked={paymentMethod === "card"}
              onChange={() => setPaymentMethod("card")}
              style={{ display: "none" }}
            />
            💳 Card
          </label>

          <label style={paymentMethod === "paypal" ? styles.selectedOption : styles.option}>
            <input
              type="radio"
              name="payment"
              value="paypal"
              checked={paymentMethod === "paypal"}
              onChange={() => setPaymentMethod("paypal")}
              style={{ display: "none" }}
            />
            🅿️ Paypal
          </label>

          <label style={paymentMethod === "crypto" ? styles.selectedOption : styles.option}>
            <input
              type="radio"
              name="payment"
              value="crypto"
              checked={paymentMethod === "crypto"}
              onChange={() => setPaymentMethod("crypto")}
              style={{ display: "none" }}
            />
            ₿ Crypto
          </label>
        </div>

        <div style={styles.buttons}>
          <button onClick={handlePayment} disabled={loading} style={styles.payBtn}>
            {loading ? "Processing..." : "Pay Now"}
          </button>
          <button onClick={onClose} style={styles.cancelBtn}>
            Cancel
          </button>
        </div>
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
  modal: {
    backgroundColor: "#1f2937",
    color: "#f9fafb",
    padding: "30px",
    borderRadius: "15px",
    width: "420px",
    display: "flex",
    flexDirection: "column",
    gap: "20px",
    boxShadow: "0 10px 25px rgba(0,0,0,0.5)",
    fontFamily: "'Segoe UI', sans-serif",
  },
  title: {
    fontSize: "1.5rem",
    fontWeight: 600,
    marginBottom: "5px",
  },
  amount: {
    fontSize: "1.2rem",
    fontWeight: 500,
    color: "#d1d5db",
  },
  paymentMethods: {
    display: "flex",
    justifyContent: "space-between",
    gap: "10px",
  },
  option: {
    flex: 1,
    textAlign: "center",
    padding: "12px 0",
    borderRadius: "8px",
    backgroundColor: "#374151",
    cursor: "pointer",
    transition: "all 0.2s ease",
  },
  selectedOption: {
    flex: 1,
    textAlign: "center",
    padding: "12px 0",
    borderRadius: "8px",
    backgroundColor: "#10b981",
    color: "white",
    fontWeight: "600",
    cursor: "pointer",
    transition: "all 0.2s ease",
  },
  buttons: {
    display: "flex",
    gap: "10px",
    marginTop: "20px",
  },
  payBtn: {
    backgroundColor: "#6366f1",
    color: "white",
    border: "none",
    padding: "12px",
    borderRadius: "8px",
    cursor: "pointer",
    flex: 1,
    fontWeight: 600,
    transition: "all 0.2s ease",
  },
  cancelBtn: {
    backgroundColor: "#ef4444",
    color: "white",
    border: "none",
    padding: "12px",
    borderRadius: "8px",
    cursor: "pointer",
    flex: 1,
    fontWeight: 600,
    transition: "all 0.2s ease",
  },
};

export default PaymentModal;
  
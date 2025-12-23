import { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { loginRequest } from "../services/AuthService";
import { AuthContext } from "../context/AuthContext";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const data = await loginRequest(email, password);
      login(data.token);
      navigate("/");
    } catch (err) {
      setError(err.response?.data?.message || "Login failed");
    }
  };

  const styles = {
    page: {
      height: "100vh",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      backgroundImage: "url('https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1470&q=80')",
      backgroundSize: "cover",
      backgroundPosition: "center",
      position: "relative",
    },
    overlay: {
      position: "absolute",
      inset: 0,
      backgroundColor: "rgba(0, 0, 0, 0.6)",
      zIndex: 0,
    },
    card: {
      position: "relative",
      zIndex: 1,
      backgroundColor: "rgba(30, 41, 55, 0.95)",
      padding: "40px",
      borderRadius: "12px",
      width: "350px",
      display: "flex",
      flexDirection: "column",
      gap: "20px",
      boxShadow: "0 10px 30px rgba(0,0,0,0.6)",
      color: "#f3f4f6",
    },
    input: {
      width: "100%",
      padding: "12px",
      marginBottom: "10px",
      borderRadius: "6px",
      border: "1px solid #4b5563",
      backgroundColor: "#1f2937",
      color: "#f3f4f6",
      fontSize: "1rem",
    },
    button: {
      width: "100%",
      padding: "12px",
      border: "none",
      borderRadius: "6px",
      background: "linear-gradient(90deg, #6366f1, #10b981)",
      color: "white",
      fontWeight: "bold",
      cursor: "pointer",
      transition: "all 0.3s ease",
    },
    buttonHover: {
      opacity: 0.9,
      transform: "scale(1.02)",
    },
    error: {
      color: "#f87171",
      fontSize: "0.9rem",
      textAlign: "center",
    },
    footer: {
      textAlign: "center",
      fontSize: "0.9rem",
      color: "#d1d5db",
    },
    footerLink: {
      color: "#6366f1",
      fontWeight: "bold",
      cursor: "pointer",
    },
  };

  return (
    <div style={styles.page}>
      <div style={styles.overlay}></div>
      <div style={styles.card}>
        <h2 style={{ textAlign: "center" }}>Welcome Back</h2>
        <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
          {error && <p style={styles.error}>{error}</p>}
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            style={styles.input}
            required
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            style={styles.input}
            required
          />
          <button type="submit" style={styles.button}>Login</button>
        </form>
        <p style={styles.footer}>
          Don't have an account? <span style={styles.footerLink} onClick={() => navigate("/register")}>Sign Up</span>
        </p>
      </div>
    </div>
  );
};

export default Login;

import { Link, useNavigate } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";

const Navbar = () => {
  const { token, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <nav style={styles.nav}>
      <h2 style={styles.logo}>🏠 RealEstate</h2>

      <div style={styles.links}>
        {/* Always show Home */}
        <Link to="/" style={styles.link}>Home</Link>

        {/* Favorites visible only when logged in */}
        {token && <Link to="/favorites" style={styles.link}>Favorites</Link>}

        {/* Auth buttons */}
        {!token ? (
          <>
            <Link to="/login" style={styles.link}>Login</Link>
            <Link to="/register" style={styles.link}>Register</Link>
          </>
        ) : (
          <button onClick={handleLogout} style={styles.logout}>Logout</button>
        )}
      </div>
    </nav>
  );
};

export default Navbar;

/* Simple inline styles */
const styles = {
  nav: {
    height: "60px",
    backgroundColor: "#6366f1",
    color: "white",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "0 30px",
  },
  logo: { margin: 0 },
  links: {
    display: "flex",
    gap: "20px",
    alignItems: "center",
  },
  link: {
    color: "white",
    textDecoration: "none",
    fontWeight: "bold",
  },
  logout: {
    background: "#ef4444",
    color: "white",
    border: "none",
    padding: "8px 14px",
    borderRadius: "6px",
    cursor: "pointer",
    fontWeight: "bold",
  },
};

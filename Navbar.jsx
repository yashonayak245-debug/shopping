import { Link, useNavigate } from "react-router-dom";

export default function Navbar({ cartCount, user, logout }) {
  const navigate = useNavigate();

  return (
    <nav style={styles.nav}>
      <Link to="/" style={styles.logo}>
        🛍 <span>Shopsy</span>
      </Link>

      <div style={styles.links}>
        <Link to="/" style={styles.link}>Home</Link>

        <Link to="/cart" style={styles.cartBtn}>
          🛒 Cart
          {cartCount > 0 && <span style={styles.badge}>{cartCount}</span>}
        </Link>

        {user ? (
          <div style={styles.userArea}>
            <span style={styles.userName}>Hi, {user.name} 👋</span>
            <button onClick={logout} style={styles.logoutBtn}>Logout</button>
          </div>
        ) : (
          <button onClick={() => navigate("/login")} style={styles.loginBtn}>
            Login
          </button>
        )}
      </div>
    </nav>
  );
}

const styles = {
  nav: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    padding: "0 40px",
    height: "64px",
    background: "#ff6b35",
    boxShadow: "0 2px 12px rgba(255,107,53,0.3)",
    position: "sticky",
    top: 0,
    zIndex: 100,
  },
  logo: {
    display: "flex",
    alignItems: "center",
    gap: "8px",
    fontSize: "22px",
    fontWeight: "800",
    color: "#fff",
    textDecoration: "none",
    fontFamily: "'Trebuchet MS', sans-serif",
    letterSpacing: "-0.5px",
  },
  links: {
    display: "flex",
    alignItems: "center",
    gap: "20px",
  },
  link: {
    color: "#fff",
    textDecoration: "none",
    fontSize: "15px",
    fontWeight: "500",
    opacity: 0.9,
  },
  cartBtn: {
    position: "relative",
    color: "#fff",
    textDecoration: "none",
    fontSize: "15px",
    fontWeight: "600",
    background: "rgba(255,255,255,0.15)",
    padding: "8px 16px",
    borderRadius: "20px",
  },
  badge: {
    position: "absolute",
    top: "-6px",
    right: "-6px",
    background: "#1a1a2e",
    color: "#fff",
    fontSize: "11px",
    fontWeight: "700",
    borderRadius: "50%",
    width: "20px",
    height: "20px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },
  loginBtn: {
    background: "#fff",
    color: "#ff6b35",
    border: "none",
    padding: "8px 20px",
    borderRadius: "20px",
    fontWeight: "700",
    fontSize: "14px",
    cursor: "pointer",
  },
  userArea: {
    display: "flex",
    alignItems: "center",
    gap: "12px",
  },
  userName: {
    color: "#fff",
    fontSize: "14px",
    fontWeight: "500",
  },
  logoutBtn: {
    background: "rgba(255,255,255,0.2)",
    color: "#fff",
    border: "1px solid rgba(255,255,255,0.4)",
    padding: "6px 14px",
    borderRadius: "16px",
    fontSize: "13px",
    cursor: "pointer",
  },
};

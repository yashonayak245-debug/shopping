import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Login({ setUser }) {
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    setError("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.email || !form.password) {
      setError("Please fill in all fields.");
      return;
    }
    setLoading(true);
    // Simulate auth (replace with real API)
    setTimeout(() => {
      setUser({ name: form.email.split("@")[0], email: form.email });
      setLoading(false);
      navigate("/cart");
    }, 800);
  };

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        {/* Left panel */}
        <div style={styles.left}>
          <div style={styles.brand}>🛍 Shopsy</div>
          <h2 style={styles.tagline}>Your favourite<br />store, always<br />open for you.</h2>
          <p style={styles.sub}>Sign in to access your cart, orders, and exclusive deals.</p>
          <div style={styles.circles}>
            <div style={styles.c1} />
            <div style={styles.c2} />
          </div>
        </div>

        {/* Right panel */}
        <div style={styles.right}>
          <h2 style={styles.title}>Welcome back 👋</h2>
          <p style={styles.subtitle}>Login to continue shopping</p>

          <form onSubmit={handleSubmit} style={styles.form}>
            <div style={styles.field}>
              <label style={styles.label}>Email Address</label>
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                placeholder="you@example.com"
                style={styles.input}
              />
            </div>

            <div style={styles.field}>
              <label style={styles.label}>Password</label>
              <input
                type="password"
                name="password"
                value={form.password}
                onChange={handleChange}
                placeholder="••••••••"
                style={styles.input}
              />
            </div>

            {error && <p style={styles.error}>⚠ {error}</p>}

            <button type="submit" style={styles.btn} disabled={loading}>
              {loading ? "Logging in..." : "Login →"}
            </button>
          </form>

          <p style={styles.hint}>
            Demo: enter any email & password to login.
          </p>
        </div>
      </div>
    </div>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    background: "#f8f9fa",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    padding: "40px 20px",
  },
  card: {
    display: "flex",
    borderRadius: "24px",
    overflow: "hidden",
    boxShadow: "0 20px 60px rgba(0,0,0,0.12)",
    maxWidth: "820px",
    width: "100%",
    minHeight: "480px",
  },
  left: {
    flex: 1,
    background: "linear-gradient(135deg, #ff6b35 0%, #f7931e 100%)",
    padding: "48px 40px",
    display: "flex",
    flexDirection: "column",
    gap: "20px",
    position: "relative",
    overflow: "hidden",
    minWidth: "240px",
  },
  brand: {
    fontSize: "20px",
    fontWeight: "800",
    color: "#fff",
    fontFamily: "'Trebuchet MS', sans-serif",
  },
  tagline: {
    fontSize: "clamp(22px, 3vw, 32px)",
    fontWeight: "900",
    color: "#fff",
    margin: 0,
    lineHeight: 1.2,
    fontFamily: "'Trebuchet MS', sans-serif",
  },
  sub: {
    fontSize: "14px",
    color: "rgba(255,255,255,0.85)",
    lineHeight: 1.6,
    margin: 0,
  },
  circles: {
    position: "absolute",
    bottom: "-60px",
    right: "-60px",
  },
  c1: {
    width: "200px",
    height: "200px",
    borderRadius: "50%",
    background: "rgba(255,255,255,0.1)",
    position: "absolute",
    bottom: 0,
    right: 0,
  },
  c2: {
    width: "130px",
    height: "130px",
    borderRadius: "50%",
    background: "rgba(255,255,255,0.15)",
    position: "absolute",
    bottom: "40px",
    right: "40px",
  },
  right: {
    flex: 1,
    background: "#fff",
    padding: "48px 40px",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    minWidth: "280px",
  },
  title: {
    fontSize: "26px",
    fontWeight: "800",
    color: "#1a1a2e",
    margin: "0 0 6px",
    fontFamily: "'Trebuchet MS', sans-serif",
  },
  subtitle: {
    fontSize: "14px",
    color: "#999",
    margin: "0 0 32px",
  },
  form: {
    display: "flex",
    flexDirection: "column",
    gap: "20px",
  },
  field: {
    display: "flex",
    flexDirection: "column",
    gap: "6px",
  },
  label: {
    fontSize: "13px",
    fontWeight: "600",
    color: "#555",
    letterSpacing: "0.03em",
  },
  input: {
    padding: "12px 16px",
    border: "2px solid #eee",
    borderRadius: "10px",
    fontSize: "15px",
    outline: "none",
    transition: "border 0.15s",
    fontFamily: "inherit",
    color: "#1a1a2e",
  },
  error: {
    color: "#e53e3e",
    fontSize: "13px",
    margin: 0,
    background: "#fff5f5",
    padding: "10px 14px",
    borderRadius: "8px",
  },
  btn: {
    padding: "14px",
    background: "#ff6b35",
    color: "#fff",
    border: "none",
    borderRadius: "12px",
    fontWeight: "800",
    fontSize: "15px",
    cursor: "pointer",
    marginTop: "4px",
  },
  hint: {
    marginTop: "20px",
    fontSize: "12px",
    color: "#bbb",
    textAlign: "center",
  },
};

import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer style={styles.footer}>
      {/* Top section */}
      <div style={styles.top}>
        {/* Brand */}
        <div style={styles.brand}>
          <div style={styles.logo}>🛍 Shopsy</div>
          <p style={styles.tagline}>
            Your favourite store for quality products at unbeatable prices.
            Shop smart, live better.
          </p>
          <div style={styles.socials}>
            <a href="#" style={styles.social}>📘</a>
            <a href="#" style={styles.social}>📸</a>
            <a href="#" style={styles.social}>🐦</a>
            <a href="#" style={styles.social}>▶️</a>
          </div>
        </div>

        {/* Quick Links */}
        <div style={styles.col}>
          <h4 style={styles.colTitle}>Quick Links</h4>
          <Link to="/" style={styles.colLink}>Home</Link>
          <Link to="/cart" style={styles.colLink}>Cart</Link>
          <Link to="/login" style={styles.colLink}>Login</Link>
          <a href="#products" style={styles.colLink}>Products</a>
        </div>

        {/* Categories */}
        <div style={styles.col}>
          <h4 style={styles.colTitle}>Categories</h4>
          <a href="#" style={styles.colLink}>Electronics</a>
          <a href="#" style={styles.colLink}>Fashion</a>
          <a href="#" style={styles.colLink}>Kitchen</a>
          <a href="#" style={styles.colLink}>Sports</a>
        </div>

        {/* Contact */}
        <div style={styles.col}>
          <h4 style={styles.colTitle}>Contact Us</h4>
          <p style={styles.contactItem}>📍 Lucknow, India</p>
          <p style={styles.contactItem}>📞 +91 98765 43210</p>
          <p style={styles.contactItem}>✉️ hello@shopsy.com</p>
          <p style={styles.contactItem}>🕐 Mon–Sat: 9am – 6pm</p>
        </div>
      </div>

      {/* Divider */}
      <div style={styles.divider} />

      {/* Bottom section */}
      <div style={styles.bottom}>
        <p style={styles.copy}>© 2026 Shopsy. All rights reserved.</p>
        <div style={styles.bottomLinks}>
          <a href="#" style={styles.bottomLink}>Privacy Policy</a>
          <a href="#" style={styles.bottomLink}>Terms of Service</a>
          <a href="#" style={styles.bottomLink}>Refund Policy</a>
        </div>
        <p style={styles.made}>Made with ❤️ in India</p>
      </div>
    </footer>
  );
}

const styles = {
  footer: {
    background: "#1a1a2e",
    color: "#fff",
    padding: "60px 40px 0",
    marginTop: "60px",
  },
  top: {
    display: "grid",
    gridTemplateColumns: "2fr 1fr 1fr 1fr",
    gap: "40px",
    paddingBottom: "40px",
  },
  brand: {
    display: "flex",
    flexDirection: "column",
    gap: "16px",
  },
  logo: {
    fontSize: "24px",
    fontWeight: "800",
    color: "#ff6b35",
    fontFamily: "'Trebuchet MS', sans-serif",
  },
  tagline: {
    fontSize: "14px",
    color: "#aaa",
    lineHeight: 1.7,
    maxWidth: "280px",
    margin: 0,
  },
  socials: {
    display: "flex",
    gap: "12px",
  },
  social: {
    fontSize: "20px",
    textDecoration: "none",
    background: "rgba(255,255,255,0.08)",
    width: "38px",
    height: "38px",
    borderRadius: "8px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    transition: "background 0.2s",
  },
  col: {
    display: "flex",
    flexDirection: "column",
    gap: "12px",
  },
  colTitle: {
    fontSize: "15px",
    fontWeight: "700",
    color: "#ff6b35",
    margin: "0 0 4px",
    fontFamily: "'Trebuchet MS', sans-serif",
    letterSpacing: "0.03em",
  },
  colLink: {
    fontSize: "14px",
    color: "#bbb",
    textDecoration: "none",
    transition: "color 0.15s",
  },
  contactItem: {
    fontSize: "13px",
    color: "#bbb",
    margin: 0,
    lineHeight: 1.6,
  },
  divider: {
    height: "1px",
    background: "rgba(255,255,255,0.08)",
    margin: "0 0 24px",
  },
  bottom: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    flexWrap: "wrap",
    gap: "12px",
    paddingBottom: "28px",
  },
  copy: {
    fontSize: "13px",
    color: "#666",
    margin: 0,
  },
  bottomLinks: {
    display: "flex",
    gap: "24px",
  },
  bottomLink: {
    fontSize: "13px",
    color: "#666",
    textDecoration: "none",
  },
  made: {
    fontSize: "13px",
    color: "#666",
    margin: 0,
  },
};

export default function Banner() {
  return (
    <div style={styles.banner}>
      <div style={styles.content}>
        <p style={styles.tag}>🔥 New Arrivals Every Week</p>
        <h1 style={styles.title}>
          Shop Smart,<br />
          <span style={styles.accent}>Live Better.</span>
        </h1>
        <p style={styles.sub}>
          Discover thousands of products at unbeatable prices.
          Quality you can trust, deals you'll love.
        </p>
        <div style={styles.btnRow}>
          <a href="#products" style={styles.btnPrimary}>Shop Now →</a>
          <a href="#products" style={styles.btnSecondary}>View Deals</a>
        </div>
      </div>
      <div style={styles.visual}>
        <div style={styles.circle1} />
        <div style={styles.circle2} />
        <div style={styles.emojiFloat}>🛍️</div>
        <div style={styles.emojiFloat2}>✨</div>
        <div style={styles.emojiFloat3}>🎁</div>
      </div>
    </div>
  );
}

const styles = {
  banner: {
    background: "linear-gradient(135deg, #ff6b35 0%, #f7c59f 100%)",
    minHeight: "420px",
    display: "flex",
    alignItems: "center",
    padding: "60px 40px",
    position: "relative",
    overflow: "hidden",
  },
  content: {
    flex: 1,
    zIndex: 2,
    maxWidth: "560px",
  },
  tag: {
    fontSize: "14px",
    fontWeight: "600",
    color: "rgba(255,255,255,0.85)",
    letterSpacing: "0.05em",
    marginBottom: "16px",
    fontFamily: "monospace",
  },
  title: {
    fontSize: "clamp(36px, 5vw, 64px)",
    fontWeight: "900",
    color: "#fff",
    lineHeight: 1.1,
    margin: "0 0 20px",
    fontFamily: "'Trebuchet MS', sans-serif",
    textShadow: "0 2px 20px rgba(0,0,0,0.15)",
  },
  accent: {
    color: "#1a1a2e",
  },
  sub: {
    fontSize: "16px",
    color: "rgba(255,255,255,0.9)",
    lineHeight: 1.65,
    marginBottom: "32px",
    maxWidth: "420px",
  },
  btnRow: {
    display: "flex",
    gap: "14px",
    flexWrap: "wrap",
  },
  btnPrimary: {
    background: "#1a1a2e",
    color: "#fff",
    padding: "14px 28px",
    borderRadius: "30px",
    textDecoration: "none",
    fontWeight: "700",
    fontSize: "15px",
    boxShadow: "0 4px 20px rgba(26,26,46,0.3)",
  },
  btnSecondary: {
    background: "rgba(255,255,255,0.25)",
    color: "#fff",
    padding: "14px 28px",
    borderRadius: "30px",
    textDecoration: "none",
    fontWeight: "600",
    fontSize: "15px",
    border: "1px solid rgba(255,255,255,0.5)",
  },
  visual: {
    flex: 1,
    position: "relative",
    height: "300px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },
  circle1: {
    position: "absolute",
    width: "260px",
    height: "260px",
    borderRadius: "50%",
    background: "rgba(255,255,255,0.15)",
    top: "50%",
    left: "50%",
    transform: "translate(-50%,-50%)",
  },
  circle2: {
    position: "absolute",
    width: "180px",
    height: "180px",
    borderRadius: "50%",
    background: "rgba(255,255,255,0.2)",
    top: "50%",
    left: "50%",
    transform: "translate(-50%,-50%)",
  },
  emojiFloat: {
    fontSize: "80px",
    position: "relative",
    zIndex: 2,
    filter: "drop-shadow(0 8px 24px rgba(0,0,0,0.15))",
  },
  emojiFloat2: {
    fontSize: "36px",
    position: "absolute",
    top: "20px",
    right: "60px",
    animation: "float 3s ease-in-out infinite",
  },
  emojiFloat3: {
    fontSize: "32px",
    position: "absolute",
    bottom: "30px",
    left: "60px",
  },
};

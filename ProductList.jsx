import { useState } from "react";

const PRODUCTS = [
  { id: 1, name: "Wireless Headphones", price: 1299, category: "Electronics", emoji: "🎧", rating: 4.5, reviews: 128 },
  { id: 2, name: "Running Shoes", price: 2499, category: "Fashion", emoji: "👟", rating: 4.7, reviews: 86 },
  { id: 3, name: "Coffee Maker", price: 3199, category: "Kitchen", emoji: "☕", rating: 4.3, reviews: 54 },
  { id: 4, name: "Yoga Mat", price: 799, category: "Sports", emoji: "🧘", rating: 4.6, reviews: 210 },
  { id: 5, name: "Sunglasses", price: 999, category: "Fashion", emoji: "🕶️", rating: 4.4, reviews: 67 },
  { id: 6, name: "Backpack", price: 1599, category: "Fashion", emoji: "🎒", rating: 4.8, reviews: 143 },
  { id: 7, name: "Smart Watch", price: 4999, category: "Electronics", emoji: "⌚", rating: 4.5, reviews: 92 },
  { id: 8, name: "Water Bottle", price: 499, category: "Sports", emoji: "🍶", rating: 4.9, reviews: 305 },
];

const CATEGORIES = ["All", "Electronics", "Fashion", "Kitchen", "Sports"];

export default function ProductList({ addToCart }) {
  const [activeCategory, setActiveCategory] = useState("All");
  const [added, setAdded] = useState({});

  const filtered =
    activeCategory === "All"
      ? PRODUCTS
      : PRODUCTS.filter((p) => p.category === activeCategory);

  const handleAdd = (product) => {
    addToCart(product);
    setAdded((prev) => ({ ...prev, [product.id]: true }));
    setTimeout(() => setAdded((prev) => ({ ...prev, [product.id]: false })), 1200);
  };

  return (
    <section id="products" style={styles.section}>
      <div style={styles.header}>
        <h2 style={styles.title}>Our Products</h2>
        <div style={styles.filters}>
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              style={{
                ...styles.filterBtn,
                ...(activeCategory === cat ? styles.filterActive : {}),
              }}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div style={styles.grid}>
        {filtered.map((product) => (
          <div key={product.id} style={styles.card}>
            <div style={styles.imageArea}>
              <span style={styles.emoji}>{product.emoji}</span>
              <span style={styles.categoryBadge}>{product.category}</span>
            </div>
            <div style={styles.info}>
              <h3 style={styles.productName}>{product.name}</h3>
              <div style={styles.ratingRow}>
                <span style={styles.stars}>{"★".repeat(Math.round(product.rating))}{"☆".repeat(5 - Math.round(product.rating))}</span>
                <span style={styles.reviews}>({product.reviews})</span>
              </div>
              <div style={styles.priceRow}>
                <span style={styles.price}>₹{product.price.toLocaleString()}</span>
              </div>
              <button
                onClick={() => handleAdd(product)}
                style={{
                  ...styles.addBtn,
                  ...(added[product.id] ? styles.addedBtn : {}),
                }}
              >
                {added[product.id] ? "✓ Added!" : "Add to Cart"}
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

const styles = {
  section: {
    padding: "48px 40px",
    background: "#f8f9fa",
    minHeight: "100vh",
  },
  header: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: "32px",
    flexWrap: "wrap",
    gap: "16px",
  },
  title: {
    fontSize: "28px",
    fontWeight: "800",
    color: "#1a1a2e",
    margin: 0,
    fontFamily: "'Trebuchet MS', sans-serif",
  },
  filters: {
    display: "flex",
    gap: "8px",
    flexWrap: "wrap",
  },
  filterBtn: {
    padding: "8px 18px",
    border: "2px solid #e0e0e0",
    background: "#fff",
    borderRadius: "20px",
    cursor: "pointer",
    fontSize: "13px",
    fontWeight: "600",
    color: "#666",
    transition: "all 0.15s",
  },
  filterActive: {
    background: "#ff6b35",
    borderColor: "#ff6b35",
    color: "#fff",
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))",
    gap: "24px",
  },
  card: {
    background: "#fff",
    borderRadius: "16px",
    overflow: "hidden",
    boxShadow: "0 2px 12px rgba(0,0,0,0.06)",
    transition: "transform 0.2s, box-shadow 0.2s",
    cursor: "pointer",
  },
  imageArea: {
    background: "linear-gradient(135deg, #fff5f0, #ffeee6)",
    height: "160px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    position: "relative",
  },
  emoji: {
    fontSize: "64px",
    filter: "drop-shadow(0 4px 8px rgba(0,0,0,0.1))",
  },
  categoryBadge: {
    position: "absolute",
    top: "12px",
    right: "12px",
    background: "rgba(255,107,53,0.1)",
    color: "#ff6b35",
    fontSize: "11px",
    fontWeight: "700",
    padding: "4px 10px",
    borderRadius: "12px",
    fontFamily: "monospace",
    letterSpacing: "0.05em",
  },
  info: {
    padding: "16px 20px 20px",
  },
  productName: {
    fontSize: "16px",
    fontWeight: "700",
    color: "#1a1a2e",
    margin: "0 0 8px",
  },
  ratingRow: {
    display: "flex",
    alignItems: "center",
    gap: "6px",
    marginBottom: "10px",
  },
  stars: {
    color: "#f59e0b",
    fontSize: "13px",
    letterSpacing: "1px",
  },
  reviews: {
    fontSize: "12px",
    color: "#999",
  },
  priceRow: {
    marginBottom: "14px",
  },
  price: {
    fontSize: "22px",
    fontWeight: "800",
    color: "#ff6b35",
  },
  addBtn: {
    width: "100%",
    padding: "10px",
    background: "#1a1a2e",
    color: "#fff",
    border: "none",
    borderRadius: "10px",
    fontWeight: "700",
    fontSize: "14px",
    cursor: "pointer",
    transition: "background 0.2s",
  },
  addedBtn: {
    background: "#22c55e",
  },
};

import { Link } from "react-router-dom";

export default function AddToCart({ cart, removeFromCart, updateQty }) {
  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  if (cart.length === 0) {
    return (
      <div style={styles.empty}>
        <div style={styles.emptyIcon}>🛒</div>
        <h2 style={styles.emptyTitle}>Your cart is empty</h2>
        <p style={styles.emptySub}>Looks like you haven't added anything yet.</p>
        <Link to="/" style={styles.shopBtn}>Browse Products →</Link>
      </div>
    );
  }

  return (
    <div style={styles.page}>
      <div style={styles.container}>
        {/* Cart Items */}
        <div style={styles.left}>
          <h2 style={styles.heading}>Your Cart ({cart.length} items)</h2>
          {cart.map((item) => (
            <div key={item.id} style={styles.cartItem}>
              <div style={styles.itemEmoji}>{item.emoji}</div>
              <div style={styles.itemInfo}>
                <h3 style={styles.itemName}>{item.name}</h3>
                <p style={styles.itemPrice}>₹{item.price.toLocaleString()} each</p>
                <div style={styles.qtyRow}>
                  <button style={styles.qtyBtn} onClick={() => updateQty(item.id, item.qty - 1)}>−</button>
                  <span style={styles.qty}>{item.qty}</span>
                  <button style={styles.qtyBtn} onClick={() => updateQty(item.id, item.qty + 1)}>+</button>
                </div>
              </div>
              <div style={styles.itemRight}>
                <p style={styles.itemTotal}>₹{(item.price * item.qty).toLocaleString()}</p>
                <button style={styles.removeBtn} onClick={() => removeFromCart(item.id)}>🗑 Remove</button>
              </div>
            </div>
          ))}
        </div>

        {/* Order Summary */}
        <div style={styles.right}>
          <div style={styles.summaryCard}>
            <h3 style={styles.summaryTitle}>Order Summary</h3>
            {cart.map((item) => (
              <div key={item.id} style={styles.summaryRow}>
                <span>{item.name} × {item.qty}</span>
                <span>₹{(item.price * item.qty).toLocaleString()}</span>
              </div>
            ))}
            <div style={styles.divider} />
            <div style={styles.totalRow}>
              <span style={styles.totalLabel}>Total</span>
              <span style={styles.totalAmount}>₹{total.toLocaleString()}</span>
            </div>
            <button style={styles.checkoutBtn}>Proceed to Checkout →</button>
            <Link to="/" style={styles.continueLink}>← Continue Shopping</Link>
          </div>
        </div>
      </div>
    </div>
  );
}

const styles = {
  page: {
    background: "#f8f9fa",
    minHeight: "100vh",
    padding: "40px",
  },
  container: {
    display: "flex",
    gap: "32px",
    maxWidth: "1100px",
    margin: "0 auto",
    alignItems: "flex-start",
    flexWrap: "wrap",
  },
  left: {
    flex: 2,
    minWidth: "300px",
  },
  right: {
    flex: 1,
    minWidth: "280px",
    position: "sticky",
    top: "80px",
  },
  heading: {
    fontSize: "24px",
    fontWeight: "800",
    color: "#1a1a2e",
    marginBottom: "24px",
    fontFamily: "'Trebuchet MS', sans-serif",
  },
  cartItem: {
    background: "#fff",
    borderRadius: "16px",
    padding: "20px",
    display: "flex",
    gap: "20px",
    marginBottom: "16px",
    boxShadow: "0 2px 8px rgba(0,0,0,0.05)",
    alignItems: "center",
  },
  itemEmoji: {
    fontSize: "48px",
    background: "#fff5f0",
    borderRadius: "12px",
    padding: "12px",
    lineHeight: 1,
  },
  itemInfo: {
    flex: 1,
  },
  itemName: {
    fontSize: "16px",
    fontWeight: "700",
    color: "#1a1a2e",
    margin: "0 0 4px",
  },
  itemPrice: {
    fontSize: "13px",
    color: "#999",
    margin: "0 0 12px",
  },
  qtyRow: {
    display: "flex",
    alignItems: "center",
    gap: "12px",
  },
  qtyBtn: {
    width: "30px",
    height: "30px",
    border: "2px solid #e0e0e0",
    background: "#fff",
    borderRadius: "8px",
    fontSize: "16px",
    fontWeight: "700",
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    color: "#1a1a2e",
  },
  qty: {
    fontWeight: "700",
    fontSize: "16px",
    minWidth: "20px",
    textAlign: "center",
  },
  itemRight: {
    display: "flex",
    flexDirection: "column",
    alignItems: "flex-end",
    gap: "12px",
  },
  itemTotal: {
    fontSize: "18px",
    fontWeight: "800",
    color: "#ff6b35",
    margin: 0,
  },
  removeBtn: {
    background: "#fff0f0",
    color: "#e53e3e",
    border: "none",
    padding: "6px 12px",
    borderRadius: "8px",
    fontSize: "13px",
    cursor: "pointer",
    fontWeight: "600",
  },
  summaryCard: {
    background: "#fff",
    borderRadius: "16px",
    padding: "28px",
    boxShadow: "0 2px 16px rgba(0,0,0,0.08)",
  },
  summaryTitle: {
    fontSize: "18px",
    fontWeight: "800",
    color: "#1a1a2e",
    marginBottom: "20px",
  },
  summaryRow: {
    display: "flex",
    justifyContent: "space-between",
    fontSize: "14px",
    color: "#666",
    marginBottom: "10px",
  },
  divider: {
    height: "1px",
    background: "#eee",
    margin: "16px 0",
  },
  totalRow: {
    display: "flex",
    justifyContent: "space-between",
    marginBottom: "24px",
  },
  totalLabel: {
    fontSize: "16px",
    fontWeight: "700",
    color: "#1a1a2e",
  },
  totalAmount: {
    fontSize: "22px",
    fontWeight: "900",
    color: "#ff6b35",
  },
  checkoutBtn: {
    width: "100%",
    padding: "14px",
    background: "#ff6b35",
    color: "#fff",
    border: "none",
    borderRadius: "12px",
    fontWeight: "800",
    fontSize: "15px",
    cursor: "pointer",
    marginBottom: "12px",
  },
  continueLink: {
    display: "block",
    textAlign: "center",
    color: "#666",
    fontSize: "14px",
    textDecoration: "none",
    fontWeight: "500",
  },
  empty: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    minHeight: "70vh",
    gap: "16px",
    textAlign: "center",
    padding: "40px",
  },
  emptyIcon: { fontSize: "80px" },
  emptyTitle: {
    fontSize: "28px",
    fontWeight: "800",
    color: "#1a1a2e",
    margin: 0,
  },
  emptySub: {
    color: "#999",
    fontSize: "16px",
    margin: 0,
  },
  shopBtn: {
    background: "#ff6b35",
    color: "#fff",
    padding: "12px 28px",
    borderRadius: "24px",
    textDecoration: "none",
    fontWeight: "700",
    marginTop: "8px",
  },
};

import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function CartItem({ item, onUpdate, onRemove }) {
  const [removing, setRemoving] = useState(false);

  const handleRemove = async () => {
    setRemoving(true);
    await onRemove(item.menuItem._id);
  };

  return (
    <div style={{
      display: "flex",
      alignItems: "center",
      gap: "20px",
      padding: "20px",
      background: removing ? "rgba(192,57,43,0.05)" : "rgba(255,255,255,0.03)",
      border: "1px solid rgba(255,255,255,0.06)",
      borderRadius: "14px",
      transition: "all 0.3s ease",
      opacity: removing ? 0.5 : 1,
    }}>
      {/* Image */}
      <div style={{
        width: "80px",
        height: "80px",
        borderRadius: "12px",
        overflow: "hidden",
        flexShrink: 0,
      }}>
        <img
          src={item.menuItem.image}
          alt={item.menuItem.name}
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
          onError={e => e.target.src = "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=200"}
        />
      </div>

      {/* Info */}
      <div style={{ flexGrow: 1 }}>
        <h3 style={{
          fontFamily: "'Cormorant Garamond', serif",
          fontSize: "18px",
          fontWeight: "700",
          color: "#FAFAF8",
          marginBottom: "4px",
        }}>{item.menuItem.name}</h3>
        {item.menuItem.category && (
          <span style={{
            background: "rgba(201,168,76,0.1)",
            color: "#C9A84C",
            fontSize: "10px",
            fontWeight: "700",
            padding: "3px 10px",
            borderRadius: "100px",
            letterSpacing: "1px",
            textTransform: "uppercase",
            fontFamily: "'Inter', sans-serif",
          }}>{item.menuItem.category}</span>
        )}
        <div style={{
          fontFamily: "'Cormorant Garamond', serif",
          fontSize: "20px",
          color: "rgba(255,255,255,0.5)",
          marginTop: "6px",
        }}>₹{item.menuItem.price} each</div>
      </div>

      {/* Quantity */}
      <div style={{
        display: "flex",
        alignItems: "center",
        gap: "0",
        background: "rgba(255,255,255,0.05)",
        borderRadius: "10px",
        overflow: "hidden",
        border: "1px solid rgba(255,255,255,0.1)",
      }}>
        <button
          onClick={() => onUpdate(item.menuItem._id, -1)}
          style={{
            width: "38px", height: "38px",
            background: "none",
            border: "none",
            color: "#FAFAF8",
            fontSize: "18px",
            cursor: "pointer",
            display: "flex", alignItems: "center", justifyContent: "center",
            transition: "background 0.2s ease",
          }}
          onMouseEnter={e => e.currentTarget.style.background = "rgba(255,255,255,0.08)"}
          onMouseLeave={e => e.currentTarget.style.background = "none"}
        >−</button>
        <span style={{
          width: "38px",
          textAlign: "center",
          fontFamily: "'Inter', sans-serif",
          fontSize: "15px",
          fontWeight: "700",
          color: "#FAFAF8",
        }}>{item.quantity}</span>
        <button
          onClick={() => onUpdate(item.menuItem._id, 1)}
          style={{
            width: "38px", height: "38px",
            background: "none",
            border: "none",
            color: "#C9A84C",
            fontSize: "18px",
            cursor: "pointer",
            display: "flex", alignItems: "center", justifyContent: "center",
            transition: "background 0.2s ease",
          }}
          onMouseEnter={e => e.currentTarget.style.background = "rgba(201,168,76,0.08)"}
          onMouseLeave={e => e.currentTarget.style.background = "none"}
        >+</button>
      </div>

      {/* Total */}
      <div style={{
        minWidth: "80px",
        textAlign: "right",
      }}>
        <div style={{
          fontFamily: "'Cormorant Garamond', serif",
          fontSize: "22px",
          fontWeight: "700",
          color: "#C9A84C",
        }}>₹{item.menuItem.price * item.quantity}</div>
      </div>

      {/* Remove */}
      <button
        onClick={handleRemove}
        style={{
          width: "36px", height: "36px",
          borderRadius: "8px",
          background: "rgba(192,57,43,0.1)",
          border: "1px solid rgba(192,57,43,0.2)",
          color: "#C0392B",
          fontSize: "16px",
          cursor: "pointer",
          display: "flex", alignItems: "center", justifyContent: "center",
          transition: "all 0.3s ease",
          flexShrink: 0,
        }}
        onMouseEnter={e => { e.currentTarget.style.background = "rgba(192,57,43,0.2)"; e.currentTarget.style.transform = "scale(1.1)"; }}
        onMouseLeave={e => { e.currentTarget.style.background = "rgba(192,57,43,0.1)"; e.currentTarget.style.transform = "scale(1)"; }}
      >×</button>
    </div>
  );
}

export default function Cart() {
  const [cart, setCart] = useState({ items: [] });
  const [loading, setLoading] = useState(true);
  const [coupon, setCoupon] = useState("");
  const [discount, setDiscount] = useState(0);
  const [couponApplied, setCouponApplied] = useState(false);
  const [checkoutSuccess, setCheckoutSuccess] = useState(false);
  const navigate = useNavigate();

  const VALID_COUPONS = { "FLAVOUR20": 20, "GOLD10": 10, "FIRSTORDER": 30 };

  const fetchCart = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/cart");
      const data = await res.json();
      const items = Array.isArray(data.items) ? data.items : Array.isArray(data) ? data : [];
      // Filter out items where menuItem is null (deleted from DB)
      const validItems = items.filter(i => i && i.menuItem);
      setCart({ ...data, items: validItems });
      setLoading(false);
    } catch {
      setCart({ items: [] });
      setLoading(false);
    }
  };

  useEffect(() => { fetchCart(); }, []);

  const updateQuantity = async (itemId, change) => {
    const currentItem = cart.items.find(i => i.menuItem._id === itemId);
    if (!currentItem) return;
    const newQty = currentItem.quantity + change;
    if (newQty <= 0) { await removeItem(itemId); return; }
    await fetch("http://localhost:5000/api/cart/update", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ itemId, quantity: newQty }),
    });
    fetchCart();
  };

  const removeItem = async (itemId) => {
    await fetch(`http://localhost:5000/api/cart/${itemId}`, { method: "DELETE" });
    fetchCart();
  };

  const clearCart = async () => {
    await fetch("http://localhost:5000/api/cart/clear", { method: "DELETE" });
    setCart({ items: [] });
  };

  const validItems = cart.items.filter(i => i && i.menuItem);
  const subtotal = validItems.reduce((s, i) => s + (i.menuItem?.price || 0) * i.quantity, 0);
  const deliveryFee = subtotal > 0 ? (subtotal > 500 ? 0 : 49) : 0;
  const taxes = Math.round(subtotal * 0.05);
  const discountAmount = Math.round(subtotal * discount / 100);
  const total = subtotal + deliveryFee + taxes - discountAmount;

  const applyCoupon = () => {
    const upper = coupon.toUpperCase();
    if (VALID_COUPONS[upper]) {
      setDiscount(VALID_COUPONS[upper]);
      setCouponApplied(true);
    } else {
      alert("Invalid coupon code");
    }
  };

  const checkout = async () => {
    if (!cart.items.length) return;
    setCheckoutSuccess(true);
    await clearCart();
    setTimeout(() => { navigate("/menu"); }, 3500);
  };

  if (loading) {
    return (
      <div style={{ minHeight: "100vh", background: "#080808", display: "flex", alignItems: "center", justifyContent: "center", flexDirection: "column", gap: "20px" }}>
        <div style={{ width: "50px", height: "50px", border: "3px solid rgba(201,168,76,0.2)", borderTopColor: "#C9A84C", borderRadius: "50%", animation: "spin 1s linear infinite" }} />
        <div style={{ fontFamily: "'Inter', sans-serif", color: "rgba(255,255,255,0.4)", fontSize: "14px", letterSpacing: "2px" }}>Loading your cart...</div>
        <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
      </div>
    );
  }

  if (checkoutSuccess) {
    return (
      <div style={{ minHeight: "100vh", background: "#080808", display: "flex", alignItems: "center", justifyContent: "center", flexDirection: "column", gap: "20px", textAlign: "center", padding: "40px" }}>
        <div style={{
          width: "100px", height: "100px",
          borderRadius: "50%",
          background: "linear-gradient(135deg, #C9A84C, #9A7A2A)",
          display: "flex", alignItems: "center", justifyContent: "center",
          fontSize: "48px",
          animation: "scaleIn 0.5s ease, pulse-gold 2s ease 0.5s infinite",
          boxShadow: "0 0 60px rgba(201,168,76,0.5)",
        }}>✓</div>
        <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "44px", fontWeight: "700", color: "#FAFAF8", marginTop: "10px" }}>Order Placed!</h2>
        <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "16px", color: "rgba(255,255,255,0.5)", fontWeight: "300" }}>Your culinary experience is on its way.</p>
        <div style={{ padding: "20px 40px", background: "rgba(201,168,76,0.08)", borderRadius: "12px", border: "1px solid rgba(201,168,76,0.2)", marginTop: "10px" }}>
          <div style={{ fontFamily: "'Inter', sans-serif", fontSize: "13px", color: "rgba(255,255,255,0.4)", marginBottom: "8px", letterSpacing: "1px" }}>ORDER TOTAL</div>
          <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "40px", fontWeight: "700", color: "#C9A84C" }}>₹{total}</div>
        </div>
        <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "13px", color: "rgba(255,255,255,0.3)" }}>Redirecting to menu...</p>
        <style>{`
          @keyframes scaleIn { from { transform: scale(0); opacity: 0; } to { transform: scale(1); opacity: 1; } }
          @keyframes pulse-gold { 0%,100% { box-shadow: 0 0 40px rgba(201,168,76,0.4); } 50% { box-shadow: 0 0 80px rgba(201,168,76,0.7); } }
        `}</style>
      </div>
    );
  }

  return (
    <div style={{ minHeight: "100vh", background: "#080808", paddingBottom: "60px" }}>

      {/* Navbar */}
      <nav style={{
        position: "sticky", top: 0, zIndex: 100,
        background: "rgba(8,8,8,0.95)",
        backdropFilter: "blur(20px)",
        borderBottom: "1px solid rgba(201,168,76,0.12)",
        padding: "0 40px",
        height: "70px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
      }}>
        <button
          onClick={() => navigate("/menu")}
          style={{
            display: "flex", alignItems: "center", gap: "10px",
            background: "none", border: "none",
            color: "rgba(255,255,255,0.6)",
            fontSize: "13px",
            fontWeight: "600",
            letterSpacing: "1px",
            textTransform: "uppercase",
            cursor: "pointer",
            fontFamily: "'Inter', sans-serif",
            transition: "color 0.3s ease",
          }}
          onMouseEnter={e => e.currentTarget.style.color = "#C9A84C"}
          onMouseLeave={e => e.currentTarget.style.color = "rgba(255,255,255,0.6)"}
        >
          ← Back to Menu
        </button>
        <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "22px", fontWeight: "700", color: "#FAFAF8" }}>
          Flavour<span style={{ color: "#C9A84C" }}>Hub</span>
        </div>
        <div style={{ width: "120px" }} />
      </nav>

      <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "48px 40px 0" }}>

        {/* Title */}
        <div style={{ marginBottom: "40px" }}>
          <div style={{ fontSize: "11px", letterSpacing: "4px", color: "#C9A84C", textTransform: "uppercase", fontFamily: "'Inter', sans-serif", fontWeight: "600", marginBottom: "12px" }}>Your Selections</div>
          <h1 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "clamp(36px, 5vw, 56px)", fontWeight: "600", color: "#FAFAF8" }}>
            Your <em style={{ color: "#C9A84C", fontStyle: "italic" }}>Cart</em>
          </h1>
        </div>

        {!validItems.length ? (
          /* Empty State */
          <div style={{ textAlign: "center", padding: "80px 20px" }}>
            <div style={{ fontSize: "80px", marginBottom: "24px" }}>🛒</div>
            <h3 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "36px", fontWeight: "600", color: "#FAFAF8", marginBottom: "12px" }}>Your cart is empty</h3>
            <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "15px", color: "rgba(255,255,255,0.4)", marginBottom: "32px", fontWeight: "300" }}>Discover our curated menu and add your favourite dishes</p>
            <button
              onClick={() => navigate("/menu")}
              style={{
                padding: "16px 40px",
                background: "linear-gradient(135deg, #C9A84C, #9A7A2A)",
                color: "#080808",
                border: "none",
                borderRadius: "8px",
                fontSize: "13px",
                fontWeight: "700",
                letterSpacing: "2px",
                textTransform: "uppercase",
                cursor: "pointer",
                fontFamily: "'Inter', sans-serif",
                boxShadow: "0 8px 30px rgba(201,168,76,0.3)",
              }}
            >Explore Menu</button>
          </div>
        ) : (
          <div style={{ display: "grid", gridTemplateColumns: "1fr 380px", gap: "40px", alignItems: "start" }} className="cart-layout">
            {/* Cart Items */}
            <div>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "20px" }}>
                <span style={{ fontFamily: "'Inter', sans-serif", fontSize: "13px", color: "rgba(255,255,255,0.4)", letterSpacing: "1px" }}>
                  {validItems.reduce((s, i) => s + i.quantity, 0)} items in cart
                </span>
                <button
                  onClick={clearCart}
                  style={{
                    background: "none",
                    border: "1px solid rgba(192,57,43,0.3)",
                    borderRadius: "6px",
                    color: "rgba(192,57,43,0.6)",
                    padding: "7px 14px",
                    fontSize: "12px",
                    fontWeight: "600",
                    letterSpacing: "1px",
                    textTransform: "uppercase",
                    cursor: "pointer",
                    fontFamily: "'Inter', sans-serif",
                    transition: "all 0.3s ease",
                  }}
                  onMouseEnter={e => { e.currentTarget.style.borderColor = "#C0392B"; e.currentTarget.style.color = "#C0392B"; e.currentTarget.style.background = "rgba(192,57,43,0.08)"; }}
                  onMouseLeave={e => { e.currentTarget.style.borderColor = "rgba(192,57,43,0.3)"; e.currentTarget.style.color = "rgba(192,57,43,0.6)"; e.currentTarget.style.background = "none"; }}
                >Clear All</button>
              </div>

              <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
                {validItems.map(item => (
                  <CartItem
                    key={item._id}
                    item={item}
                    onUpdate={updateQuantity}
                    onRemove={removeItem}
                  />
                ))}
              </div>

              <button
                onClick={() => navigate("/menu")}
                style={{
                  marginTop: "24px",
                  padding: "12px 24px",
                  background: "transparent",
                  border: "1px solid rgba(255,255,255,0.1)",
                  borderRadius: "8px",
                  color: "rgba(255,255,255,0.5)",
                  fontSize: "13px",
                  fontWeight: "600",
                  letterSpacing: "1px",
                  textTransform: "uppercase",
                  cursor: "pointer",
                  fontFamily: "'Inter', sans-serif",
                  transition: "all 0.3s ease",
                }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = "#C9A84C"; e.currentTarget.style.color = "#C9A84C"; }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = "rgba(255,255,255,0.1)"; e.currentTarget.style.color = "rgba(255,255,255,0.5)"; }}
              >+ Add More Items</button>
            </div>

            {/* Summary Card */}
            <div style={{
              background: "#141414",
              borderRadius: "20px",
              border: "1px solid rgba(201,168,76,0.15)",
              padding: "32px",
              position: "sticky",
              top: "90px",
            }}>
              <h3 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "24px", fontWeight: "700", color: "#FAFAF8", marginBottom: "28px" }}>Order Summary</h3>

              {/* Summary Rows */}
              {[
                { label: `Subtotal (${validItems.reduce((s, i) => s + i.quantity, 0)} items)`, value: `₹${subtotal}` },
                { label: "Delivery Fee", value: deliveryFee === 0 ? "FREE" : `₹${deliveryFee}`, valueColor: deliveryFee === 0 ? "#4CAF50" : undefined },
                { label: "Taxes & Levies (5%)", value: `₹${taxes}` },
                couponApplied && { label: `Discount (${discount}%)`, value: `-₹${discountAmount}`, valueColor: "#4CAF50" },
              ].filter(Boolean).map(row => (
                <div key={row.label} style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  padding: "10px 0",
                  borderBottom: "1px solid rgba(255,255,255,0.05)",
                }}>
                  <span style={{ fontFamily: "'Inter', sans-serif", fontSize: "13px", color: "rgba(255,255,255,0.5)" }}>{row.label}</span>
                  <span style={{ fontFamily: "'Inter', sans-serif", fontSize: "14px", fontWeight: "600", color: row.valueColor || "#FAFAF8" }}>{row.value}</span>
                </div>
              ))}

              {/* Total */}
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "20px 0 24px", borderTop: "1px solid rgba(201,168,76,0.2)", marginTop: "8px" }}>
                <span style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "20px", fontWeight: "700", color: "#FAFAF8" }}>Total</span>
                <span style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "32px", fontWeight: "700", color: "#C9A84C" }}>₹{total}</span>
              </div>

              {deliveryFee === 0 && subtotal > 0 && (
                <div style={{ background: "rgba(76,175,80,0.08)", border: "1px solid rgba(76,175,80,0.2)", borderRadius: "8px", padding: "10px 14px", marginBottom: "20px" }}>
                  <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "12px", color: "#4CAF50", fontWeight: "600" }}>🎉 You saved ₹49 on delivery!</p>
                </div>
              )}

              {/* Coupon */}
              {!couponApplied && (
                <div style={{ marginBottom: "20px" }}>
                  <div style={{ display: "flex", gap: "8px" }}>
                    <input
                      type="text"
                      placeholder="Coupon code"
                      value={coupon}
                      onChange={e => setCoupon(e.target.value.toUpperCase())}
                      style={{
                        flex: 1,
                        padding: "12px 16px",
                        background: "rgba(255,255,255,0.04)",
                        border: "1px solid rgba(255,255,255,0.1)",
                        borderRadius: "8px",
                        color: "#FAFAF8",
                        fontFamily: "'Inter', sans-serif",
                        fontSize: "13px",
                        outline: "none",
                        letterSpacing: "1px",
                      }}
                    />
                    <button
                      onClick={applyCoupon}
                      style={{
                        padding: "12px 16px",
                        background: "rgba(201,168,76,0.15)",
                        border: "1px solid rgba(201,168,76,0.3)",
                        borderRadius: "8px",
                        color: "#C9A84C",
                        fontSize: "12px",
                        fontWeight: "700",
                        letterSpacing: "1px",
                        cursor: "pointer",
                        fontFamily: "'Inter', sans-serif",
                        whiteSpace: "nowrap",
                        transition: "all 0.3s ease",
                      }}
                    >Apply</button>
                  </div>
                  <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "11px", color: "rgba(255,255,255,0.25)", marginTop: "8px" }}>Try: FLAVOUR20, GOLD10, FIRSTORDER</p>
                </div>
              )}

              {couponApplied && (
                <div style={{ background: "rgba(201,168,76,0.08)", border: "1px solid rgba(201,168,76,0.2)", borderRadius: "8px", padding: "10px 14px", marginBottom: "20px", display: "flex", justifyContent: "space-between" }}>
                  <span style={{ fontFamily: "'Inter', sans-serif", fontSize: "12px", color: "#C9A84C", fontWeight: "600" }}>✓ {coupon.toUpperCase()} Applied!</span>
                  <button onClick={() => { setCouponApplied(false); setDiscount(0); setCoupon(""); }} style={{ background: "none", border: "none", color: "rgba(201,168,76,0.5)", cursor: "pointer", fontSize: "14px" }}>×</button>
                </div>
              )}

              {/* Checkout */}
              <button
                onClick={checkout}
                style={{
                  width: "100%",
                  padding: "18px",
                  background: "linear-gradient(135deg, #C9A84C 0%, #9A7A2A 100%)",
                  color: "#080808",
                  border: "none",
                  borderRadius: "12px",
                  fontSize: "14px",
                  fontWeight: "800",
                  letterSpacing: "2px",
                  textTransform: "uppercase",
                  cursor: "pointer",
                  fontFamily: "'Inter', sans-serif",
                  boxShadow: "0 8px 30px rgba(201,168,76,0.3)",
                  transition: "all 0.3s ease",
                }}
                onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-2px)"; e.currentTarget.style.boxShadow = "0 16px 50px rgba(201,168,76,0.5)"; }}
                onMouseLeave={e => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "0 8px 30px rgba(201,168,76,0.3)"; }}
              >
                Place Order — ₹{total}
              </button>

              {/* Payment icons */}
              <div style={{ marginTop: "20px", display: "flex", justifyContent: "center", gap: "14px", flexWrap: "wrap" }}>
                {["COD", "UPI", "CARD", "EMI"].map(method => (
                  <span key={method} style={{
                    fontFamily: "'Inter', sans-serif",
                    fontSize: "10px",
                    fontWeight: "700",
                    color: "rgba(255,255,255,0.25)",
                    letterSpacing: "1px",
                    padding: "4px 10px",
                    border: "1px solid rgba(255,255,255,0.08)",
                    borderRadius: "4px",
                  }}>{method}</span>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>

      <style>{`
        @media (max-width: 900px) {
          .cart-layout { grid-template-columns: 1fr !important; }
        }
        @media (max-width: 600px) {
          nav { padding: 0 16px !important; }
          div[style*="padding: 48px 40px"] { padding: 32px 16px 0 !important; }
        }
      `}</style>
    </div>
  );
}

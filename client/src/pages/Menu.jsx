import React, { useEffect, useState, useCallback } from "react";
import { useNavigate } from "react-router-dom";

/* ─── Rating Stars ─── */
function Stars({ rating }) {
  return (
    <div style={{ display: "flex", gap: "2px", alignItems: "center" }}>
      {[1, 2, 3, 4, 5].map(i => (
        <span key={i} style={{ fontSize: "12px", color: i <= Math.round(rating) ? "#C9A84C" : "rgba(255,255,255,0.15)" }}>★</span>
      ))}
    </div>
  );
}

/* ─── Dish Quick View Modal ─── */
function QuickView({ item, onClose, onAddToCart, isAdded }) {
  if (!item) return null;
  const prepTime = Math.floor(Math.random() * 20) + 15;
  const rating = (4.2 + Math.random() * 0.8).toFixed(1);

  return (
    <div
      onClick={onClose}
      style={{
        position: "fixed", inset: 0,
        background: "rgba(0,0,0,0.85)",
        backdropFilter: "blur(10px)",
        zIndex: 1000,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "20px",
        animation: "fadeIn 0.3s ease",
      }}
    >
      <div
        onClick={e => e.stopPropagation()}
        style={{
          background: "#141414",
          borderRadius: "20px",
          border: "1px solid rgba(201,168,76,0.2)",
          maxWidth: "760px",
          width: "100%",
          overflow: "hidden",
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          boxShadow: "0 40px 100px rgba(0,0,0,0.8)",
          animation: "scaleIn 0.3s ease",
        }}
      >
        {/* Image */}
        <div style={{ position: "relative" }}>
          <img
            src={item.image}
            alt={item.name}
            style={{ width: "100%", height: "100%", objectFit: "cover", minHeight: "360px" }}
            onError={e => e.target.src = "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=600&q=80"}
          />
          <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(20,20,20,0.6), transparent)" }} />
          <button
            onClick={onClose}
            style={{
              position: "absolute", top: "16px", right: "16px",
              width: "36px", height: "36px",
              borderRadius: "50%",
              background: "rgba(0,0,0,0.7)",
              border: "none",
              color: "#FAFAF8",
              fontSize: "18px",
              cursor: "pointer",
              display: "flex", alignItems: "center", justifyContent: "center",
            }}
          >×</button>
        </div>

        {/* Info */}
        <div style={{ padding: "36px", display: "flex", flexDirection: "column", gap: "16px" }}>
          <div>
            <span style={{
              background: "rgba(201,168,76,0.15)",
              color: "#C9A84C",
              fontSize: "10px",
              fontWeight: "700",
              letterSpacing: "2px",
              textTransform: "uppercase",
              padding: "4px 12px",
              borderRadius: "100px",
              fontFamily: "'Inter', sans-serif",
            }}>{item.category}</span>
          </div>

          <h3 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "28px", fontWeight: "700", color: "#FAFAF8", lineHeight: "1.2" }}>{item.name}</h3>

          <Stars rating={parseFloat(rating)} />

          <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "14px", color: "rgba(255,255,255,0.55)", lineHeight: "1.7", fontWeight: "300", flexGrow: 1 }}>
            {item.description || "A carefully crafted dish using the finest ingredients, prepared to perfection by our expert chefs."}
          </p>

          <div style={{ display: "flex", gap: "20px" }}>
            <div>
              <div style={{ fontFamily: "'Inter', sans-serif", fontSize: "10px", color: "rgba(255,255,255,0.35)", letterSpacing: "1px", textTransform: "uppercase", marginBottom: "4px" }}>Price</div>
              <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "32px", fontWeight: "700", color: "#C9A84C" }}>₹{item.price}</div>
            </div>
            <div>
              <div style={{ fontFamily: "'Inter', sans-serif", fontSize: "10px", color: "rgba(255,255,255,0.35)", letterSpacing: "1px", textTransform: "uppercase", marginBottom: "4px" }}>Prep Time</div>
              <div style={{ fontFamily: "'Inter', sans-serif", fontSize: "16px", fontWeight: "600", color: "#FAFAF8", marginTop: "4px" }}>⏱ {prepTime} mins</div>
            </div>
          </div>

          <button
            onClick={() => { onAddToCart(item._id); }}
            style={{
              padding: "16px",
              background: isAdded ? "#1A3D1A" : "linear-gradient(135deg, #C9A84C, #9A7A2A)",
              color: isAdded ? "#4CAF50" : "#080808",
              border: isAdded ? "1px solid #4CAF50" : "none",
              borderRadius: "10px",
              fontSize: "13px",
              fontWeight: "700",
              letterSpacing: "2px",
              textTransform: "uppercase",
              fontFamily: "'Inter', sans-serif",
              cursor: "pointer",
              transition: "all 0.3s ease",
            }}
          >
            {isAdded ? "✓ Added to Cart" : "Add to Cart"}
          </button>
        </div>
      </div>

      <style>{`
        @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
        @keyframes scaleIn { from { opacity: 0; transform: scale(0.95); } to { opacity: 1; transform: scale(1); } }
        @media (max-width: 600px) {
          div[style*="grid-template-columns: 1fr 1fr"] { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  );
}

/* ─── Menu Card ─── */
function MenuCard({ item, onAddToCart, isAdded, onQuickView }) {
  const [hovered, setHovered] = useState(false);
  const rating = (4.2 + (item.price % 10) * 0.08).toFixed(1);
  const prepTime = Math.floor((item.price % 15)) + 15;

  const isVeg = !["chicken", "mutton", "fish", "beef", "lamb", "prawn", "meat"].some(term =>
    item.name.toLowerCase().includes(term) || (item.description || "").toLowerCase().includes(term)
  );

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: "#141414",
        borderRadius: "16px",
        border: hovered ? "1px solid rgba(201,168,76,0.25)" : "1px solid rgba(255,255,255,0.05)",
        overflow: "hidden",
        transition: "all 0.4s ease",
        transform: hovered ? "translateY(-8px)" : "translateY(0)",
        boxShadow: hovered ? "0 24px 60px rgba(0,0,0,0.7)" : "none",
        display: "flex",
        flexDirection: "column",
      }}
    >
      {/* Image */}
      <div style={{ position: "relative", overflow: "hidden", aspectRatio: "4/3" }}>
        <img
          src={item.image}
          alt={item.name}
          loading="lazy"
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            transition: "transform 0.6s ease",
            transform: hovered ? "scale(1.08)" : "scale(1)",
          }}
          onError={e => e.target.src = "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=500&q=80"}
        />
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(20,20,20,0.5) 0%, transparent 50%)" }} />

        {/* Badges */}
        <div style={{ position: "absolute", top: "12px", left: "12px", display: "flex", gap: "6px", flexWrap: "wrap" }}>
          <span style={{
            width: "18px", height: "18px",
            borderRadius: "3px",
            border: `2px solid ${isVeg ? "#4CAF50" : "#C0392B"}`,
            display: "flex", alignItems: "center", justifyContent: "center",
            background: isVeg ? "rgba(76,175,80,0.15)" : "rgba(192,57,43,0.15)",
          }}>
            <div style={{ width: "8px", height: "8px", borderRadius: "50%", background: isVeg ? "#4CAF50" : "#C0392B" }} />
          </span>

          {item.price < 150 && (
            <span style={{
              background: "#8B1A1A",
              color: "#FAFAF8",
              fontSize: "9px",
              fontWeight: "700",
              padding: "3px 8px",
              borderRadius: "4px",
              letterSpacing: "1px",
              fontFamily: "'Inter', sans-serif",
            }}>🌶 SPICY</span>
          )}
        </div>

        {/* Quick view */}
        {hovered && (
          <button
            onClick={() => onQuickView(item)}
            style={{
              position: "absolute",
              top: "12px", right: "12px",
              padding: "6px 12px",
              background: "rgba(8,8,8,0.85)",
              backdropFilter: "blur(10px)",
              border: "1px solid rgba(201,168,76,0.3)",
              borderRadius: "6px",
              color: "#C9A84C",
              fontSize: "10px",
              fontWeight: "700",
              letterSpacing: "1px",
              textTransform: "uppercase",
              cursor: "pointer",
              fontFamily: "'Inter', sans-serif",
              animation: "fadeIn 0.2s ease",
            }}
          >Quick View</button>
        )}
      </div>

      {/* Content */}
      <div style={{ padding: "20px", display: "flex", flexDirection: "column", gap: "10px", flexGrow: 1 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: "8px" }}>
          <h3 style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: "18px",
            fontWeight: "700",
            color: "#FAFAF8",
            lineHeight: "1.2",
            flexGrow: 1,
          }}>{item.name}</h3>
        </div>

        <div>
          <span style={{
            background: "rgba(201,168,76,0.1)",
            color: "#C9A84C",
            fontSize: "9px",
            fontWeight: "700",
            letterSpacing: "1.5px",
            textTransform: "uppercase",
            padding: "3px 10px",
            borderRadius: "100px",
            fontFamily: "'Inter', sans-serif",
          }}>{item.category}</span>
        </div>

        {item.description && (
          <p style={{
            fontFamily: "'Inter', sans-serif",
            fontSize: "13px",
            color: "rgba(255,255,255,0.4)",
            lineHeight: "1.6",
            fontWeight: "300",
            overflow: "hidden",
            display: "-webkit-box",
            WebkitLineClamp: 2,
            WebkitBoxOrient: "vertical",
          }}>{item.description}</p>
        )}

        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: "4px" }}>
          <Stars rating={parseFloat(rating)} />
          <span style={{ fontFamily: "'Inter', sans-serif", fontSize: "11px", color: "rgba(255,255,255,0.3)" }}>⏱ {prepTime}m</span>
        </div>

        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: "8px" }}>
          <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "26px", fontWeight: "700", color: "#C9A84C" }}>
            ₹{item.price}
          </div>

          <button
            onClick={() => onAddToCart(item._id)}
            style={{
              padding: "10px 20px",
              background: isAdded
                ? "rgba(76,175,80,0.15)"
                : "linear-gradient(135deg, #C9A84C, #9A7A2A)",
              color: isAdded ? "#4CAF50" : "#080808",
              border: isAdded ? "1px solid rgba(76,175,80,0.4)" : "none",
              borderRadius: "8px",
              fontSize: "12px",
              fontWeight: "700",
              letterSpacing: "0.5px",
              cursor: "pointer",
              transition: "all 0.3s ease",
              fontFamily: "'Inter', sans-serif",
              transform: hovered && !isAdded ? "scale(1.05)" : "scale(1)",
              position: "relative",
              overflow: "hidden",
            }}
          >
            {isAdded ? "✓ Added" : "+ Add"}
          </button>
        </div>
      </div>
    </div>
  );
}

/* ─── Skeleton Loader ─── */
function SkeletonCard() {
  return (
    <div style={{
      background: "#141414",
      borderRadius: "16px",
      overflow: "hidden",
      border: "1px solid rgba(255,255,255,0.05)",
    }}>
      <div style={{
        aspectRatio: "4/3",
        background: "linear-gradient(90deg, #1A1A1A 25%, #222 50%, #1A1A1A 75%)",
        backgroundSize: "200% auto",
        animation: "shimmer 1.5s linear infinite",
      }} />
      <div style={{ padding: "20px", display: "flex", flexDirection: "column", gap: "12px" }}>
        {[80, 50, 100, 60].map((w, i) => (
          <div key={i} style={{
            height: "14px",
            width: `${w}%`,
            background: "linear-gradient(90deg, #1A1A1A 25%, #222 50%, #1A1A1A 75%)",
            backgroundSize: "200% auto",
            animation: "shimmer 1.5s linear infinite",
            borderRadius: "6px",
          }} />
        ))}
      </div>
      <style>{`
        @keyframes shimmer { 0% { background-position: 200%; } 100% { background-position: -200%; } }
      `}</style>
    </div>
  );
}

/* ─── Main Menu Component ─── */
export default function Menu() {
  const [menu, setMenu] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [loading, setLoading] = useState(true);
  const [cartCount, setCartCount] = useState(0);
  const [addedItems, setAddedItems] = useState(new Set());
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [sortBy, setSortBy] = useState("default");
  const [priceRange, setPriceRange] = useState(2000);
  const [quickViewItem, setQuickViewItem] = useState(null);
  const [notification, setNotification] = useState(null);
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user") || "{}");

  useEffect(() => { fetchMenu(); fetchCartCount(); }, []);

  useEffect(() => {
    let result = [...menu];
    if (selectedCategory !== "All") result = result.filter(i => i.category === selectedCategory);
    if (search) result = result.filter(i => i.name.toLowerCase().includes(search.toLowerCase()) || (i.description || "").toLowerCase().includes(search.toLowerCase()));
    result = result.filter(i => i.price <= priceRange);
    if (sortBy === "price-asc") result.sort((a, b) => a.price - b.price);
    if (sortBy === "price-desc") result.sort((a, b) => b.price - a.price);
    if (sortBy === "name") result.sort((a, b) => a.name.localeCompare(b.name));
    setFiltered(result);
  }, [menu, search, selectedCategory, sortBy, priceRange]);

  const fetchMenu = () => {
    fetch("http://localhost:5000/api/menu")
      .then(r => r.json())
      .then(data => {
        const items = Array.isArray(data) ? data : data.items || Object.values(data) || [];
        setMenu(items);
        setLoading(false);
      })
      .catch(() => { setMenu([]); setLoading(false); });
  };

  const fetchCartCount = () => {
    fetch("http://localhost:5000/api/cart")
      .then(r => r.json())
      .then(data => setCartCount(data.items?.length || 0))
      .catch(() => {});
  };

  const addToCart = useCallback(async (id) => {
    try {
      const res = await fetch("http://localhost:5000/api/cart/add", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ itemId: id }),
      });
      if (res.ok) {
        setCartCount(p => p + 1);
        setAddedItems(p => new Set([...p, id]));
        const item = menu.find(m => m._id === id);
        setNotification(`${item?.name || "Item"} added to cart!`);
        setTimeout(() => setNotification(null), 2500);
        setTimeout(() => {
          setAddedItems(p => { const s = new Set(p); s.delete(id); return s; });
        }, 2500);
      }
    } catch {}
  }, [menu]);

  const categories = ["All", ...new Set(menu.map(i => i.category))];

  const handleLogout = () => {
    localStorage.removeItem("user");
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <div style={{ minHeight: "100vh", background: "#080808", paddingBottom: "80px" }}>
      {/* Toast Notification */}
      {notification && (
        <div style={{
          position: "fixed",
          bottom: "100px",
          left: "50%",
          transform: "translateX(-50%)",
          background: "rgba(20,20,20,0.95)",
          border: "1px solid rgba(201,168,76,0.4)",
          borderRadius: "12px",
          padding: "14px 28px",
          color: "#C9A84C",
          fontFamily: "'Inter', sans-serif",
          fontSize: "13px",
          fontWeight: "600",
          zIndex: 500,
          backdropFilter: "blur(10px)",
          animation: "fadeIn 0.3s ease",
          letterSpacing: "0.5px",
          whiteSpace: "nowrap",
        }}>
          ✓ {notification}
        </div>
      )}

      {/* Quick View */}
      {quickViewItem && (
        <QuickView
          item={quickViewItem}
          onClose={() => setQuickViewItem(null)}
          onAddToCart={id => { addToCart(id); setQuickViewItem(null); }}
          isAdded={addedItems.has(quickViewItem._id)}
        />
      )}

      {/* Navbar */}
      <nav style={{
        position: "sticky",
        top: 0, zIndex: 200,
        background: "rgba(8,8,8,0.95)",
        backdropFilter: "blur(20px)",
        borderBottom: "1px solid rgba(201,168,76,0.12)",
        padding: "0 40px",
        height: "70px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
      }}>
        <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "22px", fontWeight: "700", color: "#FAFAF8", letterSpacing: "1px" }}>
          Flavour<span style={{ color: "#C9A84C" }}>Hub</span>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
          <span style={{ fontFamily: "'Inter', sans-serif", fontSize: "13px", color: "rgba(255,255,255,0.4)" }}>
            Hi, {user?.name?.split(" ")[0] || "Guest"}
          </span>
          <button
            onClick={() => navigate("/cart")}
            style={{
              position: "relative",
              width: "44px", height: "44px",
              borderRadius: "12px",
              background: "rgba(255,255,255,0.06)",
              border: "1px solid rgba(255,255,255,0.1)",
              color: "#FAFAF8",
              fontSize: "18px",
              cursor: "pointer",
              display: "flex", alignItems: "center", justifyContent: "center",
              transition: "all 0.3s ease",
            }}
            onMouseEnter={e => { e.currentTarget.style.borderColor = "#C9A84C"; e.currentTarget.style.background = "rgba(201,168,76,0.1)"; }}
            onMouseLeave={e => { e.currentTarget.style.borderColor = "rgba(255,255,255,0.1)"; e.currentTarget.style.background = "rgba(255,255,255,0.06)"; }}
          >
            🛒
            {cartCount > 0 && (
              <span style={{
                position: "absolute",
                top: "-6px", right: "-6px",
                width: "20px", height: "20px",
                borderRadius: "50%",
                background: "#C9A84C",
                color: "#080808",
                fontSize: "11px",
                fontWeight: "700",
                display: "flex", alignItems: "center", justifyContent: "center",
                fontFamily: "'Inter', sans-serif",
                animation: "pulse 1s ease infinite",
              }}>{cartCount}</span>
            )}
          </button>
          <button
            onClick={handleLogout}
            style={{
              padding: "9px 18px",
              background: "transparent",
              border: "1px solid rgba(192,57,43,0.3)",
              borderRadius: "8px",
              color: "rgba(192,57,43,0.7)",
              fontSize: "12px",
              fontWeight: "600",
              letterSpacing: "1px",
              textTransform: "uppercase",
              cursor: "pointer",
              fontFamily: "'Inter', sans-serif",
              transition: "all 0.3s ease",
            }}
            onMouseEnter={e => { e.currentTarget.style.background = "rgba(192,57,43,0.1)"; e.currentTarget.style.borderColor = "#C0392B"; e.currentTarget.style.color = "#C0392B"; }}
            onMouseLeave={e => { e.currentTarget.style.background = "transparent"; e.currentTarget.style.borderColor = "rgba(192,57,43,0.3)"; e.currentTarget.style.color = "rgba(192,57,43,0.7)"; }}
          >Logout</button>
        </div>
      </nav>

      {/* Header */}
      <div style={{
        padding: "60px 40px 40px",
        maxWidth: "1400px",
        margin: "0 auto",
        textAlign: "center",
      }}>
        <div style={{ fontSize: "11px", letterSpacing: "4px", color: "#C9A84C", textTransform: "uppercase", fontFamily: "'Inter', sans-serif", fontWeight: "600", marginBottom: "12px" }}>
          Curated with Passion
        </div>
        <h1 style={{
          fontFamily: "'Cormorant Garamond', serif",
          fontSize: "clamp(36px, 6vw, 72px)",
          fontWeight: "600",
          color: "#FAFAF8",
          lineHeight: "1.1",
          marginBottom: "16px",
        }}>
          Our <em style={{ color: "#C9A84C", fontStyle: "italic" }}>Menu</em>
        </h1>
        <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "16px", color: "rgba(255,255,255,0.4)", maxWidth: "500px", margin: "0 auto 40px", fontWeight: "300" }}>
          {filtered.length} dishes crafted with the world's finest ingredients
        </p>

        {/* Search */}
        <div style={{ position: "relative", maxWidth: "560px", margin: "0 auto" }}>
          <input
            type="text"
            placeholder="Search for a dish..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            style={{
              width: "100%",
              padding: "16px 24px 16px 52px",
              background: "rgba(255,255,255,0.05)",
              border: "1px solid rgba(201,168,76,0.2)",
              borderRadius: "12px",
              color: "#FAFAF8",
              fontFamily: "'Inter', sans-serif",
              fontSize: "15px",
              outline: "none",
              transition: "border-color 0.3s ease",
            }}
            onFocus={e => e.target.style.borderColor = "#C9A84C"}
            onBlur={e => e.target.style.borderColor = "rgba(201,168,76,0.2)"}
          />
          <span style={{ position: "absolute", left: "20px", top: "50%", transform: "translateY(-50%)", fontSize: "18px", opacity: 0.5 }}>🔍</span>
        </div>
      </div>

      {/* Filters */}
      <div style={{ maxWidth: "1400px", margin: "0 auto", padding: "0 40px 32px" }}>
        <div style={{
          display: "flex",
          gap: "12px",
          alignItems: "center",
          flexWrap: "wrap",
          justifyContent: "space-between",
        }}>
          {/* Category Pills */}
          <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
            {categories.slice(0, 10).map(cat => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                style={{
                  padding: "7px 16px",
                  borderRadius: "100px",
                  border: selectedCategory === cat ? "1px solid #C9A84C" : "1px solid rgba(255,255,255,0.1)",
                  background: selectedCategory === cat ? "rgba(201,168,76,0.15)" : "transparent",
                  color: selectedCategory === cat ? "#C9A84C" : "rgba(255,255,255,0.5)",
                  fontSize: "12px",
                  fontWeight: "600",
                  letterSpacing: "0.5px",
                  cursor: "pointer",
                  transition: "all 0.3s ease",
                  fontFamily: "'Inter', sans-serif",
                  whiteSpace: "nowrap",
                }}
              >{cat}</button>
            ))}
          </div>

          {/* Sort & Price */}
          <div style={{ display: "flex", gap: "12px", alignItems: "center", flexWrap: "wrap" }}>
            <select
              value={sortBy}
              onChange={e => setSortBy(e.target.value)}
              style={{
                padding: "9px 16px",
                background: "rgba(255,255,255,0.05)",
                border: "1px solid rgba(255,255,255,0.1)",
                borderRadius: "8px",
                color: "#FAFAF8",
                fontFamily: "'Inter', sans-serif",
                fontSize: "12px",
                outline: "none",
                cursor: "pointer",
              }}
            >
              <option value="default">Sort: Default</option>
              <option value="price-asc">Price: Low → High</option>
              <option value="price-desc">Price: High → Low</option>
              <option value="name">Name: A-Z</option>
            </select>

            <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
              <span style={{ fontFamily: "'Inter', sans-serif", fontSize: "12px", color: "rgba(255,255,255,0.4)", whiteSpace: "nowrap" }}>Max: ₹{priceRange}</span>
              <input
                type="range"
                min="50" max="2000" step="50"
                value={priceRange}
                onChange={e => setPriceRange(Number(e.target.value))}
                style={{
                  width: "120px",
                  accentColor: "#C9A84C",
                  cursor: "pointer",
                }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Grid */}
      <div style={{ maxWidth: "1400px", margin: "0 auto", padding: "0 40px" }}>
        {loading ? (
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: "24px" }}>
            {Array(8).fill(0).map((_, i) => <SkeletonCard key={i} />)}
          </div>
        ) : filtered.length === 0 ? (
          <div style={{ textAlign: "center", padding: "80px 20px" }}>
            <div style={{ fontSize: "64px", marginBottom: "20px" }}>🍽️</div>
            <h3 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "28px", color: "#FAFAF8", marginBottom: "12px" }}>No dishes found</h3>
            <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "14px", color: "rgba(255,255,255,0.4)" }}>Try adjusting your search or filters</p>
          </div>
        ) : (
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: "24px" }}>
            {filtered.map(item => (
              <MenuCard
                key={item._id}
                item={item}
                onAddToCart={addToCart}
                isAdded={addedItems.has(item._id)}
                onQuickView={setQuickViewItem}
              />
            ))}
          </div>
        )}
      </div>

      {/* Floating Cart Button */}
      <button
        onClick={() => navigate("/cart")}
        style={{
          position: "fixed",
          bottom: "32px",
          right: "32px",
          width: "64px",
          height: "64px",
          borderRadius: "50%",
          background: "linear-gradient(135deg, #C9A84C, #9A7A2A)",
          border: "none",
          color: "#080808",
          fontSize: "24px",
          cursor: "pointer",
          boxShadow: "0 8px 30px rgba(201,168,76,0.4)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          zIndex: 100,
          transition: "all 0.3s ease",
          animation: cartCount > 0 ? "pulse-gold 2s ease infinite" : "none",
        }}
        onMouseEnter={e => { e.currentTarget.style.transform = "scale(1.1)"; e.currentTarget.style.boxShadow = "0 16px 50px rgba(201,168,76,0.6)"; }}
        onMouseLeave={e => { e.currentTarget.style.transform = "scale(1)"; e.currentTarget.style.boxShadow = "0 8px 30px rgba(201,168,76,0.4)"; }}
      >
        🛒
        {cartCount > 0 && (
          <span style={{
            position: "absolute",
            top: "-4px", right: "-4px",
            width: "22px", height: "22px",
            borderRadius: "50%",
            background: "#C0392B",
            color: "#FAFAF8",
            fontSize: "11px",
            fontWeight: "700",
            display: "flex", alignItems: "center", justifyContent: "center",
            fontFamily: "'Inter', sans-serif",
          }}>{cartCount}</span>
        )}
      </button>

      <style>{`
        @keyframes fadeIn { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes pulse-gold {
          0%, 100% { box-shadow: 0 8px 30px rgba(201,168,76,0.4); }
          50% { box-shadow: 0 8px 50px rgba(201,168,76,0.7), 0 0 0 8px rgba(201,168,76,0.1); }
        }
        @keyframes pulse {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.15); }
        }
        @media (max-width: 600px) {
          nav { padding: 0 16px !important; }
        }
      `}</style>
    </div>
  );
}

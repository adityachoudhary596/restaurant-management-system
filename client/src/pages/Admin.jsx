import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

/* ─── Stat Card ─── */
function StatCard({ icon, label, value, detail, color }) {
  return (
    <div style={{
      background: "#141414",
      borderRadius: "16px",
      border: "1px solid rgba(255,255,255,0.06)",
      padding: "28px",
      transition: "all 0.3s ease",
    }}
      onMouseEnter={e => { e.currentTarget.style.borderColor = color + "30"; e.currentTarget.style.transform = "translateY(-4px)"; e.currentTarget.style.boxShadow = `0 20px 40px ${color}15`; }}
      onMouseLeave={e => { e.currentTarget.style.borderColor = "rgba(255,255,255,0.06)"; e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "none"; }}
    >
      <div style={{
        width: "48px", height: "48px",
        borderRadius: "12px",
        background: color + "18",
        display: "flex", alignItems: "center", justifyContent: "center",
        fontSize: "22px",
        marginBottom: "16px",
        border: `1px solid ${color}30`,
      }}>{icon}</div>
      <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "36px", fontWeight: "700", color, lineHeight: "1", marginBottom: "6px" }}>{value}</div>
      <div style={{ fontFamily: "'Inter', sans-serif", fontSize: "13px", fontWeight: "600", color: "#FAFAF8", marginBottom: "4px" }}>{label}</div>
      {detail && <div style={{ fontFamily: "'Inter', sans-serif", fontSize: "11px", color: "rgba(255,255,255,0.3)" }}>{detail}</div>}
    </div>
  );
}

/* ─── Item Form Modal ─── */
function ItemModal({ title, formData, setFormData, onSubmit, onClose, categories }) {
  return (
    <div
      onClick={onClose}
      style={{
        position: "fixed", inset: 0,
        background: "rgba(0,0,0,0.8)",
        backdropFilter: "blur(8px)",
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
          width: "100%",
          maxWidth: "500px",
          maxHeight: "90vh",
          overflow: "auto",
          animation: "scaleIn 0.3s ease",
        }}
      >
        <div style={{
          padding: "28px 32px",
          borderBottom: "1px solid rgba(255,255,255,0.06)",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}>
          <h3 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "24px", fontWeight: "700", color: "#FAFAF8" }}>{title}</h3>
          <button
            onClick={onClose}
            style={{
              width: "36px", height: "36px",
              borderRadius: "50%",
              background: "rgba(255,255,255,0.06)",
              border: "none",
              color: "#FAFAF8",
              fontSize: "18px",
              cursor: "pointer",
              display: "flex", alignItems: "center", justifyContent: "center",
            }}
          >×</button>
        </div>

        <form onSubmit={onSubmit} style={{ padding: "28px 32px", display: "flex", flexDirection: "column", gap: "16px" }}>
          {[
            { label: "Dish Name *", key: "name", type: "text", placeholder: "e.g., Butter Chicken Royale" },
            { label: "Price (₹) *", key: "price", type: "number", placeholder: "e.g., 349" },
            { label: "Image URL *", key: "image", type: "url", placeholder: "https://images.unsplash.com/..." },
          ].map(field => (
            <div key={field.key}>
              <label style={{ display: "block", fontFamily: "'Inter', sans-serif", fontSize: "11px", fontWeight: "700", color: "rgba(255,255,255,0.5)", letterSpacing: "1.5px", textTransform: "uppercase", marginBottom: "8px" }}>{field.label}</label>
              <input
                type={field.type}
                placeholder={field.placeholder}
                required={field.label.includes("*")}
                value={formData[field.key]}
                onChange={e => setFormData({ ...formData, [field.key]: e.target.value })}
                style={{
                  width: "100%",
                  padding: "13px 16px",
                  background: "rgba(255,255,255,0.04)",
                  border: "1px solid rgba(255,255,255,0.1)",
                  borderRadius: "10px",
                  color: "#FAFAF8",
                  fontFamily: "'Inter', sans-serif",
                  fontSize: "14px",
                  outline: "none",
                  transition: "border-color 0.3s ease",
                }}
                onFocus={e => e.target.style.borderColor = "#C9A84C"}
                onBlur={e => e.target.style.borderColor = "rgba(255,255,255,0.1)"}
              />
            </div>
          ))}

          <div>
            <label style={{ display: "block", fontFamily: "'Inter', sans-serif", fontSize: "11px", fontWeight: "700", color: "rgba(255,255,255,0.5)", letterSpacing: "1.5px", textTransform: "uppercase", marginBottom: "8px" }}>Category *</label>
            <select
              required
              value={formData.category}
              onChange={e => setFormData({ ...formData, category: e.target.value })}
              style={{
                width: "100%",
                padding: "13px 16px",
                background: "#1A1A1A",
                border: "1px solid rgba(255,255,255,0.1)",
                borderRadius: "10px",
                color: formData.category ? "#FAFAF8" : "rgba(255,255,255,0.3)",
                fontFamily: "'Inter', sans-serif",
                fontSize: "14px",
                outline: "none",
                cursor: "pointer",
              }}
            >
              <option value="">Select Category</option>
              {categories.map(c => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>

          <div>
            <label style={{ display: "block", fontFamily: "'Inter', sans-serif", fontSize: "11px", fontWeight: "700", color: "rgba(255,255,255,0.5)", letterSpacing: "1.5px", textTransform: "uppercase", marginBottom: "8px" }}>Description</label>
            <textarea
              placeholder="Describe the dish in detail..."
              rows={3}
              value={formData.description}
              onChange={e => setFormData({ ...formData, description: e.target.value })}
              style={{
                width: "100%",
                padding: "13px 16px",
                background: "rgba(255,255,255,0.04)",
                border: "1px solid rgba(255,255,255,0.1)",
                borderRadius: "10px",
                color: "#FAFAF8",
                fontFamily: "'Inter', sans-serif",
                fontSize: "14px",
                outline: "none",
                resize: "vertical",
              }}
            />
          </div>

          {/* Image Preview */}
          {formData.image && (
            <div style={{ borderRadius: "10px", overflow: "hidden", aspectRatio: "16/9" }}>
              <img src={formData.image} alt="Preview" style={{ width: "100%", height: "100%", objectFit: "cover" }} onError={e => e.target.style.display = "none"} />
            </div>
          )}

          <div style={{ display: "flex", gap: "12px", marginTop: "8px" }}>
            <button
              type="button"
              onClick={onClose}
              style={{
                flex: 1, padding: "14px",
                background: "transparent",
                border: "1px solid rgba(255,255,255,0.1)",
                borderRadius: "10px",
                color: "rgba(255,255,255,0.5)",
                fontSize: "13px",
                fontWeight: "600",
                cursor: "pointer",
                fontFamily: "'Inter', sans-serif",
              }}
            >Cancel</button>
            <button
              type="submit"
              style={{
                flex: 2, padding: "14px",
                background: "linear-gradient(135deg, #C9A84C, #9A7A2A)",
                border: "none",
                borderRadius: "10px",
                color: "#080808",
                fontSize: "13px",
                fontWeight: "700",
                letterSpacing: "1px",
                textTransform: "uppercase",
                cursor: "pointer",
                fontFamily: "'Inter', sans-serif",
                boxShadow: "0 4px 20px rgba(201,168,76,0.3)",
              }}
            >{title.includes("Add") ? "Add Dish" : "Update Dish"}</button>
          </div>
        </form>
      </div>

      <style>{`
        @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
        @keyframes scaleIn { from { opacity: 0; transform: scale(0.95); } to { opacity: 1; transform: scale(1); } }
      `}</style>
    </div>
  );
}

const CATEGORIES = [
  "Indian Starters", "Indian Breads", "Indian Curries", "Indian Rice", "Indian Desserts", "Indian Beverages",
  "Chinese Noodles", "Chinese Rice", "Chinese Mains", "Chinese Starters",
  "Italian Pizza", "Italian Pasta", "Italian Mains", "Italian Desserts",
  "Korean Mains", "Korean Street Food", "Korean Noodles",
  "Mongolian Mains", "Mongolian Noodles",
  "Burgers", "Sandwiches", "Desserts", "Beverages",
];

const emptyForm = { name: "", price: "", category: "", description: "", image: "" };

export default function Admin() {
  const [activeTab, setActiveTab] = useState("dashboard");
  const [menuItems, setMenuItems] = useState([]);
  const [carts, setCarts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [showAddModal, setShowAddModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const [formData, setFormData] = useState(emptyForm);
  const [searchMenu, setSearchMenu] = useState("");
  const [toast, setToast] = useState(null);
  const navigate = useNavigate();

  const showToast = (msg, type = "success") => {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 2800);
  };

  useEffect(() => {
    fetchMenuItems();
    fetchCarts();
  }, []);

  useEffect(() => {
    if (activeTab === "menu") fetchMenuItems();
    if (activeTab === "orders") fetchCarts();
  }, [activeTab]);

  const fetchMenuItems = async () => {
    setLoading(true);
    try {
      const res = await fetch("http://localhost:5000/api/menu");
      const data = await res.json();
      setMenuItems(Array.isArray(data) ? data : []);
    } catch {}
    setLoading(false);
  };

  const fetchCarts = async () => {
    setLoading(true);
    try {
      const res = await fetch("http://localhost:5000/api/cart");
      const data = await res.json();
      setCarts(data.items || []);
    } catch {}
    setLoading(false);
  };

  const handleAddItem = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch("http://localhost:5000/api/menu", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...formData, price: parseFloat(formData.price) }),
      });
      if (res.ok) {
        showToast("Dish added successfully!");
        setShowAddModal(false);
        setFormData(emptyForm);
        fetchMenuItems();
      } else showToast("Failed to add dish", "error");
    } catch { showToast("Server error", "error"); }
  };

  const handleEditItem = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch(`http://localhost:5000/api/menu/${editingItem._id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...formData, price: parseFloat(formData.price) }),
      });
      if (res.ok) {
        showToast("Dish updated successfully!");
        setShowEditModal(false);
        setEditingItem(null);
        setFormData(emptyForm);
        fetchMenuItems();
      } else showToast("Failed to update", "error");
    } catch { showToast("Server error", "error"); }
  };

  const handleDeleteItem = async (id, name) => {
    if (!window.confirm(`Delete "${name}"?`)) return;
    try {
      const res = await fetch(`http://localhost:5000/api/menu/${id}`, { method: "DELETE" });
      if (res.ok) { showToast("Dish deleted"); fetchMenuItems(); }
      else showToast("Failed to delete", "error");
    } catch { showToast("Server error", "error"); }
  };

  const openEditModal = (item) => {
    setEditingItem(item);
    setFormData({ name: item.name, price: item.price.toString(), category: item.category, description: item.description || "", image: item.image });
    setShowEditModal(true);
  };

  const handleLogout = () => {
    localStorage.removeItem("user");
    localStorage.removeItem("token");
    navigate("/login");
  };

  const filteredItems = menuItems.filter(i =>
    i.name.toLowerCase().includes(searchMenu.toLowerCase()) ||
    i.category.toLowerCase().includes(searchMenu.toLowerCase())
  );

  const cartTotal = carts.reduce((s, i) => s + (i.menuItem?.price || 0) * i.quantity, 0);
  const categories = new Set(menuItems.map(i => i.category));

  const tabs = [
    { id: "dashboard", label: "Dashboard", icon: "📊" },
    { id: "menu", label: "Menu Items", icon: "🍽️" },
    { id: "orders", label: "Orders", icon: "🛒" },
  ];

  return (
    <div style={{ minHeight: "100vh", background: "#080808", display: "flex", flexDirection: "column" }}>
      {/* Toast */}
      {toast && (
        <div style={{
          position: "fixed",
          top: "24px",
          right: "24px",
          background: toast.type === "error" ? "#1A0808" : "#0A1A0A",
          border: `1px solid ${toast.type === "error" ? "rgba(192,57,43,0.4)" : "rgba(76,175,80,0.4)"}`,
          borderRadius: "12px",
          padding: "14px 24px",
          color: toast.type === "error" ? "#C0392B" : "#4CAF50",
          fontFamily: "'Inter', sans-serif",
          fontSize: "13px",
          fontWeight: "600",
          zIndex: 9999,
          backdropFilter: "blur(10px)",
          animation: "slideDown 0.3s ease",
          letterSpacing: "0.5px",
        }}>
          {toast.type === "error" ? "✗" : "✓"} {toast.msg}
        </div>
      )}

      {/* Modals */}
      {showAddModal && (
        <ItemModal title="Add New Dish" formData={formData} setFormData={setFormData} onSubmit={handleAddItem} onClose={() => { setShowAddModal(false); setFormData(emptyForm); }} categories={CATEGORIES} />
      )}
      {showEditModal && (
        <ItemModal title="Edit Dish" formData={formData} setFormData={setFormData} onSubmit={handleEditItem} onClose={() => { setShowEditModal(false); setEditingItem(null); setFormData(emptyForm); }} categories={CATEGORIES} />
      )}

      {/* Top Navbar */}
      <nav style={{
        height: "70px",
        background: "rgba(8,8,8,0.98)",
        backdropFilter: "blur(20px)",
        borderBottom: "1px solid rgba(201,168,76,0.12)",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "0 32px",
        flexShrink: 0,
        position: "sticky",
        top: 0,
        zIndex: 200,
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
          <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "22px", fontWeight: "700", color: "#FAFAF8" }}>
            Flavour<span style={{ color: "#C9A84C" }}>Hub</span>
          </div>
          <span style={{
            background: "rgba(201,168,76,0.12)",
            border: "1px solid rgba(201,168,76,0.2)",
            color: "#C9A84C",
            fontSize: "9px",
            fontWeight: "800",
            letterSpacing: "2px",
            textTransform: "uppercase",
            padding: "4px 10px",
            borderRadius: "4px",
            fontFamily: "'Inter', sans-serif",
          }}>ADMIN</span>
        </div>

        <div style={{ display: "flex", gap: "8px" }}>
          {tabs.map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              style={{
                padding: "8px 16px",
                background: activeTab === tab.id ? "rgba(201,168,76,0.12)" : "transparent",
                border: activeTab === tab.id ? "1px solid rgba(201,168,76,0.2)" : "1px solid transparent",
                borderRadius: "8px",
                color: activeTab === tab.id ? "#C9A84C" : "rgba(255,255,255,0.5)",
                fontSize: "13px",
                fontWeight: "600",
                cursor: "pointer",
                fontFamily: "'Inter', sans-serif",
                display: "flex",
                alignItems: "center",
                gap: "6px",
                transition: "all 0.3s ease",
              }}
            >
              {tab.icon} {tab.label}
            </button>
          ))}
        </div>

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
      </nav>

      {/* Content */}
      <div style={{ maxWidth: "1400px", margin: "0 auto", padding: "40px 32px", width: "100%" }}>

        {/* ── Dashboard Tab ── */}
        {activeTab === "dashboard" && (
          <div>
            <div style={{ marginBottom: "40px" }}>
              <div style={{ fontSize: "11px", letterSpacing: "4px", color: "#C9A84C", textTransform: "uppercase", fontFamily: "'Inter', sans-serif", fontWeight: "600", marginBottom: "10px" }}>Overview</div>
              <h1 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "48px", fontWeight: "700", color: "#FAFAF8" }}>
                Dashboard
              </h1>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "20px", marginBottom: "40px" }}>
              <StatCard icon="🍽️" label="Menu Items" value={menuItems.length} detail="Across all categories" color="#C9A84C" />
              <StatCard icon="🛒" label="Cart Items" value={carts.length} detail="Currently in carts" color="#4CAF50" />
              <StatCard icon="📂" label="Categories" value={categories.size} detail="Active cuisine types" color="#2196F3" />
              <StatCard icon="💰" label="Cart Value" value={`₹${cartTotal}`} detail="Total cart value" color="#FF9800" />
            </div>

            {/* Category breakdown */}
            <div style={{
              background: "#141414",
              borderRadius: "16px",
              border: "1px solid rgba(255,255,255,0.06)",
              padding: "28px",
            }}>
              <h3 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "22px", fontWeight: "700", color: "#FAFAF8", marginBottom: "24px" }}>Items by Category</h3>
              <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                {[...categories].slice(0, 8).map(cat => {
                  const count = menuItems.filter(i => i.category === cat).length;
                  const percent = Math.round((count / menuItems.length) * 100);
                  return (
                    <div key={cat}>
                      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "6px" }}>
                        <span style={{ fontFamily: "'Inter', sans-serif", fontSize: "13px", color: "rgba(255,255,255,0.7)", fontWeight: "500" }}>{cat}</span>
                        <span style={{ fontFamily: "'Inter', sans-serif", fontSize: "12px", color: "#C9A84C", fontWeight: "600" }}>{count} items</span>
                      </div>
                      <div style={{ height: "4px", background: "rgba(255,255,255,0.05)", borderRadius: "2px" }}>
                        <div style={{ height: "100%", width: `${percent}%`, background: "linear-gradient(90deg, #C9A84C, #E8C97A)", borderRadius: "2px", transition: "width 0.8s ease" }} />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* ── Menu Tab ── */}
        {activeTab === "menu" && (
          <div>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: "32px", flexWrap: "wrap", gap: "16px" }}>
              <div>
                <div style={{ fontSize: "11px", letterSpacing: "4px", color: "#C9A84C", textTransform: "uppercase", fontFamily: "'Inter', sans-serif", fontWeight: "600", marginBottom: "8px" }}>Manage</div>
                <h1 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "40px", fontWeight: "700", color: "#FAFAF8" }}>Menu Items</h1>
              </div>
              <div style={{ display: "flex", gap: "12px", alignItems: "center" }}>
                <input
                  type="text"
                  placeholder="Search menu..."
                  value={searchMenu}
                  onChange={e => setSearchMenu(e.target.value)}
                  style={{
                    padding: "11px 16px",
                    background: "rgba(255,255,255,0.05)",
                    border: "1px solid rgba(255,255,255,0.1)",
                    borderRadius: "8px",
                    color: "#FAFAF8",
                    fontFamily: "'Inter', sans-serif",
                    fontSize: "13px",
                    outline: "none",
                    width: "200px",
                  }}
                />
                <button
                  onClick={() => setShowAddModal(true)}
                  style={{
                    padding: "12px 24px",
                    background: "linear-gradient(135deg, #C9A84C, #9A7A2A)",
                    color: "#080808",
                    border: "none",
                    borderRadius: "10px",
                    fontSize: "13px",
                    fontWeight: "700",
                    letterSpacing: "1px",
                    textTransform: "uppercase",
                    cursor: "pointer",
                    fontFamily: "'Inter', sans-serif",
                    boxShadow: "0 4px 20px rgba(201,168,76,0.3)",
                    whiteSpace: "nowrap",
                  }}
                >+ Add Dish</button>
              </div>
            </div>

            {loading ? (
              <div style={{ display: "flex", justifyContent: "center", padding: "60px" }}>
                <div style={{ width: "40px", height: "40px", border: "3px solid rgba(201,168,76,0.2)", borderTopColor: "#C9A84C", borderRadius: "50%", animation: "spin 1s linear infinite" }} />
              </div>
            ) : (
              <div style={{
                background: "#141414",
                borderRadius: "16px",
                border: "1px solid rgba(255,255,255,0.06)",
                overflow: "hidden",
              }}>
                <div style={{ overflowX: "auto" }}>
                  <table style={{ width: "100%", borderCollapse: "collapse" }}>
                    <thead>
                      <tr style={{ borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
                        {["Image", "Dish", "Category", "Price", "Description", "Actions"].map(h => (
                          <th key={h} style={{
                            padding: "16px 20px",
                            textAlign: "left",
                            fontFamily: "'Inter', sans-serif",
                            fontSize: "10px",
                            fontWeight: "700",
                            color: "rgba(255,255,255,0.3)",
                            letterSpacing: "1.5px",
                            textTransform: "uppercase",
                            whiteSpace: "nowrap",
                          }}>{h}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {filteredItems.map((item, idx) => (
                        <tr
                          key={item._id}
                          style={{
                            borderBottom: "1px solid rgba(255,255,255,0.04)",
                            transition: "background 0.2s ease",
                          }}
                          onMouseEnter={e => e.currentTarget.style.background = "rgba(255,255,255,0.02)"}
                          onMouseLeave={e => e.currentTarget.style.background = "transparent"}
                        >
                          <td style={{ padding: "14px 20px" }}>
                            <img
                              src={item.image}
                              alt={item.name}
                              style={{ width: "48px", height: "48px", borderRadius: "10px", objectFit: "cover" }}
                              onError={e => e.target.src = "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=100"}
                            />
                          </td>
                          <td style={{ padding: "14px 20px" }}>
                            <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "16px", fontWeight: "700", color: "#FAFAF8" }}>{item.name}</div>
                          </td>
                          <td style={{ padding: "14px 20px" }}>
                            <span style={{
                              background: "rgba(201,168,76,0.1)",
                              color: "#C9A84C",
                              fontSize: "10px",
                              fontWeight: "700",
                              padding: "4px 12px",
                              borderRadius: "100px",
                              letterSpacing: "0.5px",
                              fontFamily: "'Inter', sans-serif",
                              whiteSpace: "nowrap",
                            }}>{item.category}</span>
                          </td>
                          <td style={{ padding: "14px 20px" }}>
                            <span style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "20px", fontWeight: "700", color: "#C9A84C" }}>₹{item.price}</span>
                          </td>
                          <td style={{ padding: "14px 20px", maxWidth: "200px" }}>
                            <span style={{
                              fontFamily: "'Inter', sans-serif",
                              fontSize: "12px",
                              color: "rgba(255,255,255,0.35)",
                              overflow: "hidden",
                              display: "-webkit-box",
                              WebkitLineClamp: 2,
                              WebkitBoxOrient: "vertical",
                            }}>{item.description}</span>
                          </td>
                          <td style={{ padding: "14px 20px" }}>
                            <div style={{ display: "flex", gap: "8px" }}>
                              <button
                                onClick={() => openEditModal(item)}
                                style={{
                                  padding: "7px 14px",
                                  background: "rgba(33,150,243,0.1)",
                                  border: "1px solid rgba(33,150,243,0.2)",
                                  borderRadius: "6px",
                                  color: "#2196F3",
                                  fontSize: "11px",
                                  fontWeight: "700",
                                  letterSpacing: "0.5px",
                                  cursor: "pointer",
                                  fontFamily: "'Inter', sans-serif",
                                  transition: "all 0.2s ease",
                                  whiteSpace: "nowrap",
                                }}
                                onMouseEnter={e => e.currentTarget.style.background = "rgba(33,150,243,0.18)"}
                                onMouseLeave={e => e.currentTarget.style.background = "rgba(33,150,243,0.1)"}
                              >✏ Edit</button>
                              <button
                                onClick={() => handleDeleteItem(item._id, item.name)}
                                style={{
                                  padding: "7px 14px",
                                  background: "rgba(192,57,43,0.1)",
                                  border: "1px solid rgba(192,57,43,0.2)",
                                  borderRadius: "6px",
                                  color: "#C0392B",
                                  fontSize: "11px",
                                  fontWeight: "700",
                                  letterSpacing: "0.5px",
                                  cursor: "pointer",
                                  fontFamily: "'Inter', sans-serif",
                                  transition: "all 0.2s ease",
                                  whiteSpace: "nowrap",
                                }}
                                onMouseEnter={e => e.currentTarget.style.background = "rgba(192,57,43,0.18)"}
                                onMouseLeave={e => e.currentTarget.style.background = "rgba(192,57,43,0.1)"}
                              >🗑 Delete</button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                  {filteredItems.length === 0 && (
                    <div style={{ textAlign: "center", padding: "60px", color: "rgba(255,255,255,0.3)", fontFamily: "'Inter', sans-serif" }}>
                      No items found
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        )}

        {/* ── Orders Tab ── */}
        {activeTab === "orders" && (
          <div>
            <div style={{ marginBottom: "32px" }}>
              <div style={{ fontSize: "11px", letterSpacing: "4px", color: "#C9A84C", textTransform: "uppercase", fontFamily: "'Inter', sans-serif", fontWeight: "600", marginBottom: "8px" }}>Live</div>
              <h1 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "40px", fontWeight: "700", color: "#FAFAF8" }}>Current Orders</h1>
            </div>

            {loading ? (
              <div style={{ display: "flex", justifyContent: "center", padding: "60px" }}>
                <div style={{ width: "40px", height: "40px", border: "3px solid rgba(201,168,76,0.2)", borderTopColor: "#C9A84C", borderRadius: "50%", animation: "spin 1s linear infinite" }} />
              </div>
            ) : carts.length === 0 ? (
              <div style={{
                textAlign: "center", padding: "80px",
                background: "#141414",
                borderRadius: "16px",
                border: "1px solid rgba(255,255,255,0.06)",
              }}>
                <div style={{ fontSize: "60px", marginBottom: "20px" }}>🛒</div>
                <h3 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "28px", color: "#FAFAF8", marginBottom: "8px" }}>No active orders</h3>
                <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "14px", color: "rgba(255,255,255,0.35)" }}>Orders will appear here when customers add items to their cart</p>
              </div>
            ) : (
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: "20px" }}>
                {carts.map((item, idx) => item.menuItem && (
                  <div key={idx} style={{
                    background: "#141414",
                    borderRadius: "14px",
                    border: "1px solid rgba(255,255,255,0.06)",
                    padding: "20px",
                    display: "flex",
                    gap: "16px",
                    alignItems: "center",
                    transition: "all 0.3s ease",
                  }}
                    onMouseEnter={e => { e.currentTarget.style.borderColor = "rgba(201,168,76,0.2)"; e.currentTarget.style.transform = "translateY(-2px)"; }}
                    onMouseLeave={e => { e.currentTarget.style.borderColor = "rgba(255,255,255,0.06)"; e.currentTarget.style.transform = "translateY(0)"; }}
                  >
                    <img
                      src={item.menuItem.image}
                      alt={item.menuItem.name}
                      style={{ width: "64px", height: "64px", borderRadius: "10px", objectFit: "cover", flexShrink: 0 }}
                      onError={e => e.target.src = "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=100"}
                    />
                    <div style={{ flexGrow: 1 }}>
                      <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "16px", fontWeight: "700", color: "#FAFAF8", marginBottom: "4px" }}>{item.menuItem.name}</div>
                      <div style={{ fontFamily: "'Inter', sans-serif", fontSize: "12px", color: "rgba(255,255,255,0.4)", marginBottom: "8px" }}>Qty: {item.quantity}</div>
                      <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "20px", fontWeight: "700", color: "#C9A84C" }}>₹{item.menuItem.price * item.quantity}</div>
                    </div>
                    <div style={{
                      padding: "4px 10px",
                      background: "rgba(76,175,80,0.12)",
                      border: "1px solid rgba(76,175,80,0.2)",
                      borderRadius: "6px",
                      color: "#4CAF50",
                      fontSize: "9px",
                      fontWeight: "700",
                      letterSpacing: "1px",
                      textTransform: "uppercase",
                      fontFamily: "'Inter', sans-serif",
                      flexShrink: 0,
                    }}>Active</div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>

      <style>{`
        @keyframes spin { to { transform: rotate(360deg); } }
        @keyframes slideDown { from { opacity: 0; transform: translateY(-10px); } to { opacity: 1; transform: translateY(0); } }
        @media (max-width: 768px) {
          nav > div:nth-child(2) { display: none !important; }
          nav { padding: 0 16px !important; }
        }
      `}</style>
    </div>
  );
}

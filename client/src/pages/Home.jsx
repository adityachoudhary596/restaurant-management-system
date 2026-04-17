import React, { useState, useEffect, useRef } from "react";
import { Link, useNavigate } from "react-router-dom";
import Loader from "../components/Loader";

/* ─── Navbar ─── */
function Navbar({ scrolled }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <nav style={{
      position: "fixed",
      top: 0, left: 0, right: 0,
      zIndex: 100,
      padding: scrolled ? "16px 40px" : "24px 40px",
      background: scrolled ? "rgba(8,8,8,0.95)" : "transparent",
      backdropFilter: scrolled ? "blur(20px)" : "none",
      borderBottom: scrolled ? "1px solid rgba(201,168,76,0.15)" : "none",
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      transition: "all 0.4s ease",
    }}>
      {/* Logo */}
      <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
        <div style={{
          width: "38px", height: "38px",
          borderRadius: "50%",
          background: "linear-gradient(135deg, #C9A84C, #9A7A2A)",
          display: "flex", alignItems: "center", justifyContent: "center",
          fontSize: "18px",
          boxShadow: "0 0 20px rgba(201,168,76,0.3)",
        }}>🍽️</div>
        <div style={{
          fontFamily: "'Cormorant Garamond', Georgia, serif",
          fontSize: "22px", fontWeight: "700",
          color: "#FAFAF8", letterSpacing: "2px",
        }}>
          Flavour<span style={{ color: "#C9A84C" }}>Hub</span>
        </div>
      </div>

      {/* Desktop Nav */}
      <div style={{
        display: "flex", gap: "36px",
        alignItems: "center",
      }} className="desktop-nav">
        {["Menu", "About", "Reservations", "Contact"].map(item => (
          <a key={item} href={`#${item.toLowerCase()}`} style={{
            color: "rgba(255,255,255,0.75)",
            textDecoration: "none",
            fontSize: "13px",
            letterSpacing: "1.5px",
            textTransform: "uppercase",
            fontWeight: "500",
            transition: "color 0.3s ease",
            fontFamily: "'Inter', sans-serif",
          }}
            onMouseEnter={e => e.target.style.color = "#C9A84C"}
            onMouseLeave={e => e.target.style.color = "rgba(255,255,255,0.75)"}
          >{item}</a>
        ))}
      </div>

      {/* CTA */}
      <div style={{ display: "flex", gap: "12px", alignItems: "center" }}>
        <Link to="/login" style={{
          padding: "11px 28px",
          background: "linear-gradient(135deg, #C9A84C, #9A7A2A)",
          color: "#080808",
          textDecoration: "none",
          borderRadius: "6px",
          fontSize: "13px",
          fontWeight: "700",
          letterSpacing: "1px",
          textTransform: "uppercase",
          transition: "all 0.3s ease",
          boxShadow: "0 4px 20px rgba(201,168,76,0.3)",
          fontFamily: "'Inter', sans-serif",
        }}
          onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-2px)"; e.currentTarget.style.boxShadow = "0 8px 30px rgba(201,168,76,0.5)"; }}
          onMouseLeave={e => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "0 4px 20px rgba(201,168,76,0.3)"; }}
        >
          Order Now
        </Link>

        {/* Mobile burger */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          style={{
            display: "none",
            background: "none", border: "none",
            color: "#FAFAF8", fontSize: "22px",
            cursor: "pointer",
          }}
          className="burger-btn"
        >☰</button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div style={{
          position: "fixed",
          inset: 0, top: "70px",
          background: "rgba(8,8,8,0.98)",
          backdropFilter: "blur(20px)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: "32px",
          animation: "slideDown 0.3s ease",
          zIndex: 99,
        }}>
          {["Menu", "About", "Reservations", "Contact"].map(item => (
            <a key={item} href={`#${item.toLowerCase()}`}
              onClick={() => setMobileOpen(false)}
              style={{
                color: "#FAFAF8",
                textDecoration: "none",
                fontSize: "28px",
                fontFamily: "'Cormorant Garamond', serif",
                fontWeight: "600",
                letterSpacing: "2px",
              }}>
              {item}
            </a>
          ))}
          <Link to="/login" onClick={() => setMobileOpen(false)} style={{
            padding: "14px 40px",
            background: "linear-gradient(135deg, #C9A84C, #9A7A2A)",
            color: "#080808",
            textDecoration: "none",
            borderRadius: "6px",
            fontSize: "14px",
            fontWeight: "700",
            letterSpacing: "2px",
            textTransform: "uppercase",
          }}>
            Order Now
          </Link>
        </div>
      )}

      <style>{`
        @media (max-width: 768px) {
          .desktop-nav { display: none !important; }
          .burger-btn { display: flex !important; }
        }
        @keyframes slideDown {
          from { opacity: 0; transform: translateY(-10px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </nav>
  );
}

/* ─── Hero Section ─── */
function Hero() {
  return (
    <section id="hero" style={{ position: "relative", minHeight: "100vh", overflow: "hidden", display: "flex", alignItems: "center" }}>
      {/* Background Video */}
      <video
        autoPlay muted loop playsInline
        style={{
          position: "absolute",
          top: 0, left: 0,
          width: "100%", height: "100%",
          objectFit: "cover",
          zIndex: -2,
          filter: "brightness(0.4)",
        }}
        poster="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1920&q=80"
      >
        <source src="https://player.vimeo.com/external/434045526.hd.mp4?s=c27eecc69a27dbc4ff2b87d38aefdfbe4ed654cc&profile_id=175" type="video/mp4" />
      </video>

      {/* Gradient overlay */}
      <div style={{
        position: "absolute",
        inset: 0,
        background: "linear-gradient(to right, rgba(8,8,8,0.9) 0%, rgba(8,8,8,0.5) 50%, rgba(8,8,8,0.2) 100%)",
        zIndex: -1,
      }} />

      {/* Gold accent line */}
      <div style={{
        position: "absolute",
        left: "80px",
        top: "50%",
        transform: "translateY(-50%)",
        width: "2px",
        height: "180px",
        background: "linear-gradient(to bottom, transparent, #C9A84C, transparent)",
        animation: "fadeIn 1.5s ease forwards",
      }} />

      {/* Content */}
      <div style={{
        maxWidth: "1200px",
        margin: "0 auto",
        padding: "0 clamp(20px, 5vw, 120px)",
        paddingTop: "100px",
        animation: "fadeIn 1s ease 0.3s forwards",
        opacity: 0,
      }}>
        {/* Badge */}
        <div style={{
          display: "inline-flex",
          alignItems: "center",
          gap: "10px",
          background: "rgba(201,168,76,0.1)",
          border: "1px solid rgba(201,168,76,0.3)",
          borderRadius: "100px",
          padding: "8px 20px",
          marginBottom: "32px",
        }}>
          <span style={{ color: "#C9A84C", fontSize: "11px", letterSpacing: "3px", textTransform: "uppercase", fontFamily: "'Inter', sans-serif", fontWeight: "600" }}>
            ★ Michelin Inspired Experience
          </span>
        </div>

        <h1 style={{
          fontFamily: "'Cormorant Garamond', Georgia, serif",
          fontSize: "clamp(52px, 8vw, 110px)",
          fontWeight: "300",
          color: "#FAFAF8",
          lineHeight: "1.0",
          letterSpacing: "-1px",
          marginBottom: "8px",
        }}>
          Taste
        </h1>
        <h1 style={{
          fontFamily: "'Cormorant Garamond', Georgia, serif",
          fontSize: "clamp(52px, 8vw, 110px)",
          fontWeight: "700",
          color: "#C9A84C",
          lineHeight: "1.0",
          letterSpacing: "-1px",
          marginBottom: "32px",
        }}>
          Excellence.
        </h1>

        <p style={{
          fontFamily: "'Inter', sans-serif",
          fontSize: "clamp(15px, 2vw, 18px)",
          color: "rgba(255,255,255,0.65)",
          maxWidth: "480px",
          lineHeight: "1.8",
          marginBottom: "48px",
          fontWeight: "300",
          letterSpacing: "0.5px",
        }}>
          Luxury dining delivered to your doorstep. Curated by world-class chefs, crafted with the finest ingredients.
        </p>

        {/* CTAs */}
        <div style={{ display: "flex", gap: "16px", flexWrap: "wrap" }}>
          <Link to="/login" style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "10px",
            padding: "16px 40px",
            background: "linear-gradient(135deg, #C9A84C, #9A7A2A)",
            color: "#080808",
            textDecoration: "none",
            borderRadius: "6px",
            fontSize: "13px",
            fontWeight: "700",
            letterSpacing: "2px",
            textTransform: "uppercase",
            fontFamily: "'Inter', sans-serif",
            boxShadow: "0 8px 40px rgba(201,168,76,0.4)",
            transition: "all 0.3s ease",
          }}
            onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-3px)"; e.currentTarget.style.boxShadow = "0 16px 50px rgba(201,168,76,0.5)"; }}
            onMouseLeave={e => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "0 8px 40px rgba(201,168,76,0.4)"; }}
          >
            Order Now →
          </Link>
          <a href="#menu" style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "10px",
            padding: "16px 40px",
            background: "transparent",
            color: "#FAFAF8",
            textDecoration: "none",
            borderRadius: "6px",
            fontSize: "13px",
            fontWeight: "600",
            letterSpacing: "2px",
            textTransform: "uppercase",
            fontFamily: "'Inter', sans-serif",
            border: "1px solid rgba(255,255,255,0.25)",
            transition: "all 0.3s ease",
          }}
            onMouseEnter={e => { e.currentTarget.style.borderColor = "#C9A84C"; e.currentTarget.style.color = "#C9A84C"; }}
            onMouseLeave={e => { e.currentTarget.style.borderColor = "rgba(255,255,255,0.25)"; e.currentTarget.style.color = "#FAFAF8"; }}
          >
            Explore Menu
          </a>
        </div>

        {/* Stats */}
        <div style={{
          display: "flex",
          gap: "clamp(24px, 4vw, 60px)",
          marginTop: "72px",
          flexWrap: "wrap",
        }}>
          {[
            { num: "60+", label: "Signature Dishes" },
            { num: "12", label: "Expert Chefs" },
            { num: "4.9★", label: "Average Rating" },
          ].map(stat => (
            <div key={stat.label}>
              <div style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontSize: "clamp(28px, 4vw, 42px)",
                fontWeight: "700",
                color: "#C9A84C",
              }}>{stat.num}</div>
              <div style={{
                fontSize: "11px",
                color: "rgba(255,255,255,0.45)",
                letterSpacing: "2px",
                textTransform: "uppercase",
                fontFamily: "'Inter', sans-serif",
              }}>{stat.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <div style={{
        position: "absolute",
        bottom: "40px",
        left: "50%",
        transform: "translateX(-50%)",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: "8px",
        animation: "float-up 2s ease-in-out infinite",
      }}>
        <div style={{ fontSize: "10px", letterSpacing: "3px", color: "rgba(255,255,255,0.3)", textTransform: "uppercase", fontFamily: "'Inter', sans-serif" }}>Scroll</div>
        <div style={{ width: "1px", height: "40px", background: "linear-gradient(to bottom, #C9A84C, transparent)" }} />
      </div>

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes float-up {
          0% { transform: translateX(-50%) translateY(0); }
          50% { transform: translateX(-50%) translateY(-8px); }
          100% { transform: translateX(-50%) translateY(0); }
        }
      `}</style>
    </section>
  );
}

/* ─── Categories Section ─── */
function Categories() {
  const cats = [
    { icon: "🍕", name: "Pizza", color: "#D4602A" },
    { icon: "🍛", name: "Indian", color: "#C9A84C" },
    { icon: "🥢", name: "Chinese", color: "#8B1A1A" },
    { icon: "🍝", name: "Italian", color: "#2D6A4F" },
    { icon: "🍰", name: "Desserts", color: "#6B3FA0" },
    { icon: "🥤", name: "Drinks", color: "#1A5276" },
  ];

  return (
    <section id="menu" style={{ padding: "100px 40px", background: "#0D0D0D" }}>
      <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
        {/* Section header */}
        <div style={{ textAlign: "center", marginBottom: "64px" }}>
          <div style={{
            fontSize: "11px",
            letterSpacing: "4px",
            color: "#C9A84C",
            textTransform: "uppercase",
            fontFamily: "'Inter', sans-serif",
            fontWeight: "600",
            marginBottom: "16px",
          }}>What We Serve</div>
          <h2 style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: "clamp(36px, 5vw, 60px)",
            fontWeight: "600",
            color: "#FAFAF8",
            lineHeight: "1.1",
          }}>
            Popular <em style={{ fontStyle: "italic", color: "#C9A84C" }}>Categories</em>
          </h2>
        </div>

        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))",
          gap: "20px",
        }}>
          {cats.map(cat => (
            <Link
              key={cat.name}
              to="/login"
              style={{
                textDecoration: "none",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                gap: "14px",
                padding: "36px 20px",
                background: "rgba(255,255,255,0.03)",
                border: "1px solid rgba(255,255,255,0.07)",
                borderRadius: "16px",
                transition: "all 0.4s ease",
                cursor: "pointer",
              }}
              onMouseEnter={e => {
                e.currentTarget.style.background = `rgba(${hexToRgb(cat.color)},0.12)`;
                e.currentTarget.style.borderColor = cat.color + "40";
                e.currentTarget.style.transform = "translateY(-8px)";
                e.currentTarget.style.boxShadow = `0 20px 40px rgba(${hexToRgb(cat.color)},0.15)`;
              }}
              onMouseLeave={e => {
                e.currentTarget.style.background = "rgba(255,255,255,0.03)";
                e.currentTarget.style.borderColor = "rgba(255,255,255,0.07)";
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.boxShadow = "none";
              }}
            >
              <div style={{ fontSize: "40px", filter: "drop-shadow(0 4px 8px rgba(0,0,0,0.3))" }}>{cat.icon}</div>
              <div style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: "13px",
                fontWeight: "600",
                color: "#FAFAF8",
                letterSpacing: "1px",
                textTransform: "uppercase",
              }}>{cat.name}</div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

function hexToRgb(hex) {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  return result ? `${parseInt(result[1], 16)},${parseInt(result[2], 16)},${parseInt(result[3], 16)}` : "255,255,255";
}

/* ─── Signature Dishes Carousel ─── */
function SignatureDishes() {
  const [active, setActive] = useState(0);
  const dishes = [
    {
      name: "Butter Chicken Royale",
      desc: "Slow-cooked tender chicken in a velvety saffron-tomato cream sauce, served with artisan naan",
      price: "₹349",
      tag: "Chef's Special",
      img: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=600&q=80",
    },
    {
      name: "Truffle Margherita",
      desc: "San Marzano tomatoes, fresh buffalo mozzarella, basil, drizzled with black truffle oil",
      price: "₹399",
      tag: "Most Loved",
      img: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=600&q=80",
    },
    {
      name: "Saffron Biryani",
      desc: "Aged basmati rice slow-cooked with aromatic whole spices and premium saffron",
      price: "₹329",
      tag: "Signature",
      img: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=600&q=80",
    },
    {
      name: "Molten Brownie",
      desc: "Dark Valrhona chocolate lava cake with Madagascar vanilla bean ice cream",
      price: "₹189",
      tag: "Bestseller",
      img: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=600&q=80",
    },
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setActive(prev => (prev + 1) % dishes.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  const dish = dishes[active];

  return (
    <section style={{ padding: "100px 40px", background: "#080808" }}>
      <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: "64px" }}>
          <div style={{ fontSize: "11px", letterSpacing: "4px", color: "#C9A84C", textTransform: "uppercase", fontFamily: "'Inter', sans-serif", fontWeight: "600", marginBottom: "16px" }}>Curated For You</div>
          <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "clamp(36px, 5vw, 60px)", fontWeight: "600", color: "#FAFAF8" }}>
            Signature <em style={{ fontStyle: "italic", color: "#C9A84C" }}>Dishes</em>
          </h2>
        </div>

        <div style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "60px",
          alignItems: "center",
        }} className="dishes-grid">
          {/* Image */}
          <div style={{ position: "relative" }}>
            <div style={{
              position: "absolute",
              inset: "-20px",
              background: "radial-gradient(circle, rgba(201,168,76,0.1), transparent 70%)",
              borderRadius: "50%",
            }} />
            <img
              key={active}
              src={dish.img}
              alt={dish.name}
              style={{
                width: "100%",
                aspectRatio: "1",
                objectFit: "cover",
                borderRadius: "20px",
                boxShadow: "0 30px 80px rgba(0,0,0,0.7)",
                animation: "scaleIn 0.5s ease",
              }}
            />
            {/* Tag */}
            <div style={{
              position: "absolute",
              top: "24px", left: "24px",
              background: "rgba(201,168,76,0.9)",
              color: "#080808",
              padding: "6px 16px",
              borderRadius: "100px",
              fontSize: "11px",
              fontWeight: "700",
              letterSpacing: "2px",
              textTransform: "uppercase",
              fontFamily: "'Inter', sans-serif",
            }}>{dish.tag}</div>
          </div>

          {/* Content */}
          <div key={`content-${active}`} style={{ animation: "fadeInRight 0.5s ease" }}>
            <div style={{ width: "40px", height: "2px", background: "#C9A84C", marginBottom: "28px" }} />
            <h3 style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: "clamp(28px, 4vw, 48px)",
              fontWeight: "600",
              color: "#FAFAF8",
              lineHeight: "1.2",
              marginBottom: "20px",
            }}>{dish.name}</h3>
            <p style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: "16px",
              color: "rgba(255,255,255,0.55)",
              lineHeight: "1.8",
              marginBottom: "32px",
              fontWeight: "300",
            }}>{dish.desc}</p>
            <div style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: "42px",
              fontWeight: "700",
              color: "#C9A84C",
              marginBottom: "36px",
            }}>{dish.price}</div>

            <Link to="/login" style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "10px",
              padding: "14px 36px",
              background: "linear-gradient(135deg, #C9A84C, #9A7A2A)",
              color: "#080808",
              textDecoration: "none",
              borderRadius: "6px",
              fontSize: "12px",
              fontWeight: "700",
              letterSpacing: "2px",
              textTransform: "uppercase",
              fontFamily: "'Inter', sans-serif",
              transition: "all 0.3s ease",
            }}
              onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-2px)"; e.currentTarget.style.boxShadow = "0 12px 30px rgba(201,168,76,0.4)"; }}
              onMouseLeave={e => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "none"; }}
            >
              Order This Dish
            </Link>
          </div>
        </div>

        {/* Dots */}
        <div style={{ display: "flex", justifyContent: "center", gap: "10px", marginTop: "48px" }}>
          {dishes.map((_, i) => (
            <button
              key={i}
              onClick={() => setActive(i)}
              style={{
                width: i === active ? "32px" : "8px",
                height: "8px",
                borderRadius: "4px",
                background: i === active ? "#C9A84C" : "rgba(255,255,255,0.2)",
                border: "none",
                cursor: "pointer",
                transition: "all 0.3s ease",
                padding: 0,
              }}
            />
          ))}
        </div>
      </div>

      <style>{`
        @keyframes scaleIn {
          from { opacity: 0; transform: scale(0.95); }
          to { opacity: 1; transform: scale(1); }
        }
        @keyframes fadeInRight {
          from { opacity: 0; transform: translateX(20px); }
          to { opacity: 1; transform: translateX(0); }
        }
        @media (max-width: 768px) {
          .dishes-grid { grid-template-columns: 1fr !important; gap: 40px !important; }
        }
      `}</style>
    </section>
  );
}

/* ─── Why Us ─── */
function WhyUs() {
  const features = [
    { icon: "🌿", title: "Fresh Ingredients", desc: "Farm-to-table freshness. We source locally and organically, never compromising quality." },
    { icon: "⚡", title: "30-Min Delivery", desc: "Lightning-fast delivery with real-time tracking right to your doorstep." },
    { icon: "🧑‍🍳", title: "Hygienic Kitchen", desc: "5-star rated kitchen standards with HACCP certified preparation methods." },
    { icon: "📍", title: "Live Tracking", desc: "Watch your order go from kitchen to door in real-time via our premium app." },
  ];

  return (
    <section id="about" style={{ padding: "100px 40px", background: "#0D0D0D" }}>
      <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: "64px" }}>
          <div style={{ fontSize: "11px", letterSpacing: "4px", color: "#C9A84C", textTransform: "uppercase", fontFamily: "'Inter', sans-serif", fontWeight: "600", marginBottom: "16px" }}>Our Promise</div>
          <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "clamp(36px, 5vw, 60px)", fontWeight: "600", color: "#FAFAF8" }}>
            Why Choose <em style={{ fontStyle: "italic", color: "#C9A84C" }}>Us</em>
          </h2>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: "24px" }}>
          {features.map((f, i) => (
            <div
              key={f.title}
              style={{
                padding: "40px 32px",
                background: "rgba(255,255,255,0.02)",
                border: "1px solid rgba(255,255,255,0.06)",
                borderRadius: "16px",
                transition: "all 0.4s ease",
                animation: `fadeIn 0.6s ease ${i * 0.1}s forwards`,
                opacity: 0,
              }}
              onMouseEnter={e => {
                e.currentTarget.style.background = "rgba(201,168,76,0.05)";
                e.currentTarget.style.borderColor = "rgba(201,168,76,0.2)";
                e.currentTarget.style.transform = "translateY(-6px)";
              }}
              onMouseLeave={e => {
                e.currentTarget.style.background = "rgba(255,255,255,0.02)";
                e.currentTarget.style.borderColor = "rgba(255,255,255,0.06)";
                e.currentTarget.style.transform = "translateY(0)";
              }}
            >
              <div style={{ fontSize: "40px", marginBottom: "20px" }}>{f.icon}</div>
              <h3 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "22px", fontWeight: "600", color: "#FAFAF8", marginBottom: "12px" }}>{f.title}</h3>
              <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "14px", color: "rgba(255,255,255,0.5)", lineHeight: "1.7", fontWeight: "300" }}>{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── Testimonials ─── */
function Testimonials() {
  const reviews = [
    { name: "Arjun Mehta", role: "Food Critic", text: "Absolutely extraordinary. The Butter Chicken Royale is unlike anything I've had in the city. Pure culinary artistry.", rating: 5, avatar: "AM" },
    { name: "Priya Sharma", role: "Regular Customer", text: "The ambience, the speed, the taste — FlavourHub has completely changed my dining experience. I order twice a week.", rating: 5, avatar: "PS" },
    { name: "Rohan Das", role: "Chef & Blogger", text: "From a professional standpoint, the ingredient quality here is extraordinary. You can taste the care in every single dish.", rating: 5, avatar: "RD" },
  ];

  return (
    <section style={{ padding: "100px 40px", background: "#080808" }}>
      <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: "64px" }}>
          <div style={{ fontSize: "11px", letterSpacing: "4px", color: "#C9A84C", textTransform: "uppercase", fontFamily: "'Inter', sans-serif", fontWeight: "600", marginBottom: "16px" }}>Testimonials</div>
          <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "clamp(36px, 5vw, 60px)", fontWeight: "600", color: "#FAFAF8" }}>
            What Our <em style={{ fontStyle: "italic", color: "#C9A84C" }}>Guests Say</em>
          </h2>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "24px" }}>
          {reviews.map((r, i) => (
            <div key={r.name} style={{
              padding: "36px",
              background: "rgba(255,255,255,0.03)",
              border: "1px solid rgba(255,255,255,0.07)",
              borderRadius: "16px",
              animation: `fadeIn 0.6s ease ${i * 0.15}s forwards`,
              opacity: 0,
            }}>
              <div style={{ fontSize: "20px", color: "#C9A84C", marginBottom: "20px" }}>
                {"★".repeat(r.rating)}
              </div>
              <p style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "18px", fontStyle: "italic", color: "rgba(255,255,255,0.75)", lineHeight: "1.7", marginBottom: "28px" }}>
                "{r.text}"
              </p>
              <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
                <div style={{
                  width: "44px", height: "44px",
                  borderRadius: "50%",
                  background: "linear-gradient(135deg, #C9A84C, #9A7A2A)",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontSize: "13px", fontWeight: "700", color: "#080808",
                  fontFamily: "'Inter', sans-serif",
                }}>{r.avatar}</div>
                <div>
                  <div style={{ fontFamily: "'Inter', sans-serif", fontSize: "14px", fontWeight: "600", color: "#FAFAF8" }}>{r.name}</div>
                  <div style={{ fontFamily: "'Inter', sans-serif", fontSize: "12px", color: "rgba(255,255,255,0.35)", letterSpacing: "1px" }}>{r.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── Chef Section ─── */
function ChefSection() {
  return (
    <section id="chefs" style={{ padding: "100px 40px", background: "#0E0A04" }}>
      <div style={{ maxWidth: "1200px", margin: "0 auto", display: "grid", gridTemplateColumns: "1fr 1fr", gap: "80px", alignItems: "center" }}>
        <div>
          <div style={{ fontSize: "11px", letterSpacing: "4px", color: "#C9A84C", textTransform: "uppercase", fontFamily: "'Inter', sans-serif", fontWeight: "600", marginBottom: "16px" }}>Meet The Team</div>
          <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "clamp(36px, 5vw, 56px)", fontWeight: "600", color: "#FAFAF8", lineHeight: "1.1", marginBottom: "24px" }}>
            Crafted by <em style={{ fontStyle: "italic", color: "#C9A84C" }}>Masters</em>
          </h2>
          <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "16px", color: "rgba(255,255,255,0.5)", lineHeight: "1.8", fontWeight: "300", marginBottom: "40px" }}>
            Our team of world-trained chefs bring decades of culinary excellence to every plate. From Michelin-starred kitchens to your doorstep.
          </p>

          <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
            {[
              { name: "Chef Aryan Kapoor", role: "Executive Chef", exp: "18 years • French Culinary Institute" },
              { name: "Chef Meera Patel", role: "Pastry Chef", exp: "12 years • Le Cordon Bleu, Paris" },
            ].map(chef => (
              <div key={chef.name} style={{
                display: "flex", alignItems: "center", gap: "16px",
                padding: "20px",
                background: "rgba(201,168,76,0.05)",
                border: "1px solid rgba(201,168,76,0.1)",
                borderRadius: "12px",
              }}>
                <div style={{
                  width: "50px", height: "50px",
                  borderRadius: "50%",
                  background: "linear-gradient(135deg, #C9A84C 0%, #9A7A2A 100%)",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontSize: "22px", flexShrink: 0,
                }}>👨‍🍳</div>
                <div>
                  <div style={{ fontFamily: "'Inter', sans-serif", fontSize: "15px", fontWeight: "600", color: "#FAFAF8", marginBottom: "4px" }}>{chef.name}</div>
                  <div style={{ fontFamily: "'Inter', sans-serif", fontSize: "12px", color: "#C9A84C", marginBottom: "2px" }}>{chef.role}</div>
                  <div style={{ fontFamily: "'Inter', sans-serif", fontSize: "11px", color: "rgba(255,255,255,0.35)", letterSpacing: "0.5px" }}>{chef.exp}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div style={{ position: "relative" }}>
          <div style={{
            position: "absolute",
            inset: "-30px",
            background: "radial-gradient(circle, rgba(201,168,76,0.08), transparent 70%)",
            borderRadius: "50%",
          }} />
          <img
            src="https://images.unsplash.com/photo-1577219491135-ce391730fb2c?w=600&q=80"
            alt="Chef"
            style={{
              width: "100%",
              borderRadius: "20px",
              objectFit: "cover",
              aspectRatio: "4/5",
              boxShadow: "0 40px 80px rgba(0,0,0,0.7)",
              filter: "brightness(0.9) contrast(1.05)",
            }}
          />
          <div style={{
            position: "absolute",
            bottom: "30px", left: "30px",
            background: "rgba(8,8,8,0.9)",
            backdropFilter: "blur(12px)",
            border: "1px solid rgba(201,168,76,0.3)",
            borderRadius: "12px",
            padding: "16px 24px",
          }}>
            <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "28px", color: "#C9A84C", fontWeight: "700" }}>20+</div>
            <div style={{ fontFamily: "'Inter', sans-serif", fontSize: "11px", color: "rgba(255,255,255,0.5)", letterSpacing: "1px", textTransform: "uppercase" }}>Awards Won</div>
          </div>
        </div>
      </div>
      <style>{`
        @media (max-width: 768px) {
          section > div { grid-template-columns: 1fr !important; gap: 40px !important; }
        }
      `}</style>
    </section>
  );
}

/* ─── Reservations ─── */
function Reservations() {
  return (
    <section id="reservations" style={{
      padding: "100px 40px",
      background: "linear-gradient(135deg, #080808 0%, #1A1207 50%, #080808 100%)",
    }}>
      <div style={{ maxWidth: "700px", margin: "0 auto", textAlign: "center" }}>
        <div style={{ fontSize: "11px", letterSpacing: "4px", color: "#C9A84C", textTransform: "uppercase", fontFamily: "'Inter', sans-serif", fontWeight: "600", marginBottom: "16px" }}>Reserve a Table</div>
        <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "clamp(36px, 5vw, 60px)", fontWeight: "600", color: "#FAFAF8", marginBottom: "20px" }}>
          Dine With Us <em style={{ color: "#C9A84C", fontStyle: "italic" }}>Tonight</em>
        </h2>
        <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "16px", color: "rgba(255,255,255,0.5)", lineHeight: "1.7", fontWeight: "300", marginBottom: "48px" }}>
          Reserve your private dining experience. Available 7 days a week, 11 AM – 11 PM.
        </p>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px", marginBottom: "16px" }}>
          {["Your Name", "Phone Number", "Date", "Guests"].map((placeholder, i) => (
            <input
              key={placeholder}
              type={i === 2 ? "date" : i === 3 ? "number" : "text"}
              placeholder={placeholder}
              style={{
                padding: "16px 20px",
                background: "rgba(255,255,255,0.05)",
                border: "1px solid rgba(201,168,76,0.2)",
                borderRadius: "8px",
                color: "#FAFAF8",
                fontFamily: "'Inter', sans-serif",
                fontSize: "14px",
                outline: "none",
                transition: "border-color 0.3s ease",
              }}
              onFocus={e => e.target.style.borderColor = "#C9A84C"}
              onBlur={e => e.target.style.borderColor = "rgba(201,168,76,0.2)"}
            />
          ))}
        </div>
        <textarea
          placeholder="Special requests or dietary requirements..."
          rows={3}
          style={{
            width: "100%",
            padding: "16px 20px",
            background: "rgba(255,255,255,0.05)",
            border: "1px solid rgba(201,168,76,0.2)",
            borderRadius: "8px",
            color: "#FAFAF8",
            fontFamily: "'Inter', sans-serif",
            fontSize: "14px",
            outline: "none",
            marginBottom: "24px",
            resize: "vertical",
          }}
        />
        <button style={{
          width: "100%",
          padding: "18px",
          background: "linear-gradient(135deg, #C9A84C, #9A7A2A)",
          color: "#080808",
          border: "none",
          borderRadius: "8px",
          fontSize: "13px",
          fontWeight: "700",
          letterSpacing: "2px",
          textTransform: "uppercase",
          fontFamily: "'Inter', sans-serif",
          cursor: "pointer",
          transition: "all 0.3s ease",
          boxShadow: "0 8px 30px rgba(201,168,76,0.3)",
        }}
          onMouseEnter={e => { e.target.style.transform = "translateY(-2px)"; e.target.style.boxShadow = "0 16px 40px rgba(201,168,76,0.4)"; }}
          onMouseLeave={e => { e.target.style.transform = "translateY(0)"; e.target.style.boxShadow = "0 8px 30px rgba(201,168,76,0.3)"; }}
          onClick={() => alert("✅ Reservation request received! We'll confirm shortly.")}
        >
          Reserve My Table
        </button>
      </div>
    </section>
  );
}

/* ─── Footer ─── */
function Footer() {
  return (
    <footer id="contact" style={{ background: "#030303", borderTop: "1px solid rgba(201,168,76,0.1)", padding: "60px 40px 30px" }}>
      <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
        <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr 1fr", gap: "40px", marginBottom: "48px" }}>
          <div>
            <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "28px", fontWeight: "700", color: "#FAFAF8", marginBottom: "16px" }}>
              Flavour<span style={{ color: "#C9A84C" }}>Hub</span>
            </div>
            <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "14px", color: "rgba(255,255,255,0.4)", lineHeight: "1.8", maxWidth: "260px", fontWeight: "300" }}>
              Delivering Michelin-inspired cuisine to your table since 2024.
            </p>
            <div style={{ display: "flex", gap: "12px", marginTop: "24px" }}>
              {["Instagram", "Twitter", "Facebook"].map(social => (
                <a key={social} href="#" style={{
                  width: "38px", height: "38px",
                  borderRadius: "50%",
                  border: "1px solid rgba(201,168,76,0.2)",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  color: "#C9A84C", textDecoration: "none", fontSize: "10px",
                  fontFamily: "'Inter', sans-serif", fontWeight: "600",
                  letterSpacing: "0.5px",
                  transition: "all 0.3s ease",
                }}
                  onMouseEnter={e => { e.currentTarget.style.background = "rgba(201,168,76,0.1)"; e.currentTarget.style.borderColor = "#C9A84C"; }}
                  onMouseLeave={e => { e.currentTarget.style.background = "transparent"; e.currentTarget.style.borderColor = "rgba(201,168,76,0.2)"; }}
                >{social.charAt(0)}</a>
              ))}
            </div>
          </div>
          {[
            { title: "Quick Links", links: ["Menu", "About Us", "Chefs", "Blog"] },
            { title: "Cuisine", links: ["Indian", "Italian", "Chinese", "Desserts"] },
            { title: "Support", links: ["Contact Us", "FAQ", "Privacy Policy", "Terms"] },
          ].map(col => (
            <div key={col.title}>
              <div style={{ fontFamily: "'Inter', sans-serif", fontSize: "11px", fontWeight: "700", color: "#C9A84C", letterSpacing: "2px", textTransform: "uppercase", marginBottom: "20px" }}>{col.title}</div>
              {col.links.map(link => (
                <a key={link} href="#" style={{ display: "block", fontFamily: "'Inter', sans-serif", fontSize: "13px", color: "rgba(255,255,255,0.45)", textDecoration: "none", marginBottom: "10px", transition: "color 0.3s ease" }}
                  onMouseEnter={e => e.target.style.color = "#C9A84C"}
                  onMouseLeave={e => e.target.style.color = "rgba(255,255,255,0.45)"}
                >{link}</a>
              ))}
            </div>
          ))}
        </div>

        <div style={{ borderTop: "1px solid rgba(255,255,255,0.06)", paddingTop: "28px", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "16px" }}>
          <div style={{ fontFamily: "'Inter', sans-serif", fontSize: "12px", color: "rgba(255,255,255,0.25)", letterSpacing: "0.5px" }}>
            © 2024 FlavourHub. All rights reserved.
          </div>
          <div style={{ fontFamily: "'Inter', sans-serif", fontSize: "12px", color: "rgba(255,255,255,0.25)", display: "flex", alignItems: "center", gap: "6px" }}>
            Made with <span style={{ color: "#C0392B" }}>♥</span> for fine dining lovers
          </div>
        </div>
      </div>
      <style>{`
        @media (max-width: 768px) {
          footer > div > div:first-child { grid-template-columns: 1fr 1fr !important; }
        }
        @media (max-width: 480px) {
          footer > div > div:first-child { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </footer>
  );
}

/* ─── Main Home Component ─── */
export default function Home() {
  const [loaded, setLoaded] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  if (!loaded) {
    return <Loader onComplete={() => setLoaded(true)} />;
  }

  return (
    <div style={{ background: "#080808", minHeight: "100vh" }}>
      <Navbar scrolled={scrolled} />
      <Hero />
      <Categories />
      <SignatureDishes />
      <WhyUs />
      <Testimonials />
      <ChefSection />
      <Reservations />
      <Footer />
    </div>
  );
}

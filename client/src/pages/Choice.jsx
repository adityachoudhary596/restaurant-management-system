import React from "react";
import { Link } from "react-router-dom";

export default function Choice() {
  return (
    <div style={{
      minHeight: "100vh",
      background: "#080808",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      position: "relative",
      overflow: "hidden",
    }}>
      {/* Background glow */}
      <div style={{
        position: "absolute",
        width: "600px",
        height: "600px",
        background: "radial-gradient(circle, rgba(201,168,76,0.07) 0%, transparent 70%)",
        borderRadius: "50%",
        top: "50%",
        left: "50%",
        transform: "translate(-50%, -50%)",
        pointerEvents: "none",
      }} />

      {/* Header */}
      <div style={{ textAlign: "center", marginBottom: "60px", animation: "fadeInDown 0.6s ease" }}>
        <div style={{
          fontFamily: "'Cormorant Garamond', Georgia, serif",
          fontSize: "clamp(36px, 6vw, 64px)",
          fontWeight: "700",
          color: "#FAFAF8",
          letterSpacing: "1px",
          marginBottom: "12px",
        }}>
          Flavour<span style={{ color: "#C9A84C" }}>Hub</span>
        </div>
        <div style={{
          fontFamily: "'Inter', sans-serif",
          fontSize: "14px",
          color: "rgba(255,255,255,0.4)",
          letterSpacing: "3px",
          textTransform: "uppercase",
          fontWeight: "400",
        }}>How would you like to dine?</div>
      </div>

      {/* Choice Cards */}
      <div style={{
        display: "flex",
        gap: "24px",
        flexWrap: "wrap",
        justifyContent: "center",
        padding: "0 20px",
      }}>
        {[
          {
            icon: "🍽️",
            title: "Dine In",
            desc: "Experience the full ambiance of our premium restaurant",
            to: "/menu",
            primary: true,
          },
          {
            icon: "🥡",
            title: "Take Away",
            desc: "Gourmet food packed with care for you to enjoy anywhere",
            to: "/menu",
            primary: false,
          },
        ].map(option => (
          <Link
            key={option.title}
            to={option.to}
            style={{
              textDecoration: "none",
              width: "260px",
              padding: "44px 32px",
              background: option.primary ? "linear-gradient(145deg, rgba(201,168,76,0.12), rgba(201,168,76,0.05))" : "rgba(255,255,255,0.03)",
              border: option.primary ? "1px solid rgba(201,168,76,0.3)" : "1px solid rgba(255,255,255,0.08)",
              borderRadius: "20px",
              textAlign: "center",
              transition: "all 0.4s ease",
              animation: "fadeInUp 0.6s ease",
            }}
            onMouseEnter={e => {
              e.currentTarget.style.transform = "translateY(-10px)";
              e.currentTarget.style.boxShadow = option.primary
                ? "0 24px 60px rgba(201,168,76,0.25)"
                : "0 24px 60px rgba(0,0,0,0.5)";
              e.currentTarget.style.borderColor = "#C9A84C";
            }}
            onMouseLeave={e => {
              e.currentTarget.style.transform = "translateY(0)";
              e.currentTarget.style.boxShadow = "none";
              e.currentTarget.style.borderColor = option.primary ? "rgba(201,168,76,0.3)" : "rgba(255,255,255,0.08)";
            }}
          >
            <div style={{ fontSize: "52px", marginBottom: "18px" }}>{option.icon}</div>
            <div style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: "26px",
              fontWeight: "700",
              color: "#FAFAF8",
              marginBottom: "12px",
            }}>{option.title}</div>
            <div style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: "13px",
              color: "rgba(255,255,255,0.4)",
              lineHeight: "1.6",
              fontWeight: "300",
            }}>{option.desc}</div>
            {option.primary && (
              <div style={{
                marginTop: "24px",
                display: "inline-block",
                padding: "8px 20px",
                background: "linear-gradient(135deg, #C9A84C, #9A7A2A)",
                color: "#080808",
                borderRadius: "6px",
                fontSize: "11px",
                fontWeight: "700",
                letterSpacing: "1.5px",
                textTransform: "uppercase",
                fontFamily: "'Inter', sans-serif",
              }}>Select →</div>
            )}
          </Link>
        ))}
      </div>

      <Link to="/" style={{
        marginTop: "48px",
        fontFamily: "'Inter', sans-serif",
        fontSize: "12px",
        color: "rgba(255,255,255,0.25)",
        textDecoration: "none",
        letterSpacing: "2px",
        textTransform: "uppercase",
        transition: "color 0.3s ease",
      }}
        onMouseEnter={e => e.target.style.color = "#C9A84C"}
        onMouseLeave={e => e.target.style.color = "rgba(255,255,255,0.25)"}
      >← Back to Home</Link>

      <style>{`
        @keyframes fadeInDown { from { opacity: 0; transform: translateY(-20px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes fadeInUp { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: translateY(0); } }
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@300;400;600;700&family=Inter:wght@300;400;500;600;700&display=swap');
      `}</style>
    </div>
  );
}

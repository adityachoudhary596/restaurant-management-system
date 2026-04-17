import React, { useEffect, useState } from "react";

export default function Loader({ onComplete }) {
  const [progress, setProgress] = useState(0);
  const [phase, setPhase] = useState("Preparing your table...");
  const [fadeOut, setFadeOut] = useState(false);

  const phases = [
    "Preparing your table...",
    "Curating the finest dishes...",
    "Setting the ambiance...",
    "Welcome to FlavourHub...",
  ];

  useEffect(() => {
    let current = 0;
    const interval = setInterval(() => {
      current += Math.random() * 3 + 1;
      if (current >= 100) {
        current = 100;
        clearInterval(interval);
        setTimeout(() => {
          setFadeOut(true);
          setTimeout(onComplete, 600);
        }, 400);
      }
      setProgress(Math.floor(current));
      const phaseIndex = Math.floor((current / 100) * phases.length);
      setPhase(phases[Math.min(phaseIndex, phases.length - 1)]);
    }, 40);

    return () => clearInterval(interval);
  }, [onComplete]);

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        background: "#080808",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        zIndex: 9999,
        opacity: fadeOut ? 0 : 1,
        transition: "opacity 0.6s ease",
        gap: "0",
      }}
    >
      {/* Background glow */}
      <div style={{
        position: "absolute",
        width: "500px",
        height: "500px",
        background: "radial-gradient(circle, rgba(201,168,76,0.08) 0%, transparent 70%)",
        borderRadius: "50%",
        top: "50%",
        left: "50%",
        transform: "translate(-50%, -50%)",
        pointerEvents: "none",
      }} />

      {/* Logo */}
      <div style={{
        animation: "float-up 2s ease-in-out infinite",
        marginBottom: "40px",
        textAlign: "center",
      }}>
        <div style={{
          width: "80px",
          height: "80px",
          borderRadius: "50%",
          background: "linear-gradient(135deg, #C9A84C, #9A7A2A)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: "36px",
          margin: "0 auto 20px",
          boxShadow: "0 0 40px rgba(201,168,76,0.4)",
        }}>
          🍽️
        </div>
        <div style={{
          fontFamily: "'Cormorant Garamond', Georgia, serif",
          fontSize: "clamp(28px, 5vw, 42px)",
          fontWeight: "700",
          color: "#FAFAF8",
          letterSpacing: "4px",
          textTransform: "uppercase",
        }}>
          Flavour<span style={{ color: "#C9A84C" }}>Hub</span>
        </div>
        <div style={{
          fontFamily: "'Inter', sans-serif",
          fontSize: "11px",
          letterSpacing: "6px",
          color: "rgba(255,255,255,0.35)",
          textTransform: "uppercase",
          marginTop: "8px",
        }}>
          Fine Dining Experience
        </div>
      </div>

      {/* Phase text */}
      <div style={{
        fontFamily: "'Inter', sans-serif",
        fontSize: "13px",
        color: "rgba(255,255,255,0.5)",
        letterSpacing: "2px",
        textTransform: "uppercase",
        marginBottom: "28px",
        minHeight: "20px",
        transition: "opacity 0.3s ease",
      }}>
        {phase}
      </div>

      {/* Progress bar container */}
      <div style={{
        width: "clamp(260px, 40vw, 340px)",
        height: "2px",
        background: "rgba(255,255,255,0.08)",
        borderRadius: "2px",
        overflow: "hidden",
        position: "relative",
      }}>
        <div style={{
          height: "100%",
          width: `${progress}%`,
          background: "linear-gradient(90deg, #9A7A2A, #C9A84C, #E8C97A)",
          borderRadius: "2px",
          transition: "width 0.1s linear",
          boxShadow: "0 0 10px rgba(201,168,76,0.6)",
        }} />
      </div>

      {/* Progress number */}
      <div style={{
        fontFamily: "'Inter', sans-serif",
        fontSize: "12px",
        color: "#C9A84C",
        marginTop: "14px",
        letterSpacing: "1px",
        fontWeight: "500",
      }}>
        {progress}%
      </div>

      {/* Decorative line */}
      <div style={{
        display: "flex",
        alignItems: "center",
        gap: "16px",
        marginTop: "50px",
        opacity: 0.25,
      }}>
        <div style={{ width: "40px", height: "1px", background: "#C9A84C" }} />
        <div style={{ fontSize: "8px", color: "#C9A84C", letterSpacing: "3px" }}>LUXURY DINING</div>
        <div style={{ width: "40px", height: "1px", background: "#C9A84C" }} />
      </div>

      <style>{`
        @keyframes float-up {
          0% { transform: translateY(0px); }
          50% { transform: translateY(-10px); }
          100% { transform: translateY(0px); }
        }
      `}</style>
    </div>
  );
}

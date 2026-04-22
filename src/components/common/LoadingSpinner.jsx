import React from "react";

export function LoadingSpinner({ size = 40, color = "var(--gold)", text = "Chargement..." }) {
  return (
    <div style={{
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      gap: "16px",
      padding: "40px",
      minHeight: "200px"
    }}>
      <div style={{
        width: size,
        height: size,
        border: `3px solid var(--surface2)`,
        borderTopColor: color,
        borderRadius: "50%",
        animation: "spin 0.8s linear infinite"
      }} />
      {text && <div style={{ color: "var(--text2)", fontSize: "14px" }}>{text}</div>}
      
      <style>{`
        @keyframes spin {
          to { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
}

// Version pour écran plein
export function FullPageSpinner() {
  return (
    <div style={{
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      height: "100vh",
      background: "var(--bg)",
      color: "var(--text)"
    }}>
      <LoadingSpinner size={50} />
    </div>
  );
}

// Version pour carte
export function CardSpinner() {
  return (
    <div style={{
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      padding: "60px"
    }}>
      <LoadingSpinner size={30} text="" />
    </div>
  );
}
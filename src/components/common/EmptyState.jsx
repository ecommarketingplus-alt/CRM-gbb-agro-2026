import React from "react";
import { Icon } from "./Icon";

export function EmptyState({ 
  title = "Aucune donnée", 
  message = "Commencez par ajouter des éléments",
  icon = "package",
  actionText,
  onAction,
  illustration 
}) {
  return (
    <div className="empty" style={{
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      padding: "60px 40px",
      textAlign: "center"
    }}>
      {illustration ? (
        <img src={illustration} alt="Empty" style={{ width: 120, marginBottom: 20 }} />
      ) : (
        <div style={{
          width: 80,
          height: 80,
          borderRadius: "50%",
          background: "var(--surface2)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          marginBottom: 20
        }}>
          <Icon name={icon} size={40} style={{ opacity: 0.5 }} />
        </div>
      )}
      
      <div style={{ 
        fontSize: 18, 
        fontWeight: 600, 
        color: "var(--text)", 
        marginBottom: 8 
      }}>
        {title}
      </div>
      
      <div style={{ 
        fontSize: 14, 
        color: "var(--text3)", 
        marginBottom: actionText ? 24 : 0 
      }}>
        {message}
      </div>
      
      {actionText && onAction && (
        <button className="add-btn" onClick={onAction}>
          <Icon name="plus" size={16} />
          {actionText}
        </button>
      )}
    </div>
  );
}

// Variante compacte
export function CompactEmptyState({ message = "Aucun élément" }) {
  return (
    <div style={{
      textAlign: "center",
      padding: "30px",
      color: "var(--text3)",
      fontSize: "13px"
    }}>
      {message}
    </div>
  );
}

// Variante avec icône personnalisée
export function IconEmptyState({ icon = "warning", message = "Aucune donnée" }) {
  return (
    <div style={{
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      padding: "40px",
      gap: "12px"
    }}>
      <Icon name={icon} size={32} style={{ opacity: 0.3 }} />
      <div style={{ fontSize: "13px", color: "var(--text3)" }}>{message}</div>
    </div>
  );
}
import React, { useState } from "react";
import { Icon } from "../common/Icon";

export function Header({ user, onLogout, title, subtitle }) {
  const [showMenu, setShowMenu] = useState(false);

  return (
    <header style={{
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      padding: "16px 28px",
      background: "var(--surface)",
      borderBottom: "1px solid var(--border)",
      position: "sticky",
      top: 0,
      zIndex: 50
    }}>
      {/* Titre et sous-titre */}
      <div>
        <div style={{ 
          fontSize: "20px", 
          fontWeight: 700, 
          color: "var(--text)" 
        }}>
          {title || "GBb Agro CRM"}
        </div>
        {subtitle && (
          <div style={{ 
            fontSize: "12px", 
            color: "var(--text3)", 
            marginTop: 2 
          }}>
            {subtitle}
          </div>
        )}
      </div>

      {/* Profil utilisateur */}
      <div style={{ position: "relative" }}>
        <button
          onClick={() => setShowMenu(!showMenu)}
          style={{
            display: "flex",
            alignItems: "center",
            gap: "10px",
            background: "none",
            border: "none",
            cursor: "pointer",
            padding: "6px 12px",
            borderRadius: "10px",
            transition: "background 0.2s"
          }}
          onMouseEnter={(e) => e.currentTarget.style.background = "var(--surface2)"}
          onMouseLeave={(e) => e.currentTarget.style.background = "none"}
        >
          <div style={{
            width: "36px",
            height: "36px",
            borderRadius: "10px",
            background: "var(--gold)",
            color: "#000",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: "14px",
            fontWeight: 700
          }}>
            {user?.avatar || "U"}
          </div>
          <div style={{ textAlign: "left" }}>
            <div style={{ fontSize: "14px", fontWeight: 600, color: "var(--text)" }}>
              {user?.name || "Utilisateur"}
            </div>
            <div style={{ fontSize: "11px", color: "var(--text3)", textTransform: "uppercase" }}>
              {user?.role === "manager" ? "Manager" : "Commercial"}
            </div>
          </div>
          <Icon name="close" size={14} style={{ 
            transform: showMenu ? "rotate(0deg)" : "rotate(180deg)",
            transition: "transform 0.2s"
          }} />
        </button>

        {/* Menu déroulant */}
        {showMenu && (
          <>
            <div 
              style={{
                position: "fixed",
                inset: 0,
                zIndex: 40
              }}
              onClick={() => setShowMenu(false)}
            />
            <div style={{
              position: "absolute",
              top: "100%",
              right: 0,
              marginTop: 8,
              background: "var(--surface2)",
              border: "1px solid var(--border2)",
              borderRadius: "12px",
              minWidth: "200px",
              overflow: "hidden",
              zIndex: 50
            }}>
              <div style={{
                padding: "12px 16px",
                borderBottom: "1px solid var(--border)",
                fontSize: "12px",
                color: "var(--text3)"
              }}>
                Connecté en tant que
                <div style={{ color: "var(--text)", fontWeight: 600, marginTop: 2 }}>
                  {user?.email}
                </div>
              </div>
              <button
                onClick={() => {
                  setShowMenu(false);
                  onLogout?.();
                }}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "10px",
                  width: "100%",
                  padding: "12px 16px",
                  background: "none",
                  border: "none",
                  color: "var(--red)",
                  cursor: "pointer",
                  fontSize: "14px",
                  transition: "background 0.2s"
                }}
                onMouseEnter={(e) => e.currentTarget.style.background = "rgba(239,68,68,0.1)"}
                onMouseLeave={(e) => e.currentTarget.style.background = "none"}
              >
                <Icon name="logout" size={16} />
                Déconnexion
              </button>
            </div>
          </>
        )}
      </div>
    </header>
  );
}
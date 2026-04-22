import React from "react";
import { Icon } from "../common/Icon";

export function Sidebar({ user, page, setPage, onLogout }) {
  const managerNav = [
    { id: "dashboard", label: "Dashboard", icon: "dashboard" },
    { id: "stock", label: "Stock", icon: "package" },
    { id: "clients", label: "Clients", icon: "users" },
    { id: "ambassadeurs", label: "Ambassadeurs", icon: "star" },
    { id: "commandes", label: "Commandes", icon: "chart" },
    { id: "prospects", label: "Prospects", icon: "trending" },
    { id: "finances", label: "Finances", icon: "wallet" },
  ];

  const commNav = [
    { id: "c_dashboard", label: "Mon Dashboard", icon: "dashboard" },
    { id: "c_prospects", label: "Mes Prospects", icon: "trending" },
    { id: "c_clients", label: "Mes Clients", icon: "users" },
    { id: "c_commandes", label: "Mes Ventes", icon: "chart" },
    { id: "c_zones", label: "Mes Zones", icon: "map" },
  ];

  const nav = user?.role === "manager" ? managerNav : commNav;

  return (
    <div className="sidebar">
      <div className="sidebar-logo">
        <div className="sidebar-logo-text">GBb <span>Agro</span></div>
        <div className="sidebar-logo-sub">CRM Platform</div>
      </div>

      <div className="sidebar-user">
        <div className="sidebar-avatar">{user?.avatar || "U"}</div>
        <div>
          <div className="sidebar-username">{user?.name || "Utilisateur"}</div>
          <div className="sidebar-role">{user?.role === "manager" ? "👔 Manager" : "🏢 Commercial"}</div>
        </div>
      </div>

      <nav className="sidebar-nav">
        {nav.map(item => (
          <button
            key={item.id}
            className={`nav-item${page === item.id ? " active" : ""}`}
            onClick={() => setPage(item.id)}
            title={item.label}
          >
            <Icon name={item.icon} size={18} />
            <span>{item.label}</span>
          </button>
        ))}
      </nav>

      <div className="sidebar-footer">
        <button className="logout-btn" onClick={onLogout}>
          <Icon name="logout" size={18} />
          Déconnexion
        </button>
      </div>
    </div>
  );
}
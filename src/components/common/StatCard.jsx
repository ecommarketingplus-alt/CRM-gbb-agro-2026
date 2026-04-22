import React from "react";
import { Icon } from "./Icon";

export function StatCard({ label, value, sub, color = "gold", icon }) {
  return (
    <div className={`stat-card stat-${color}`}>
      {icon && (
        <div className="stat-icon">
          <Icon name={icon} size={40} />
        </div>
      )}
      <div className="stat-label">{label}</div>
      <div className="stat-num">{value}</div>
      {sub && <div className="stat-meta">{sub}</div>}
    </div>
  );
}
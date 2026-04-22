import React from "react";
import { Icon } from "./Icon";

export function Modal({ open, onClose, title, children }) {
  if (!open) return null;

  return (
    <div className="modal-overlay" onClick={e => e.target === e.currentTarget && onClose()}>
      <div className="modal-content">
        <button className="modal-close" onClick={onClose}>
          <Icon name="close" size={18} />
        </button>
        <div className="modal-title">{title}</div>
        {children}
      </div>
    </div>
  );
}
import React, { useState } from "react";
import { StatCard } from "../../components/common/StatCard";
import { Modal } from "../../components/common/Modal";
import { Icon } from "../../components/common/Icon";
import { PRODUCTS } from "../../data/constants";
import { formatCFA, fullCFA } from "../../utils/formats";

export function StockPage() {
  const [modal, setModal] = useState(false);
  const [form, setForm] = useState({ productId: "p1", type: "ajout", quantite: 0, note: "" });
  
  // Stock vide au départ
  const stockData = PRODUCTS.map(p => ({
    productId: p.id,
    disponible: 0,
    ecoulé: 0
  }));

  const handleSave = () => {
    // À implémenter avec Firebase
    setModal(false);
  };

  return (
    <div>
      <div className="row-between">
        <div>
          <div className="page-title">Stock</div>
          <div className="page-sub">Gestion des stocks de riz</div>
        </div>
        <button className="add-btn" onClick={() => setModal(true)}>
          <Icon name="plus" size={16} />
          Mouvement Stock
        </button>
      </div>

      <div className="grid-4" style={{ marginBottom: 24 }}>
        {PRODUCTS.map(prod => {
          const stock = stockData.find(s => s.productId === prod.id);
          const total = (stock?.disponible || 0) + (stock?.ecoulé || 0);
          const pct = total > 0 ? ((stock?.disponible || 0) / total) * 100 : 0;
          
          return (
            <div key={prod.id} className="card">
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 12 }}>
                <div className="stat-label">{prod.name}</div>
                <span className={`badge ${pct > 50 ? "badge-green" : pct > 20 ? "badge-orange" : "badge-red"}`}>
                  {pct > 50 ? "OK" : pct > 20 ? "Bas" : "Critique"}
                </span>
              </div>
              <div style={{ fontSize: 32, fontWeight: 800, fontFamily: "Space Mono", color: "var(--green)" }}>
                {stock?.disponible || 0}
              </div>
              <div style={{ fontSize: 12, color: "var(--text3)", marginTop: 4 }}>sacs disponibles</div>
              <div className="progress-bar">
                <div className="progress-fill" style={{ width: `${pct}%`, background: pct > 50 ? "var(--green)" : pct > 20 ? "var(--orange)" : "var(--red)" }} />
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12, color: "var(--text3)", marginTop: 8 }}>
                <span>Écoulé: {stock?.ecoulé || 0}</span>
                <span>Total: {total}</span>
              </div>
            </div>
          );
        })}
      </div>

      <div className="card">
        <div className="card-title">Récapitulatif Complet</div>
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Produit</th><th>Poids</th><th>Prix/sac</th><th>Disponible</th><th>Écoulé</th><th>Total</th><th>Valeur Stock</th>
              </tr>
            </thead>
            <tbody>
              {PRODUCTS.map(prod => {
                const stock = stockData.find(s => s.productId === prod.id);
                if (!stock) return null;
                return (
                  <tr key={prod.id}>
                    <td style={{ fontWeight: 600, color: "var(--text)" }}>{prod.name}</td>
                    <td>{prod.weight} kg</td>
                    <td style={{ fontFamily: "Space Mono", fontSize: 12 }}>{prod.price.toLocaleString()} FCFA</td>
                    <td style={{ color: "var(--green)", fontWeight: 700 }}>{stock.disponible}</td>
                    <td style={{ color: "var(--text3)" }}>{stock.ecoulé}</td>
                    <td>{stock.disponible + stock.ecoulé}</td>
                    <td style={{ fontFamily: "Space Mono", fontSize: 12, color: "var(--gold)", fontWeight: 700 }}>
                      {(stock.disponible * prod.price).toLocaleString()} FCFA
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      <Modal open={modal} onClose={() => setModal(false)} title="Mouvement de Stock">
        <div className="form-group">
          <label className="form-label">Produit</label>
          <select className="form-select" value={form.productId} onChange={e => setForm({ ...form, productId: e.target.value })}>
            {PRODUCTS.map(p => <option key={p.id} value={p.id}>{p.name}</option>)}
          </select>
        </div>
        <div className="form-group">
          <label className="form-label">Type de mouvement</label>
          <select className="form-select" value={form.type} onChange={e => setForm({ ...form, type: e.target.value })}>
            <option value="ajout">Ajout stock</option>
            <option value="retrait">Retrait / Correction</option>
          </select>
        </div>
        <div className="form-group">
          <label className="form-label">Quantité (sacs)</label>
          <input className="form-input" type="number" min="0" value={form.quantite} onChange={e => setForm({ ...form, quantite: e.target.value })} />
        </div>
        <div className="modal-actions">
          <button className="btn-secondary" onClick={() => setModal(false)}>Annuler</button>
          <button className="btn-submit" onClick={handleSave}>Enregistrer</button>
        </div>
      </Modal>
    </div>
  );
}
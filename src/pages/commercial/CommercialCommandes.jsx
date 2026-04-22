import React, { useState } from "react";
import { StatCard } from "../../components/common/StatCard";
import { Modal } from "../../components/common/Modal";
import { Icon } from "../../components/common/Icon";
import { Badge } from "../../components/common/Badge";
import { PRODUCTS } from "../../data/constants";
import { formatCFA } from "../../utils/formats";

export function CommercialCommandes({ currentUser }) {
  const [modal, setModal] = useState(false);
  const [form, setForm] = useState({ clientId: "", clientType: "client", productId: "p1", quantite: 1, source: "terrain" });
  
  // Commandes vides au départ
  const commandes = [];
  const clients = [];
  const ambassadeurs = [];

  const handleAdd = () => {
    // À implémenter avec Firebase
    setModal(false);
  };

  const deliver = (id) => {
    // À implémenter avec Firebase
  };

  const getClientName = (id, type) => {
    if (type === "ambassadeur") {
      return ambassadeurs.find(a => a.id === id)?.name || id;
    }
    return clients.find(c => c.id === id)?.name || id;
  };

  return (
    <div>
      <div className="row-between">
        <div>
          <div className="page-title">Mes Commandes</div>
          <div className="page-sub">Suivi des commandes et livraisons</div>
        </div>
        <button className="add-btn" onClick={() => setModal(true)}>
          <Icon name="plus" size={16} />
          Nouvelle Commande
        </button>
      </div>

      <div className="grid-4" style={{ marginBottom: 24 }}>
        <StatCard label="Total" value={commandes.length} color="gold" />
        <StatCard label="Livrées" value={commandes.filter(c => c.status === "livrée").length} color="green" />
        <StatCard label="En Attente" value={commandes.filter(c => c.status === "en_attente").length} color="orange" />
        <StatCard label="CA Total" value={formatCFA(commandes.filter(c => c.status === "livrée").reduce((s, c) => s + c.montant, 0))} color="blue" />
      </div>

      <div className="card">
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Date</th><th>Client / Ambassadeur</th><th>Produit</th>
                <th>Qté</th><th>Montant</th><th>Source</th><th>Statut</th><th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {commandes.length === 0 && (
                <tr>
                  <td colSpan="8">
                    <div className="empty">Aucune commande</div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      <Modal open={modal} onClose={() => setModal(false)} title="Nouvelle Commande">
        <div className="form-group">
          <label className="form-label">Type de client</label>
          <select 
            className="form-select" 
            value={form.clientType} 
            onChange={e => setForm({ ...form, clientType: e.target.value, clientId: "" })}
          >
            <option value="client">Client Cash</option>
            <option value="ambassadeur">Ambassadeur (Crédit)</option>
          </select>
        </div>
        <div className="form-group">
          <label className="form-label">{form.clientType === "ambassadeur" ? "Ambassadeur" : "Client"}</label>
          <select className="form-select" value={form.clientId} onChange={e => setForm({ ...form, clientId: e.target.value })}>
            <option value="">-- Sélectionner --</option>
            {form.clientType === "client"
              ? clients.map(c => <option key={c.id} value={c.id}>{c.name}</option>)
              : ambassadeurs.map(a => <option key={a.id} value={a.id}>{a.name}</option>)
            }
          </select>
        </div>
        <div className="form-group">
          <label className="form-label">Produit</label>
          <select className="form-select" value={form.productId} onChange={e => setForm({ ...form, productId: e.target.value })}>
            {PRODUCTS.map(p => <option key={p.id} value={p.id}>{p.name} — {p.price.toLocaleString()} FCFA</option>)}
          </select>
        </div>
        <div className="form-group">
          <label className="form-label">Quantité (sacs)</label>
          <input className="form-input" type="number" min="1" value={form.quantite} onChange={e => setForm({ ...form, quantite: e.target.value })} />
        </div>
        <div className="form-group">
          <label className="form-label">Source</label>
          <select className="form-select" value={form.source} onChange={e => setForm({ ...form, source: e.target.value })}>
            <option value="terrain">Terrain</option>
            <option value="ads">Ads</option>
          </select>
        </div>
        <div style={{ background: "var(--surface2)", borderRadius: 10, padding: 12, marginBottom: 16, fontSize: 14 }}>
          Montant estimé: <strong style={{ color: "var(--gold)", fontFamily: "Space Mono" }}>
            {((PRODUCTS.find(p => p.id === form.productId)?.price || 0) * parseInt(form.quantite || 0)).toLocaleString()} FCFA
          </strong>
        </div>
        <div className="modal-actions">
          <button className="btn-secondary" onClick={() => setModal(false)}>Annuler</button>
          <button className="btn-submit" onClick={handleAdd}>Créer</button>
        </div>
      </Modal>
    </div>
  );
}
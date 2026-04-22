import React, { useState } from "react";
import { StatCard } from "../../components/common/StatCard";
import { Modal } from "../../components/common/Modal";
import { Icon } from "../../components/common/Icon";
import { Badge } from "../../components/common/Badge";
import { PRODUCTS, ZONES } from "../../data/constants";
import { formatCFA, fullCFA } from "../../utils/formats";

export function AmbassadeursPage() {
  const [modal, setModal] = useState(false);
  const [payModal, setPayModal] = useState(null);
  const [payAmount, setPayAmount] = useState(0);
  const [form, setForm] = useState({ 
    name: "", contact: "", zone: ZONES[0], commercialId: "", 
    productId: "p1", quantite: 100, prixTotal: 1800000 
  });
  
  // Ambassadeurs vides au départ
  const ambassadeurs = [];
  const users = [];

  const handleAdd = () => {
    // À implémenter avec Firebase
    setModal(false);
  };

  const handlePay = () => {
    // À implémenter avec Firebase
    setPayModal(null);
    setPayAmount(0);
  };

  const commercials = users.filter(u => u.role === "commercial");

  return (
    <div>
      <div className="row-between">
        <div>
          <div className="page-title">Ambassadeurs</div>
          <div className="page-sub">Grossistes dépôt-vente (crédit 30 jours)</div>
        </div>
        <button className="add-btn" onClick={() => setModal(true)}>
          <Icon name="plus" size={16} />
          Nouvel Ambassadeur
        </button>
      </div>

      <div className="grid-4" style={{ marginBottom: 24 }}>
        <StatCard label="Total" value={ambassadeurs.length} color="gold" />
        <StatCard label="Actifs" value={0} color="green" />
        <StatCard label="Dangereux" value={0} color="orange" />
        <StatCard label="À Éliminer" value={0} color="red" />
      </div>

      <div className="card">
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Nom</th><th>Contact</th><th>Zone</th><th>Date Crédit</th><th>Échéance</th>
                <th>Montant Dû</th><th>Payé</th><th>Restant</th><th>Statut</th><th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {ambassadeurs.length === 0 && (
                <tr>
                  <td colSpan="10">
                    <div className="empty">Aucun ambassadeur</div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      <Modal open={modal} onClose={() => setModal(false)} title="Nouvel Ambassadeur">
        <div className="form-group">
          <label className="form-label">Nom du dépôt</label>
          <input className="form-input" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} />
        </div>
        <div className="form-group">
          <label className="form-label">Contact</label>
          <input className="form-input" value={form.contact} placeholder="+221 77 XXX XXXX" onChange={e => setForm({ ...form, contact: e.target.value })} />
        </div>
        <div className="form-group">
          <label className="form-label">Zone</label>
          <select className="form-select" value={form.zone} onChange={e => setForm({ ...form, zone: e.target.value })}>
            {ZONES.map(z => <option key={z}>{z}</option>)}
          </select>
        </div>
        <div className="form-group">
          <label className="form-label">Commercial responsable</label>
          <select className="form-select" value={form.commercialId} onChange={e => setForm({ ...form, commercialId: e.target.value })}>
            <option value="">-- Sélectionner --</option>
            {commercials.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
          </select>
        </div>
        <div className="form-group">
          <label className="form-label">Produit</label>
          <select className="form-select" value={form.productId} onChange={e => setForm({ ...form, productId: e.target.value })}>
            {PRODUCTS.map(p => <option key={p.id} value={p.id}>{p.name}</option>)}
          </select>
        </div>
        <div className="form-group">
          <label className="form-label">Quantité (sacs)</label>
          <input 
            className="form-input" 
            type="number" 
            value={form.quantite} 
            onChange={e => setForm({ 
              ...form, 
              quantite: e.target.value, 
              prixTotal: parseInt(e.target.value || 0) * (PRODUCTS.find(p => p.id === form.productId)?.price || 0) 
            })} 
          />
        </div>
        <div className="form-group">
          <label className="form-label">Montant crédit (FCFA)</label>
          <input className="form-input" type="number" value={form.prixTotal} onChange={e => setForm({ ...form, prixTotal: e.target.value })} />
        </div>
        <div className="modal-actions">
          <button className="btn-secondary" onClick={() => setModal(false)}>Annuler</button>
          <button className="btn-submit" onClick={handleAdd}>Créer</button>
        </div>
      </Modal>

      <Modal open={!!payModal} onClose={() => setPayModal(null)} title={`Paiement — ${payModal?.name || ""}`}>
        {payModal && (
          <>
            <div style={{ background: "var(--surface2)", borderRadius: 10, padding: 16, marginBottom: 20, fontSize: 14 }}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
                <span style={{ color: "var(--text3)" }}>Total dû</span>
                <strong style={{ fontFamily: "Space Mono" }}>{fullCFA(payModal.totalDû)}</strong>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
                <span style={{ color: "var(--text3)" }}>Déjà payé</span>
                <strong style={{ color: "var(--green)", fontFamily: "Space Mono" }}>{fullCFA(payModal.montantPayé)}</strong>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <span style={{ color: "var(--text3)" }}>Restant</span>
                <strong style={{ color: "var(--orange)", fontFamily: "Space Mono" }}>{fullCFA(payModal.totalDû - payModal.montantPayé)}</strong>
              </div>
            </div>
            <div className="form-group">
              <label className="form-label">Montant encaissé (FCFA)</label>
              <input className="form-input" type="number" value={payAmount} onChange={e => setPayAmount(e.target.value)} />
            </div>
            <div className="modal-actions">
              <button className="btn-secondary" onClick={() => setPayModal(null)}>Annuler</button>
              <button className="btn-submit" onClick={handlePay}>Confirmer Paiement</button>
            </div>
          </>
        )}
      </Modal>
    </div>
  );
}
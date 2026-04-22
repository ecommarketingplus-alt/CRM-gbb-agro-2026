import React, { useState } from "react";
import { StatCard } from "../../components/common/StatCard";
import { Modal } from "../../components/common/Modal";
import { Icon } from "../../components/common/Icon";
import { Badge } from "../../components/common/Badge";
import { ZONES } from "../../data/constants";

export function ProspectsPage({ currentUser }) {
  const [modal, setModal] = useState(false);
  const [form, setForm] = useState({ name: "", contact: "", source: "terrain", zone: ZONES[0] });
  
  // Prospects vides au départ
  const prospects = [];

  const handleAdd = () => {
    // À implémenter avec Firebase
    setModal(false);
    setForm({ name: "", contact: "", source: "terrain", zone: ZONES[0] });
  };

  const convertToClient = (prospect) => {
    // À implémenter avec Firebase
  };

  return (
    <div>
      <div className="row-between">
        <div>
          <div className="page-title">Prospects</div>
          <div className="page-sub">Pipeline de prospection</div>
        </div>
        <button className="add-btn" onClick={() => setModal(true)}>
          <Icon name="plus" size={16} />
          Nouveau Prospect
        </button>
      </div>

      <div className="grid-4" style={{ marginBottom: 24 }}>
        <StatCard label="Total Prospects" value={prospects.length} color="gold" />
        <StatCard label="Terrain" value={prospects.filter(p => p.source === "terrain").length} color="green" />
        <StatCard label="Ads" value={prospects.filter(p => p.source === "ads").length} color="blue" />
        <StatCard label="Convertis" value={prospects.filter(p => p.status === "converti").length} color="purple" />
      </div>

      <div className="card">
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Nom</th><th>Contact</th><th>Source</th><th>Zone</th><th>Date</th><th>Statut</th><th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {prospects.length === 0 && (
                <tr>
                  <td colSpan="7">
                    <div className="empty">Aucun prospect</div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      <Modal open={modal} onClose={() => setModal(false)} title="Nouveau Prospect">
        <div className="form-group">
          <label className="form-label">Nom</label>
          <input className="form-input" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} />
        </div>
        <div className="form-group">
          <label className="form-label">Contact</label>
          <input className="form-input" value={form.contact} onChange={e => setForm({ ...form, contact: e.target.value })} />
        </div>
        <div className="form-group">
          <label className="form-label">Source</label>
          <select className="form-select" value={form.source} onChange={e => setForm({ ...form, source: e.target.value })}>
            <option value="terrain">Terrain</option>
            <option value="ads">Publicité Ads</option>
          </select>
        </div>
        <div className="form-group">
          <label className="form-label">Zone</label>
          <select className="form-select" value={form.zone} onChange={e => setForm({ ...form, zone: e.target.value })}>
            {ZONES.map(z => <option key={z}>{z}</option>)}
          </select>
        </div>
        <div className="modal-actions">
          <button className="btn-secondary" onClick={() => setModal(false)}>Annuler</button>
          <button className="btn-submit" onClick={handleAdd}>Ajouter</button>
        </div>
      </Modal>
    </div>
  );
}
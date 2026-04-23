import React, { useState, useEffect } from "react";
import { StatCard } from "../../components/common/StatCard";
import { Modal } from "../../components/common/Modal";
import { Icon } from "../../components/common/Icon";
import { Badge } from "../../components/common/Badge";
import { ZONES } from "../../data/constants";
import { useProspects } from "../../hooks/useProspects";

export function ProspectsPage({ currentUser }) {
  const [modal, setModal] = useState(false);
  const [form, setForm] = useState({ name: "", contact: "", source: "terrain", zone: ZONES[0] });

  const { getAllProspects, addProspect, countBySource, countByStatus } = useProspects();
  const [prospects, setProspects] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [sourceCounts, setSourceCounts] = useState({ terrain: 0, ads: 0 });
  const [statusCounts, setStatusCounts] = useState({ en_cours: 0, converti: 0 });

  const loadData = async () => {
    try {
      setIsLoading(true);
      const [prospectsData, src, sts] = await Promise.all([
        getAllProspects(),
        countBySource(),
        countByStatus()
      ]);

      setProspects(prospectsData || []);
      setSourceCounts(src);
      setStatusCounts(sts);
    } catch (err) {
      console.error("Error loading prospects:", err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleAdd = async () => {
    try {
      const newProspect = {
        ...form,
        commercialId: currentUser?.id
      };
      await addProspect(newProspect);
      await loadData();
      setModal(false);
      setForm({ name: "", contact: "", source: "terrain", zone: ZONES[0] });
    } catch (error) {
      console.error("Error adding prospect:", error);
    }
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
        <StatCard label="Terrain" value={sourceCounts.terrain} color="green" />
        <StatCard label="Ads" value={sourceCounts.ads} color="blue" />
        <StatCard label="Convertis" value={statusCounts.converti} color="purple" />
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
              {prospects.map(p => (
                <tr key={p.id}>
                  <td style={{ fontWeight: 600, color: "var(--text)" }}>{p.name}</td>
                  <td style={{ fontFamily: "Space Mono", fontSize: 12 }}>
                    <Icon name="phone" size={12} /> {p.contact}
                  </td>
                  <td><span className={`badge ${p.source === "terrain" ? "badge-green" : "badge-blue"}`}>{p.source}</span></td>
                  <td><span className="badge badge-gray">{p.zone}</span></td>
                  <td style={{ fontFamily: "Space Mono", fontSize: 12 }}>{p.date || p.createdAt?.substring(0, 10) || "N/A"}</td>
                  <td>
                    <span className={`badge ${p.status === "converti" ? "badge-green" : "badge-orange"}`}>
                      {p.status === "converti" ? "Converti" : "En Cours"}
                    </span>
                  </td>
                  <td>
                    {p.status === "en_cours" && (
                      <button className="btn-secondary" style={{ padding: "5px 10px", fontSize: 12 }}>
                        <Icon name="arrow-right" size={13} />
                      </button>
                    )}
                  </td>
                </tr>
              ))}
              {prospects.length === 0 && (
                <tr>
                  <td colSpan="7">
                    <div className="empty">Aucun prospect</div>
                  </td>
                </tr>
              )}
            </tbody>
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
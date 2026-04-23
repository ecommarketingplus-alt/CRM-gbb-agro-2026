import React, { useState, useEffect } from "react";
import { StatCard } from "../../components/common/StatCard";
import { Modal } from "../../components/common/Modal";
import { Icon } from "../../components/common/Icon";
import { Badge } from "../../components/common/Badge";
import { ZONES } from "../../data/constants";
import { useZones } from "../../hooks/useZones";

export function CommercialZones({ currentUser }) {
  const [modal, setModal] = useState(false);
  const [form, setForm] = useState({ zone: ZONES[0], note: "" });

  const { getZonesByCommercial, addZoneVisitee } = useZones();
  const [commercialZones, setCommercialZones] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  const loadData = async () => {
    try {
      setIsLoading(true);
      const data = await getZonesByCommercial(currentUser?.id);
      setCommercialZones(data || []);
    } catch (err) {
      console.error("Error loading zones:", err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, [currentUser?.id]);

  const myZones = commercialZones;

  const handleAdd = async () => {
    try {
      const newZone = {
        ...form,
        commercialId: currentUser?.id
      };
      await addZoneVisitee(newZone);
      await loadData();
      setModal(false);
      setForm({ zone: ZONES[0], note: "" });
    } catch (error) {
      console.error("Error adding zone:", error);
    }
  };

  return (
    <div>
      <div className="row-between">
        <div>
          <div className="page-title">Mes Zones</div>
          <div className="page-sub">Zones prospectées sur le terrain</div>
        </div>
        <button className="add-btn" onClick={() => setModal(true)}>
          <Icon name="plus" size={16} />
          Ajouter Zone
        </button>
      </div>

      <div className="grid-2" style={{ marginBottom: 24 }}>
        <StatCard label="Zones Couvertes" value={[...new Set(myZones.map(z => z.zone))].length} color="blue" />
        <StatCard label="Visites Totales" value={myZones.length} color="green" />
      </div>

      <div className="card">
        <div className="table-wrap">
          <table>
            <thead>
              <tr><th>Zone</th><th>Date de visite</th><th>Note</th></tr>
            </thead>
            <tbody>
              {myZones.map(zone => (
                <tr key={zone.id}>
                  <td><span className="badge badge-blue">{zone.zone}</span></td>
                  <td style={{ fontFamily: "Space Mono", fontSize: 12 }}>{zone.date || zone.createdAt?.substring(0, 10) || "N/A"}</td>
                  <td>{zone.note || "-"}</td>
                </tr>
              ))}
              {myZones.length === 0 && (
                <tr>
                  <td colSpan="3">
                    <div className="empty">Aucune zone renseignée</div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      <Modal open={modal} onClose={() => setModal(false)} title="Nouvelle Zone Visitée">
        <div className="form-group">
          <label className="form-label">Zone</label>
          <select className="form-select" value={form.zone} onChange={e => setForm({ ...form, zone: e.target.value })}>
            {ZONES.map(z => <option key={z}>{z}</option>)}
          </select>
        </div>
        <div className="form-group">
          <label className="form-label">Note (optionnel)</label>
          <input 
            className="form-input" 
            value={form.note} 
            placeholder="Observation sur la zone..." 
            onChange={e => setForm({ ...form, note: e.target.value })} 
          />
        </div>
        <div className="modal-actions">
          <button className="btn-secondary" onClick={() => setModal(false)}>Annuler</button>
          <button className="btn-submit" onClick={handleAdd}>Enregistrer</button>
        </div>
      </Modal>
    </div>
  );
}
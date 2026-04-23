import React, { useState, useEffect } from "react";
import { StatCard } from "../../components/common/StatCard";
import { Modal } from "../../components/common/Modal";
import { Icon } from "../../components/common/Icon";
import { ZONES } from "../../data/constants";
import { db } from "../../config/firebase";
import { collection, addDoc, getDocs, updateDoc, doc, Timestamp } from "firebase/firestore";

export function ProspectsPage({ currentUser }) {
  const [modal, setModal] = useState(false);
  const [prospects, setProspects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState({ name: "", contact: "", source: "terrain", zone: ZONES[0] });

  // Charger les prospects
  const loadProspects = async () => {
    setLoading(true);
    try {
      const querySnapshot = await getDocs(collection(db, "prospects"));
      const data = [];
      querySnapshot.forEach((doc) => {
        data.push({ id: doc.id, ...doc.data() });
      });
      setProspects(data);
    } catch (error) {
      console.error("Erreur chargement prospects:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadProspects();
  }, []);

  // Ajouter un prospect
  const handleAdd = async () => {
    if (!form.name || !form.contact) {
      alert("Veuillez remplir tous les champs");
      return;
    }

    try {
      const newProspect = {
        ...form,
        commercialId: currentUser?.id || null,
        status: "en_cours",
        date: new Date().toISOString().split("T")[0],
        createdAt: Timestamp.now(),
        updatedAt: Timestamp.now()
      };
      await addDoc(collection(db, "prospects"), newProspect);
      await loadProspects();
      setModal(false);
      setForm({ name: "", contact: "", source: "terrain", zone: ZONES[0] });
    } catch (error) {
      console.error("Erreur ajout prospect:", error);
      alert("Erreur lors de l'ajout");
    }
  };

  // Convertir en client
  const convertToClient = async (prospect) => {
    try {
      await updateDoc(doc(db, "prospects", prospect.id), {
        status: "converti",
        convertedAt: Timestamp.now()
      });
      
      const newClient = {
        name: prospect.name,
        contact: prospect.contact,
        type: "grossiste_cash",
        zone: prospect.zone,
        commercialId: prospect.commercialId,
        prospectId: prospect.id,
        createdAt: Timestamp.now()
      };
      await addDoc(collection(db, "clients"), newClient);
      await loadProspects();
    } catch (error) {
      console.error("Erreur conversion:", error);
    }
  };

  // Calculs pour les statistiques
  const sourceCounts = {
    terrain: prospects.filter(p => p.source === "terrain").length,
    ads: prospects.filter(p => p.source === "ads").length
  };
  const statusCounts = {
    converti: prospects.filter(p => p.status === "converti").length,
    en_cours: prospects.filter(p => p.status === "en_cours").length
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
              {loading ? (
                <tr><td colSpan="7"><div className="empty">Chargement...</div></td></tr>
              ) : prospects.length === 0 ? (
                <tr><td colSpan="7"><div className="empty">Aucun prospect</div></td></tr>
              ) : (
                prospects.map(p => (
                  <tr key={p.id}>
                    <td style={{ fontWeight: 600, color: "var(--text)" }}>{p.name}</td>
                    <td style={{ fontFamily: "Space Mono", fontSize: 12 }}>
                      <Icon name="phone" size={12} /> {p.contact}
                    </td>
                    <td><span className={`badge ${p.source === "terrain" ? "badge-green" : "badge-blue"}`}>{p.source}</span></td>
                    <td><span className="badge badge-gray">{p.zone}</span></td>
                    <td style={{ fontFamily: "Space Mono", fontSize: 12 }}>{p.date || "N/A"}</td>
                    <td>
                      <span className={`badge ${p.status === "converti" ? "badge-green" : "badge-orange"}`}>
                        {p.status === "converti" ? "Converti" : "En Cours"}
                      </span>
                    </td>
                    <td>
                      {p.status === "en_cours" && (
                        <button 
                          className="btn-secondary" 
                          style={{ padding: "5px 10px", fontSize: 12 }}
                          onClick={() => convertToClient(p)}
                        >
                          → Client
                        </button>
                      )}
                    </td>
                  </tr>
                ))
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
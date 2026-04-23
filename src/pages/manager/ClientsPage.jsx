import React, { useState, useEffect } from "react";
import { StatCard } from "../../components/common/StatCard";
import { Modal } from "../../components/common/Modal";
import { Icon } from "../../components/common/Icon";
import { ZONES } from "../../data/constants";
import { db } from "../../config/firebase";
import { collection, addDoc, getDocs, deleteDoc, doc, Timestamp } from "firebase/firestore";

export function ClientsPage({ currentUser }) {
  const [modal, setModal] = useState(false);
  const [search, setSearch] = useState("");
  const [clients, setClients] = useState([]);
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState({ name: "", contact: "", type: "grossiste_cash", zone: ZONES[0] });

  // Charger les clients
  const loadClients = async () => {
    setLoading(true);
    try {
      const querySnapshot = await getDocs(collection(db, "clients"));
      const data = [];
      querySnapshot.forEach((doc) => {
        data.push({ id: doc.id, ...doc.data() });
      });
      setClients(data);
    } catch (error) {
      console.error("Erreur chargement clients:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadClients();
  }, []);

  // Ajouter un client
  const handleAdd = async () => {
    if (!form.name || !form.contact) {
      alert("Veuillez remplir tous les champs");
      return;
    }

    try {
      const newClient = {
        ...form,
        commercialId: currentUser?.role === "commercial" ? currentUser.id : null,
        createdAt: Timestamp.now(),
        updatedAt: Timestamp.now()
      };
      await addDoc(collection(db, "clients"), newClient);
      await loadClients();
      setModal(false);
      setForm({ name: "", contact: "", type: "grossiste_cash", zone: ZONES[0] });
    } catch (error) {
      console.error("Erreur ajout client:", error);
      alert("Erreur lors de l'ajout: " + error.message);
    }
  };

  // Filtrer les clients
  const filtered = clients.filter(c =>
    c.name?.toLowerCase().includes(search.toLowerCase()) ||
    c.contact?.includes(search)
  );

  // Compter par type
  const counts = {
    grossiste_cash: clients.filter(c => c.type === "grossiste_cash").length,
    particulier: clients.filter(c => c.type === "particulier").length
  };

  return (
    <div>
      <div className="row-between">
        <div>
          <div className="page-title">Clients Cash</div>
          <div className="page-sub">Grossistes et particuliers — achat au comptant</div>
        </div>
        <button className="add-btn" onClick={() => setModal(true)}>
          <Icon name="plus" size={16} />
          Nouveau Client
        </button>
      </div>

      <div className="grid-3" style={{ marginBottom: 20 }}>
        <StatCard label="Total Clients" value={clients.length} color="gold" />
        <StatCard label="Grossistes Cash" value={counts.grossiste_cash} color="blue" />
        <StatCard label="Particuliers" value={counts.particulier} color="purple" />
      </div>

      <div className="card">
        <div style={{ marginBottom: 16 }}>
          <input 
            className="form-input" 
            placeholder="Rechercher un client..." 
            value={search} 
            onChange={e => setSearch(e.target.value)} 
            style={{ maxWidth: 320 }} 
          />
        </div>
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Nom</th><th>Contact</th><th>Type</th><th>Zone</th><th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr><td colSpan="5"><div className="empty">Chargement...</div></td></tr>
              ) : filtered.length === 0 ? (
                <tr><td colSpan="5"><div className="empty">Aucun client trouvé</div></td></tr>
              ) : (
                filtered.map(cl => (
                  <tr key={cl.id}>
                    <td style={{ fontWeight: 600, color: "var(--text)" }}>{cl.name}</td>
                    <td style={{ fontFamily: "Space Mono", fontSize: 12 }}>
                      <Icon name="phone" size={12} /> {cl.contact}
                    </td>
                    <td>
                      <span className={`badge ${cl.type === "grossiste_cash" ? "badge-blue" : "badge-purple"}`}>
                        {cl.type === "grossiste_cash" ? "Grossiste" : "Particulier"}
                      </span>
                    </td>
                    <td><span className="badge badge-gray">{cl.zone}</span></td>
                    <td>
                      <button className="btn-secondary" style={{ padding: "5px 10px", fontSize: 12 }}>
                        <Icon name="eye" size={13} />
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      <Modal open={modal} onClose={() => setModal(false)} title="Nouveau Client">
        <div className="form-group">
          <label className="form-label">Nom</label>
          <input className="form-input" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} />
        </div>
        <div className="form-group">
          <label className="form-label">Contact</label>
          <input className="form-input" value={form.contact} placeholder="+225 77 XXX XXXX" onChange={e => setForm({ ...form, contact: e.target.value })} />
        </div>
        <div className="form-group">
          <label className="form-label">Type</label>
          <select className="form-select" value={form.type} onChange={e => setForm({ ...form, type: e.target.value })}>
            <option value="grossiste_cash">Grossiste Cash</option>
            <option value="particulier">Particulier</option>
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
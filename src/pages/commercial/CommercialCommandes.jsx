import React, { useState, useEffect } from "react";
import { StatCard } from "../../components/common/StatCard";
import { Modal } from "../../components/common/Modal";
import { Icon } from "../../components/common/Icon";
import { Badge } from "../../components/common/Badge";
import { PRODUCTS } from "../../data/constants";
import { formatCFA } from "../../utils/formats";
import { useCommandes } from "../../hooks/useCommandes";
import { useClients } from "../../hooks/useClients";
import { useAmbassadeurs } from "../../hooks/useAmbassadeurs";

export function CommercialCommandes({ currentUser }) {
  const [modal, setModal] = useState(false);
  const [form, setForm] = useState({ clientId: "", clientType: "client", productId: "p1", quantite: 1, source: "terrain" });

  const { getAllCommandes, addCommande, marquerLivree } = useCommandes();
  const { getClientsByCommercial } = useClients();
  const { getAmbassadeursByCommercial } = useAmbassadeurs();

  const [commandes, setCommandes] = useState([]);
  const [clients, setClients] = useState([]);
  const [ambassadeurs, setAmbassadeurs] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  const loadData = async () => {
    try {
      setIsLoading(true);
      const [commandesData, clientsData, ambassadeursData] = await Promise.all([
        getAllCommandes(),
        getClientsByCommercial(currentUser?.id),
        getAmbassadeursByCommercial(currentUser?.id)
      ]);

      // Filtrer les commandes pour ce commercial
      const myCommandes = (commandesData || []).filter(c => c.commercialId === currentUser?.id);
      setCommandes(myCommandes);
      setClients(clientsData || []);
      setAmbassadeurs(ambassadeursData || []);
    } catch (err) {
      console.error("Error loading data:", err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, [currentUser?.id]);

  const handleAdd = async () => {
    try {
      const product = PRODUCTS.find(p => p.id === form.productId);
      const montant = (product?.price || 0) * parseInt(form.quantite || 0);

      const newCommande = {
        clientId: form.clientId,
        clientType: form.clientType,
        productId: form.productId,
        quantite: parseInt(form.quantite),
        montant,
        source: form.source,
        commercialId: currentUser?.id,
        status: "en_attente"
      };

      await addCommande(newCommande);
      await loadData();
      setModal(false);
      setForm({ clientId: "", clientType: "client", productId: "p1", quantite: 1, source: "terrain" });
    } catch (error) {
      console.error("Error adding commande:", error);
    }
  };

  const deliver = async (id) => {
    try {
      await marquerLivree(id);
      await loadData();
    } catch (error) {
      console.error("Error marking as delivered:", error);
    }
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
              {commandes.map(c => {
                const prod = PRODUCTS.find(p => p.id === c.productId);
                const clientName = getClientName(c.clientId, c.clientType);
                return (
                  <tr key={c.id}>
                    <td style={{ fontFamily: "Space Mono", fontSize: 12 }}>{c.createdAt?.substring(0, 10) || "N/A"}</td>
                    <td>{clientName}</td>
                    <td>{prod?.name || "Produit inconnu"}</td>
                    <td style={{ textAlign: "center" }}>{c.quantite}</td>
                    <td style={{ fontFamily: "Space Mono", fontWeight: 600, color: "var(--gold)" }}>{formatCFA(c.montant || 0)}</td>
                    <td><span className="badge badge-gray">{c.source}</span></td>
                    <td>
                      <span className={`badge ${c.status === "livrée" ? "badge-green" : "badge-orange"}`}>
                        {c.status === "livrée" ? "Livrée" : "En Attente"}
                      </span>
                    </td>
                    <td>
                      {c.status === "en_attente" && (
                        <button className="btn-secondary" onClick={() => deliver(c.id)} style={{ padding: "5px 10px", fontSize: 12 }}>
                          <Icon name="check" size={13} />
                        </button>
                      )}
                    </td>
                  </tr>
                );
              })}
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
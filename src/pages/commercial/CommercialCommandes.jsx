import React, { useState, useEffect } from "react";
import { StatCard } from "../../components/common/StatCard";
import { Modal } from "../../components/common/Modal";
import { Icon } from "../../components/common/Icon";
import { PRODUCTS } from "../../data/constants";
import { formatCFA } from "../../utils/formats";
import { db } from "../../config/firebase";
import { collection, addDoc, getDocs, updateDoc, doc, query, where, Timestamp } from "firebase/firestore";

export function CommercialCommandes({ currentUser }) {
  const [modal, setModal] = useState(false);
  const [loading, setLoading] = useState(true);
  const [commandes, setCommandes] = useState([]);
  const [clients, setClients] = useState([]);
  const [ambassadeurs, setAmbassadeurs] = useState([]);
  const [form, setForm] = useState({ 
    clientId: "", 
    clientType: "client", 
    productId: "p1", 
    quantite: 1, 
    source: "terrain" 
  });

  // Constantes de statut
  const STATUS_LIVREE = "livrée";
  const STATUS_ATTENTE = "en_attente";

  // Formatage des dates
  const formatDate = (timestamp) => {
    if (!timestamp) return "—";
    if (timestamp?.toDate && typeof timestamp.toDate === "function") {
      return timestamp.toDate().toISOString().split("T")[0];
    }
    if (typeof timestamp === "string") {
      return timestamp.substring(0, 10);
    }
    return "—";
  };

  // Charger les commandes du commercial
  const loadCommandes = async () => {
    if (!currentUser?.id) return;
    
    setLoading(true);
    try {
      const q = query(collection(db, "commandes"), where("commercialId", "==", currentUser.id));
      const querySnapshot = await getDocs(q);
      const data = [];
      querySnapshot.forEach((doc) => {
        data.push({ id: doc.id, ...doc.data() });
      });
      setCommandes(data);
    } catch (error) {
      console.error("Erreur chargement commandes:", error);
    } finally {
      setLoading(false);
    }
  };

  // Charger les clients du commercial
  const loadClients = async () => {
    if (!currentUser?.id) return;
    
    try {
      const q = query(collection(db, "clients"), where("commercialId", "==", currentUser.id));
      const querySnapshot = await getDocs(q);
      const data = [];
      querySnapshot.forEach((doc) => {
        data.push({ id: doc.id, ...doc.data() });
      });
      setClients(data);
    } catch (error) {
      console.error("Erreur chargement clients:", error);
    }
  };

  // Charger les ambassadeurs du commercial
  const loadAmbassadeurs = async () => {
    if (!currentUser?.id) return;
    
    try {
      const q = query(collection(db, "ambassadeurs"), where("commercialId", "==", currentUser.id));
      const querySnapshot = await getDocs(q);
      const data = [];
      querySnapshot.forEach((doc) => {
        data.push({ id: doc.id, ...doc.data() });
      });
      setAmbassadeurs(data);
    } catch (error) {
      console.error("Erreur chargement ambassadeurs:", error);
    }
  };

  useEffect(() => {
    loadCommandes();
    loadClients();
    loadAmbassadeurs();
  }, [currentUser?.id]);

  // Ajouter une commande
  const handleAdd = async () => {
    if (!form.clientId || !form.productId || !form.quantite) {
      alert("Veuillez remplir tous les champs");
      return;
    }

    const product = PRODUCTS.find(p => p.id === form.productId);
    const montant = (product?.price || 0) * parseInt(form.quantite);

    try {
      const newCommande = {
        clientId: form.clientId,
        clientType: form.clientType,
        productId: form.productId,
        quantite: parseInt(form.quantite),
        montant: montant,
        source: form.source,
        commercialId: currentUser.id,
        status: STATUS_ATTENTE,
        date: new Date().toISOString().split("T")[0],
        createdAt: Timestamp.now(),
        updatedAt: Timestamp.now()
      };
      await addDoc(collection(db, "commandes"), newCommande);
      await loadCommandes();
      setModal(false);
      setForm({ clientId: "", clientType: "client", productId: "p1", quantite: 1, source: "terrain" });
      alert("Commande ajoutée avec succès !");
    } catch (error) {
      console.error("Erreur ajout commande:", error);
      alert("Erreur: " + error.message);
    }
  };

  // Marquer une commande comme livrée
  const deliver = async (id) => {
    try {
      await updateDoc(doc(db, "commandes", id), {
        status: STATUS_LIVREE,
        updatedAt: Timestamp.now()
      });
      await loadCommandes();
      alert("Commande marquée comme livrée !");
    } catch (error) {
      console.error("Erreur livraison:", error);
      alert("Erreur: " + error.message);
    }
  };

  // Récupérer le nom du client
  const getClientName = (clientId, clientType) => {
    if (clientType === "ambassadeur") {
      const amb = ambassadeurs.find(a => a.id === clientId);
      return amb?.name || clientId;
    }
    const client = clients.find(c => c.id === clientId);
    return client?.name || clientId;
  };

  // Statistiques
  const commandesLivrees = commandes.filter(c => c.status === STATUS_LIVREE);
  const commandesEnAttente = commandes.filter(c => c.status === STATUS_ATTENTE);
  const totalCA = commandesLivrees.reduce((s, c) => s + (c.montant || 0), 0);

  return (
    <div>
      <div className="row-between">
        <div>
          <div className="page-title">Mes Commandes</div>
          <div className="page-sub">Suivi de mes ventes et livraisons</div>
        </div>
        <button className="add-btn" onClick={() => setModal(true)}>
          <Icon name="plus" size={16} />
          Nouvelle Commande
        </button>
      </div>

      {/* Statistiques */}
      <div className="grid-4" style={{ marginBottom: 24 }}>
        <StatCard label="Total Commandes" value={commandes.length} color="gold" />
        <StatCard label="Livrées" value={commandesLivrees.length} color="green" />
        <StatCard label="En Attente" value={commandesEnAttente.length} color="orange" />
        <StatCard label="CA Total" value={formatCFA(totalCA)} color="blue" />
      </div>

      {/* Tableau des commandes */}
      <div className="card">
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Date</th>
                <th>Client</th>
                <th>Type</th>
                <th>Produit</th>
                <th>Qté</th>
                <th>Montant</th>
                <th>Source</th>
                <th>Statut</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr><td colSpan="9"><div className="empty">Chargement...</div></td></tr>
              ) : commandes.length === 0 ? (
                <tr><td colSpan="9">
                  <div className="empty">
                    Aucune commande
                    <div style={{ fontSize: 12, marginTop: 8 }}>
                      Cliquez sur "Nouvelle Commande" pour ajouter votre première vente
                    </div>
                  </div>
                </td>
              </tr>
              ) : (
                [...commandes].reverse().map(c => {
                  const product = PRODUCTS.find(p => p.id === c.productId);
                  return (
                    <tr key={c.id}>
                      <td style={{ fontSize: 12, color: "var(--text3)" }}>{c.date || formatDate(c.createdAt)}</td>
                      <td style={{ fontWeight: 600, color: "var(--text)" }}>
                        {getClientName(c.clientId, c.clientType)}
                      </td>
                      <td>
                        <span className={`badge ${c.clientType === "ambassadeur" ? "badge-gold" : "badge-blue"}`}>
                          {c.clientType === "ambassadeur" ? "Ambassadeur" : "Client"}
                        </span>
                      </td>
                      <td>{product?.name || c.productId}</td>
                      <td style={{ fontFamily: "Space Mono" }}>{c.quantite}</td>
                      <td style={{ fontFamily: "Space Mono", color: "var(--gold)" }}>{formatCFA(c.montant)}</td>
                      <td>
                        <span className={`badge ${c.source === "terrain" ? "badge-green" : "badge-blue"}`}>
                          {c.source === "terrain" ? "🦶 Terrain" : "📱 Ads"}
                        </span>
                      </td>
                      <td>
                        <span className={`badge ${c.status === STATUS_LIVREE ? "badge-green" : "badge-orange"}`}>
                          {c.status === STATUS_LIVREE ? "✓ Livrée" : "⏳ En attente"}
                        </span>
                      </td>
                      <td>
                        {c.status === STATUS_ATTENTE && (
                          <button 
                            className="btn-secondary" 
                            onClick={() => deliver(c.id)}
                            style={{ padding: "5px 10px", fontSize: 12 }}
                          >
                            <Icon name="check" size={13} />
                            Livrer
                          </button>
                        )}
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal d'ajout - Version simplifiée */}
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
          <label className="form-label">Client</label>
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
          <input 
            className="form-input" 
            type="number" 
            min="1" 
            value={form.quantite} 
            onChange={e => setForm({ ...form, quantite: e.target.value })} 
          />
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
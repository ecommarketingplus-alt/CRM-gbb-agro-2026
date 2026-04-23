import React, { useState, useEffect } from "react";
import { StatCard } from "../../components/common/StatCard";
import { Modal } from "../../components/common/Modal";
import { Icon } from "../../components/common/Icon";
import { PRODUCTS, ZONES } from "../../data/constants";
import { formatCFA, fullCFA } from "../../utils/formats";
import { db } from "../../config/firebase";
import { collection, addDoc, getDocs, updateDoc, doc, Timestamp } from "firebase/firestore";

export function AmbassadeursPage() {
  const [modal, setModal] = useState(false);
  const [payModal, setPayModal] = useState(null);
  const [payAmount, setPayAmount] = useState(0);
  const [ambassadeurs, setAmbassadeurs] = useState([]);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState({ 
    name: "", contact: "", zone: ZONES[0], commercialId: "", 
    productId: "p1", quantite: 100, prixTotal: 1800000 
  });

  const loadAmbassadeurs = async () => {
    setLoading(true);
    try {
      const querySnapshot = await getDocs(collection(db, "ambassadeurs"));
      const data = [];
      querySnapshot.forEach((docItem) => {
        data.push({ id: docItem.id, ...docItem.data() });
      });
      setAmbassadeurs(data);
    } catch (error) {
      console.error("Erreur:", error);
      setAmbassadeurs([]);
    } finally {
      setLoading(false);
    }
  };

  const loadUsers = async () => {
    try {
      const querySnapshot = await getDocs(collection(db, "users"));
      const data = [];
      querySnapshot.forEach((docItem) => {
        data.push({ id: docItem.id, ...docItem.data() });
      });
      setUsers(data);
    } catch (error) {
      console.error("Erreur chargement users:", error);
    }
  };

  useEffect(() => {
    loadAmbassadeurs();
    loadUsers();
  }, []);

  const handleAdd = async () => {
    if (!form.name || !form.contact) {
      alert("Veuillez remplir tous les champs");
      return;
    }

    try {
      const newAmbassadeur = {
        name: form.name,
        contact: form.contact,
        zone: form.zone,
        commercialId: form.commercialId || null,
        productId: form.productId,
        quantite: parseInt(form.quantite) || 0,
        totalDu: parseInt(form.prixTotal) || 0,
        montantPaye: 0,
        creditDate: new Date().toISOString().split("T")[0],
        status: "actif",
        createdAt: Timestamp.now(),
        updatedAt: Timestamp.now()
      };

      await addDoc(collection(db, "ambassadeurs"), newAmbassadeur);
      await loadAmbassadeurs();

      setModal(false);
      setForm({ 
        name: "", contact: "", zone: ZONES[0], commercialId: "", 
        productId: "p1", quantite: 100, prixTotal: 1800000 
      });

      alert("Ambassadeur ajouté !");
    } catch (error) {
      console.error("Erreur:", error);
      alert("Erreur: " + error.message);
    }
  };

  const handlePay = async () => {
    if (!payModal) return;
    
    const montant = parseInt(payAmount);
    if (isNaN(montant) || montant <= 0) {
      alert("Montant invalide");
      return;
    }

    try {
      const ambassadeurRef = doc(db, "ambassadeurs", payModal.id);
      const nouveauPaye = (payModal.montantPaye || 0) + montant;
      const restant = (payModal.totalDu || 0) - nouveauPaye;
      
      let status = "actif";
      if (restant <= 0) {
        status = "bon";
      } else if (restant < 50000) {
        status = "actif";
      } else if (restant < 200000) {
        status = "dangereux";
      } else {
        status = "a_eliminer";
      }

      await updateDoc(ambassadeurRef, {
        montantPaye: nouveauPaye,
        status: status,
        updatedAt: Timestamp.now()
      });
      
      await loadAmbassadeurs();
      setPayModal(null);
      setPayAmount(0);

      alert("Paiement enregistré !");
    } catch (error) {
      console.error("Erreur:", error);
      alert("Erreur lors du paiement");
    }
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
        <StatCard label="Actifs" value={ambassadeurs.filter(a => a.status === "actif" || a.status === "bon").length} color="green" />
        <StatCard label="Dangereux" value={ambassadeurs.filter(a => a.status === "dangereux").length} color="orange" />
        <StatCard label="À Éliminer" value={ambassadeurs.filter(a => a.status === "a_eliminer").length} color="red" />
      </div>

      <div className="card">
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Nom</th><th>Contact</th><th>Zone</th><th>Date Crédit</th>
                <th>Montant Dû</th><th>Payé</th><th>Restant</th><th>Statut</th><th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr><td colSpan="9"><div className="empty">Chargement...</div></td></tr>
              ) : ambassadeurs.length === 0 ? (
                <tr><td colSpan="9">
                  <div className="empty">
                    Aucun ambassadeur
                  </div>
                </td></tr>
              ) : (
                ambassadeurs.map(a => {
                  const restant = (a.totalDu || 0) - (a.montantPaye || 0);
                  return (
                    <tr key={a.id}>
                      <td style={{ fontWeight: 600 }}>{a.name}</td>
                      <td>{a.contact}</td>
                      <td><span className="badge badge-gray">{a.zone}</span></td>
                      <td>{a.creditDate}</td>
                      <td>{formatCFA(a.totalDu || 0)}</td>
                      <td>{formatCFA(a.montantPaye || 0)}</td>
                      <td style={{ color: restant > 0 ? "var(--orange)" : "var(--green)" }}>
                        {formatCFA(restant)}
                      </td>
                      <td>
                        <span className={`badge ${a.status === "actif" ? "badge-gold" : "badge-blue"}`}>
                          {a.status}
                        </span>
                      </td>
                      <td>
                        {restant > 0 && (
                          <button
                            className="btn-secondary"
                            style={{ padding: "5px 10px" }}
                            onClick={() => { setPayModal(a); setPayAmount(restant); }}
                          >
                            Paiement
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

      <Modal open={modal} onClose={() => setModal(false)} title="Nouvel Ambassadeur">
        <div className="form-group">
          <label className="form-label">Nom du dépôt</label>
          <input className="form-input" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} />
        </div>

        <div className="form-group">
          <label className="form-label">Contact</label>
          <input className="form-input" value={form.contact} onChange={e => setForm({ ...form, contact: e.target.value })} />
        </div>

        <div className="form-group">
          <label className="form-label">Zone</label>
          <select className="form-select" value={form.zone} onChange={e => setForm({ ...form, zone: e.target.value })}>
            {ZONES.map(z => <option key={z}>{z}</option>)}
          </select>
        </div>

        <div className="form-group">
          <label className="form-label">Commercial</label>
          <select className="form-select" value={form.commercialId} onChange={e => setForm({ ...form, commercialId: e.target.value })}>
            <option value="">-- Sélectionner --</option>
            {commercials.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
          </select>
        </div>

        <div className="form-group">
          <label className="form-label">Produit</label>
          <select className="form-select" value={form.productId} onChange={e => {
            const product = PRODUCTS.find(p => p.id === e.target.value);
            setForm({ 
              ...form, 
              productId: e.target.value,
              prixTotal: form.quantite * (product?.price || 0)
            });
          }}>
            {PRODUCTS.map(p => <option key={p.id} value={p.id}>{p.name}</option>)}
          </select>
        </div>

        <div className="form-group">
          <label className="form-label">Quantité</label>
          <input
            className="form-input"
            type="number"
            value={form.quantite}
            onChange={e => {
              const qte = parseInt(e.target.value) || 0;
              const product = PRODUCTS.find(p => p.id === form.productId);
              setForm({ 
                ...form, 
                quantite: qte,
                prixTotal: qte * (product?.price || 0)
              });
            }}
          />
        </div>

        <div className="form-group">
          <label className="form-label">Montant crédit (FCFA)</label>
          <input className="form-input" type="number" value={form.prixTotal} onChange={e => setForm({ ...form, prixTotal: parseInt(e.target.value) || 0 })} />
        </div>

        <div className="modal-actions">
          <button className="btn-secondary" onClick={() => setModal(false)}>Annuler</button>
          <button className="btn-submit" onClick={handleAdd}>Créer</button>
        </div>
      </Modal>

      <Modal open={!!payModal} onClose={() => setPayModal(null)} title="Enregistrer un paiement">
        {payModal && (
          <>
            <div style={{ background: "var(--surface2)", borderRadius: 10, padding: 16, marginBottom: 20 }}>
              <div><strong>{payModal.name}</strong></div>
              <div>Total dû: {fullCFA(payModal.totalDu || 0)}</div>
              <div>Déjà payé: {fullCFA(payModal.montantPaye || 0)}</div>
              <div>Restant: {fullCFA((payModal.totalDu || 0) - (payModal.montantPaye || 0))}</div>
            </div>

            <div className="form-group">
              <label className="form-label">Montant à encaisser (FCFA)</label>
              <input
                className="form-input"
                type="number"
                value={payAmount}
                onChange={e => setPayAmount(parseInt(e.target.value) || 0)}
              />
            </div>

            <div className="modal-actions">
              <button className="btn-secondary" onClick={() => setPayModal(null)}>Annuler</button>
              <button className="btn-submit" onClick={handlePay}>Confirmer</button>
            </div>
          </>
        )}
      </Modal>
    </div>
  );
}
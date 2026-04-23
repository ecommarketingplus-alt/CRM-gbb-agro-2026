import React, { useEffect, useState } from "react";
import { StatCard } from "../../components/common/StatCard";
import { Icon } from "../../components/common/Icon";
import { formatCFA } from "../../utils/formats";
import { db } from "../../config/firebase";
import { collection, getDocs } from "firebase/firestore";

export function FinancesPage() {
  const [commandes, setCommandes] = useState([]);
  const [ambassadeurs, setAmbassadeurs] = useState([]);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const cmdSnap = await getDocs(collection(db, "commandes"));
      const ambSnap = await getDocs(collection(db, "ambassadeurs"));

      const cmdData = [];
      cmdSnap.forEach(doc => cmdData.push({ id: doc.id, ...doc.data() }));

      const ambData = [];
      ambSnap.forEach(doc => ambData.push({ id: doc.id, ...doc.data() }));

      setCommandes(cmdData);
      setAmbassadeurs(ambData);
    } catch (error) {
      console.error(error);
    }
  };

  const currentMonth = new Date().toISOString().slice(0, 7);

  const totalCA = commandes
    .filter(c => c.status === "livree")
    .reduce((s, c) => s + (c.montant || 0), 0);

  const caMonth = commandes
    .filter(c => c.status === "livree" && (c.date || "").slice(0, 7) === currentMonth)
    .reduce((s, c) => s + (c.montant || 0), 0);

  const enCredit = ambassadeurs.reduce(
    (s, a) => s + ((a.totalDu || 0) - (a.montantPaye || 0)),
    0
  );

  const creditTotal = ambassadeurs.reduce(
    (s, a) => s + (a.totalDu || 0),
    0
  );

  const creditRecouv = ambassadeurs.reduce(
    (s, a) => s + (a.montantPaye || 0),
    0
  );

  const enAttenteMontant = commandes
    .filter(c => c.status === "en_attente")
    .reduce((s, c) => s + (c.montant || 0), 0);

  return (
    <div>
      <div className="page-title">Finances</div>
      <div className="page-sub">Vue financière complète</div>

      <div className="grid-4" style={{ marginBottom: 24 }}>
        <StatCard label="CA Total" value={formatCFA(totalCA)} sub="toutes livraisons" color="gold" icon="wallet" />
        <StatCard label="CA Ce Mois" value={formatCFA(caMonth)} color="green" />
        <StatCard label="CA Cette Semaine" value={formatCFA(0)} color="blue" />
        <StatCard label="Créances (non recouvrées)" value={formatCFA(enCredit)} sub="ambassadeurs" color="red" />
      </div>

      <div className="grid-3" style={{ marginBottom: 24 }}>
        <div className="card">
          <div className="card-title">Commandes Livrées</div>
          <div style={{ fontSize: 32, fontWeight: 800, fontFamily: "Space Mono", color: "var(--green)" }}>
            {formatCFA(totalCA)}
          </div>
          <div style={{ fontSize: 12, color: "var(--text3)", marginTop: 4 }}>
            {commandes.filter(c => c.status === "livree").length} commandes
          </div>
        </div>
        <div className="card">
          <div className="card-title">Commandes En Attente</div>
          <div style={{ fontSize: 32, fontWeight: 800, fontFamily: "Space Mono", color: "var(--orange)" }}>
            {formatCFA(enAttenteMontant)}
          </div>
          <div style={{ fontSize: 12, color: "var(--text3)", marginTop: 4 }}>
            {commandes.filter(c => c.status === "en_attente").length} commandes
          </div>
        </div>
        <div className="card">
          <div className="card-title">Crédit Total Octroyé</div>
          <div style={{ fontSize: 32, fontWeight: 800, fontFamily: "Space Mono", color: "var(--blue)" }}>
            {formatCFA(creditTotal)}
          </div>
          <div style={{ fontSize: 12, color: "var(--text3)", marginTop: 4 }}>
            Recouvré: {formatCFA(creditRecouv)}
          </div>
          <div className="progress-bar">
            <div
              className="progress-fill"
              style={{
                width: `${creditTotal > 0 ? (creditRecouv / creditTotal) * 100 : 0}%`,
                background: "var(--blue)"
              }}
            />
          </div>
        </div>
      </div>

      <div className="card">
        <div className="section-title">Détail Crédit Ambassadeurs</div>
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Ambassadeur</th><th>Crédit Accordé</th><th>Montant Payé</th>
                <th>Restant</th><th>% Recouvré</th><th>Échéance</th>
              </tr>
            </thead>
            <tbody>
              {ambassadeurs.length === 0 && (
                <tr>
                  <td colSpan="6">
                    <div className="empty">Aucun ambassadeur</div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
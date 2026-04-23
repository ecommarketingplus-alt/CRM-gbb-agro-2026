import React, { useEffect, useState } from "react";
import { StatCard } from "../../components/common/StatCard";
import { ProgressRing } from "../../components/common/ProgressRing";
import { Icon } from "../../components/common/Icon";
import { PRODUCTS } from "../../data/constants";
import { formatCFA } from "../../utils/formats";
import { useCommandes } from "../../hooks/useCommandes";
import { useProspects } from "../../hooks/useProspects";
import { useClients } from "../../hooks/useClients";
import { useAmbassadeurs } from "../../hooks/useAmbassadeurs";
import { useZones } from "../../hooks/useZones";

export function CommercialProspects({ currentUser }) {
  const OBJECTIF = 100000000;

  const { getAllCommandes } = useCommandes();
  const { getProspectsByCommercial } = useProspects();
  const { getClientsByCommercial } = useClients();
  const { getAmbassadeursByCommercial } = useAmbassadeurs();
  const { getZonesByCommercial } = useZones();

  const [commandes, setCommandes] = useState([]);
  const [prospects, setProspects] = useState([]);
  const [clients, setClients] = useState([]);
  const [ambassadeurs, setAmbassadeurs] = useState([]);
  const [commercialZones, setCommercialZones] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  const loadData = async () => {
    try {
      setIsLoading(true);
      const [commandesData, prospectsData, clientsData, ambassadeursData, zonesData] = await Promise.all([
        getAllCommandes(),
        getProspectsByCommercial(currentUser?.id),
        getClientsByCommercial(currentUser?.id),
        getAmbassadeursByCommercial(currentUser?.id),
        getZonesByCommercial(currentUser?.id)
      ]);

      // Filtrer les commandes pour ce commercial
      const myCommandes = (commandesData || []).filter(c => c.commercialId === currentUser?.id);
      setCommandes(myCommandes);
      setProspects(prospectsData || []);
      setClients(clientsData || []);
      setAmbassadeurs(ambassadeursData || []);
      setCommercialZones(zonesData || []);
    } catch (err) {
      console.error("Error loading data:", err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, [currentUser?.id]);

  const myCommandes = commandes.filter(c => c.status === "livrée");
  const myCA = myCommandes.reduce((s, c) => s + c.montant, 0);
  const myCAWeek = 0;
  const myCAMonth = 0;
  const myProspects = prospects;
  const myProspectsWeek = 0;
  const myClients = clients;
  const myAmbs = ambassadeurs;
  const myZones = [...new Set((commercialZones || []).map(z => z.zone))];

  const pctObjectif = Math.min((myCA / OBJECTIF) * 100, 100);

  return (
    <div>
      <div className="page-title">Mon Dashboard</div>
      <div className="page-sub">Bonjour {currentUser?.name} 👋</div>

      {/* Objectif CA */}
      <div className="card" style={{ marginBottom: 24, background: "linear-gradient(135deg, var(--surface) 0%, var(--surface2) 100%)", border: "1px solid rgba(245,166,35,0.2)" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
          <ProgressRing pct={pctObjectif} size={100} />
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 13, color: "var(--text3)", textTransform: "uppercase", letterSpacing: 1, marginBottom: 6 }}>
              Objectif CA Annuel
            </div>
            <div style={{ fontSize: 36, fontWeight: 800, fontFamily: "Space Mono", color: "var(--gold)" }}>
              {formatCFA(myCA)}
            </div>
            <div style={{ fontSize: 14, color: "var(--text3)", marginTop: 4 }}>
              sur {formatCFA(OBJECTIF)} FCFA objectif
            </div>
            <div className="progress-bar" style={{ marginTop: 12, height: 8 }}>
              <div className="progress-fill" style={{ width: `${pctObjectif}%`, background: pctObjectif >= 80 ? "var(--green)" : pctObjectif >= 50 ? "var(--gold)" : "var(--blue)" }} />
            </div>
            <div style={{ fontSize: 12, color: "var(--text3)", marginTop: 6 }}>
              Restant: <strong style={{ color: "var(--text)" }}>{formatCFA(Math.max(0, OBJECTIF - myCA))} FCFA</strong>
            </div>
          </div>
        </div>
      </div>

      <div className="grid-4" style={{ marginBottom: 24 }}>
        <StatCard label="CA Cette Semaine" value={formatCFA(myCAWeek)} color="green" />
        <StatCard label="CA Ce Mois" value={formatCFA(myCAMonth)} color="blue" />
        <StatCard label="Mes Prospects" value={myProspects.length} sub={`${myProspectsWeek} cette semaine`} color="gold" />
        <StatCard label="Mes Clients" value={myClients.length} sub={`${myAmbs.length} ambassadeurs`} color="purple" />
      </div>

      <div className="grid-2">
        <div className="card">
          <div className="card-title">
            <Icon name="map" size={14} />
            Zones Prospectées
          </div>
          {myZones.length === 0 ? (
            <div className="empty" style={{ padding: 16 }}>Aucune zone renseignée</div>
          ) : (
            <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginTop: 8 }}>
              {myZones.map(z => <span key={z} className="badge badge-blue">📍 {z}</span>)}
            </div>
          )}
        </div>
        <div className="card">
          <div className="card-title">
            <Icon name="chart" size={14} />
            Dernières Ventes
          </div>
          {myCommandes.length === 0 ? (
            <div className="empty" style={{ padding: 16 }}>Aucune vente enregistrée</div>
          ) : (
            myCommandes.slice(-5).reverse().map(c => {
              const prod = PRODUCTS.find(p => p.id === c.productId);
              return (
                <div key={c.id} style={{ display: "flex", justifyContent: "space-between", paddingBottom: 10, marginBottom: 10, borderBottom: "1px solid var(--border)", fontSize: 13 }}>
                  <div>
                    <div style={{ color: "var(--text)", fontWeight: 500 }}>{prod?.name}</div>
                    <div style={{ fontSize: 11, color: "var(--text3)" }}>{c.date} · {c.quantite} sacs</div>
                  </div>
                  <div style={{ fontFamily: "Space Mono", fontWeight: 700, color: "var(--gold)", fontSize: 12 }}>{formatCFA(c.montant)}</div>
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}
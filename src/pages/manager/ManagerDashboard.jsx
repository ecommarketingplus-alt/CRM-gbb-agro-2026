import React, { useState, useEffect } from "react";
import { StatCard } from "../../components/common/StatCard";
import { Icon } from "../../components/common/Icon";
import { formatCFA } from "../../utils/formats";
import { db } from "../../config/firebase";
import { collection, getDocs } from "firebase/firestore";

export function ManagerDashboard() {
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({
    totalCA: 0,
    caWeek: 0,
    caMonth: 0,
    enCredit: 0,
    livrees: 0,
    enAttente: 0,
    prosWeek: 0,
    prosMonth: 0,
    totalCommandes: 0,
    totalProspects: 0,
    totalClients: 0,
    totalAmbassadeurs: 0
  });

  // Calculer le début de semaine (lundi)
  const getWeekStart = () => {
    const d = new Date();
    const day = d.getDay();
    const diff = day === 0 ? 6 : day - 1;
    d.setDate(d.getDate() - diff);
    return d.toISOString().split("T")[0];
  };

  // Calculer le début du mois
  const getMonthStart = () => {
    const d = new Date();
    d.setDate(1);
    return d.toISOString().split("T")[0];
  };

  const weekStart = getWeekStart();
  const monthStart = getMonthStart();

  useEffect(() => {
    const loadData = async () => {
      setLoading(true);
      try {
        // 1. Charger les commandes
        const commandesSnapshot = await getDocs(collection(db, "commandes"));
        const commandes = [];
        commandesSnapshot.forEach((doc) => {
          commandes.push({ id: doc.id, ...doc.data() });
        });

        const commandesLivrees = commandes.filter(c => c.status === "livrée");
        const commandesEnAttente = commandes.filter(c => c.status === "en_attente");
        
        const totalCA = commandesLivrees.reduce((s, c) => s + (c.montant || 0), 0);
        const caWeek = commandesLivrees
          .filter(c => c.date && c.date >= weekStart)
          .reduce((s, c) => s + (c.montant || 0), 0);
        const caMonth = commandesLivrees
          .filter(c => c.date && c.date >= monthStart)
          .reduce((s, c) => s + (c.montant || 0), 0);

        // 2. Charger les ambassadeurs
        const ambassadeursSnapshot = await getDocs(collection(db, "ambassadeurs"));
        const ambassadeurs = [];
        ambassadeursSnapshot.forEach((doc) => {
          ambassadeurs.push({ id: doc.id, ...doc.data() });
        });
        
        const enCredit = ambassadeurs.reduce((s, a) => s + ((a.totalDu || 0) - (a.montantPaye || 0)), 0);

        // 3. Charger les prospects
        const prospectsSnapshot = await getDocs(collection(db, "prospects"));
        const prospects = [];
        prospectsSnapshot.forEach((doc) => {
          prospects.push({ id: doc.id, ...doc.data() });
        });

        const prosWeek = prospects.filter(p => p.date && p.date >= weekStart).length;
        const prosMonth = prospects.filter(p => p.date && p.date >= monthStart).length;

        // 4. Charger les clients
        const clientsSnapshot = await getDocs(collection(db, "clients"));
        const totalClients = clientsSnapshot.size;

        setStats({
          totalCA,
          caWeek,
          caMonth,
          enCredit,
          livrees: commandesLivrees.length,
          enAttente: commandesEnAttente.length,
          prosWeek,
          prosMonth,
          totalCommandes: commandes.length,
          totalProspects: prospects.length,
          totalClients,
          totalAmbassadeurs: ambassadeurs.length
        });

      } catch (error) {
        console.error("Erreur chargement dashboard:", error);
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, []);

  if (loading) {
    return (
      <div>
        <div className="page-title">📊 Tableau de Bord</div>
        <div className="page-sub">Chargement des données...</div>
        <div className="card" style={{ padding: 60, textAlign: "center" }}>
          <div style={{ fontSize: 48, marginBottom: 20 }}>⏳</div>
          <div>Chargement en cours...</div>
        </div>
      </div>
    );
  }

  const hasData = stats.totalCA > 0 || stats.totalCommandes > 0 || stats.totalProspects > 0;

  return (
    <div>
      <div className="page-title">📊 Tableau de Bord</div>
      <div className="page-sub">Vue globale et KPIs — GBb Agro</div>

      <div className="section-divider"></div>

      {/* Ventes */}
      <div className="section-title">
        <Icon name="trending" size={18} />
        Performances Ventes
      </div>

      <div className="grid-4">
        <StatCard label="CA Total" value={formatCFA(stats.totalCA)} sub="toutes livraisons" color="gold" icon="wallet" />
        <StatCard label="CA Cette Semaine" value={formatCFA(stats.caWeek)} sub={`${stats.livrees} commandes`} color="green" icon="trending" />
        <StatCard label="CA Ce Mois" value={formatCFA(stats.caMonth)} sub="en cours" color="blue" icon="chart" />
        <StatCard label="En Crédit" value={formatCFA(stats.enCredit)} sub="ambassadeurs" color="orange" icon="clock" />
      </div>

      {/* Commandes */}
      <div className="section-title" style={{ marginTop: 32 }}>
        <Icon name="package" size={18} />
        Statut Commandes
      </div>

      <div className="grid-3">
        <StatCard label="Livrées" value={stats.livrees} color="green" icon="check" />
        <StatCard label="En Attente" value={stats.enAttente} sub="À traiter" color="orange" icon="clock" />
        <StatCard label="Total Commandes" value={stats.totalCommandes} color="blue" icon="chart" />
      </div>

      {/* Prospects */}
      <div className="section-title" style={{ marginTop: 32 }}>
        <Icon name="trending" size={18} />
        Pipeline Prospects
      </div>

      <div className="grid-3">
        <StatCard label="Prospects Semaine" value={stats.prosWeek} sub="nouveaux" color="purple" icon="trending" />
        <StatCard label="Prospects Mois" value={stats.prosMonth} color="blue" icon="target" />
        <StatCard label="Total Prospects" value={stats.totalProspects} color="gold" icon="users" />
      </div>

      {/* Clients & Ambassadeurs */}
      <div className="section-title" style={{ marginTop: 32 }}>
        <Icon name="users" size={18} />
        Base Clients
      </div>

      <div className="grid-2">
        <StatCard label="Clients Cash" value={stats.totalClients} color="blue" icon="users" />
        <StatCard label="Ambassadeurs" value={stats.totalAmbassadeurs} color="gold" icon="star" />
      </div>

      {/* Empty State - uniquement si aucune donnée */}
      {!hasData && (
        <div className="card" style={{ marginTop: 32, textAlign: "center", padding: 80 }}>
          <div style={{ fontSize: 48, marginBottom: 20 }}>📈</div>
          <div style={{ fontSize: 18, fontWeight: 700, color: "var(--text)", marginBottom: 8 }}>
            Aucune donnée disponible
          </div>
          <div style={{ fontSize: 14, color: "var(--text3)", lineHeight: 1.6 }}>
            Commencez par ajouter des produits, clients et commandes pour voir les statistiques
          </div>
        </div>
      )}
    </div>
  );
}
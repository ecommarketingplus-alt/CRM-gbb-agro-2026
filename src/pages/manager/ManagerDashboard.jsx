import React from "react";
import { StatCard } from "../../components/common/StatCard";
import { Icon } from "../../components/common/Icon";
import { formatCFA } from "../../utils/formats";

export function ManagerDashboard() {
  const stats = {
    totalCA: 0,
    caWeek: 0,
    caMonth: 0,
    enCredit: 0,
    livrees: 0,
    enAttente: 0,
    prosWeek: 0,
    prosMonth: 0,
  };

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
        <StatCard label="CA Cette Semaine" value={formatCFA(stats.caWeek)} sub="0 commandes" color="green" icon="trending" />
        <StatCard label="CA Ce Mois" value={formatCFA(stats.caMonth)} sub="0 commandes" color="blue" icon="chart" />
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
        <StatCard label="Total Commandes" value={stats.livrees + stats.enAttente} color="blue" icon="chart" />
      </div>

      {/* Prospects */}
      <div className="section-title" style={{ marginTop: 32 }}>
        <Icon name="trending" size={18} />
        Pipeline Prospects
      </div>

      <div className="grid-2">
        <StatCard label="Prospects Cette Semaine" value={stats.prosWeek} sub="nouveaux" color="purple" icon="trending" />
        <StatCard label="Prospects Ce Mois" value={stats.prosMonth} color="blue" icon="target" />
      </div>

      {/* Empty State */}
      <div className="card" style={{ marginTop: 32, textAlign: "center", padding: 80 }}>
        <div style={{ fontSize: 48, marginBottom: 20 }}>📈</div>
        <div style={{ fontSize: 18, fontWeight: 700, color: "var(--text)", marginBottom: 8 }}>
          Aucune donnée disponible
        </div>
        <div style={{ fontSize: 14, color: "var(--text3)", lineHeight: 1.6 }}>
          Commencez par ajouter des produits, clients et commandes pour voir les statistiques
        </div>
      </div>
    </div>
  );
}
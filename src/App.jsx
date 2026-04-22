import React, { useState, useEffect } from "react";
import { useAuth } from "./hooks/useAuth";
import { Sidebar } from "./components/layout/Sidebar";
import { AuthPage } from "./components/layout/AuthPage";
import { ManagerDashboard } from "./pages/manager/ManagerDashboard";
import { StockPage } from "./pages/manager/StockPage";
import { ClientsPage } from "./pages/manager/ClientsPage";
import { AmbassadeursPage } from "./pages/manager/AmbassadeursPage";
import { CommandesPage } from "./pages/manager/CommandesPage";
import { ProspectsPage } from "./pages/manager/ProspectsPage";
import { FinancesPage } from "./pages/manager/FinancesPage";
import { CommercialDashboard } from "./pages/commercial/CommercialDashboard";
import { CommercialProspects } from "./pages/commercial/CommercialProspects";
import { CommercialClients } from "./pages/commercial/CommercialClients";
import { CommercialCommandes } from "./pages/commercial/CommercialCommandes";
import { CommercialZones } from "./pages/commercial/CommercialZones";

function AppContent() {
  const { currentUser, loading, initialized, login, register, logout } = useAuth();
  const [page, setPage] = useState(null);

  useEffect(() => {
    if (currentUser && !page) {
      setPage(currentUser.role === "manager" ? "dashboard" : "c_dashboard");
    }
  }, [currentUser, page]);

  if (!initialized || loading) {
    return (
      <div style={{ 
        display: "flex", 
        justifyContent: "center", 
        alignItems: "center", 
        height: "100vh", 
        background: "#0a0e1a", 
        color: "#e2e8f0" 
      }}>
        Chargement...
      </div>
    );
  }

  if (!currentUser) {
    return <AuthPage onLogin={login} onRegister={register} />;
  }

  const renderPage = () => {
    if (currentUser.role === "manager") {
      switch (page) {
        case "dashboard": return <ManagerDashboard />;
        case "stock": return <StockPage />;
        case "clients": return <ClientsPage currentUser={currentUser} />;
        case "ambassadeurs": return <AmbassadeursPage />;
        case "commandes": return <CommandesPage currentUser={currentUser} />;
        case "prospects": return <ProspectsPage currentUser={currentUser} />;
        case "finances": return <FinancesPage />;
        default: return <ManagerDashboard />;
      }
    } else {
      switch (page) {
        case "c_dashboard": return <CommercialDashboard currentUser={currentUser} />;
        case "c_prospects": return <CommercialProspects currentUser={currentUser} />;
        case "c_clients": return <CommercialClients currentUser={currentUser} />;
        case "c_commandes": return <CommercialCommandes currentUser={currentUser} />;
        case "c_zones": return <CommercialZones currentUser={currentUser} />;
        default: return <CommercialDashboard currentUser={currentUser} />;
      }
    }
  };

  return (
    <div className="app">
      <Sidebar 
        user={currentUser} 
        page={page} 
        setPage={setPage} 
        onLogout={logout} 
      />
      <main className="main">{renderPage()}</main>
    </div>
  );
}

export default function App() {
  return <AppContent />;
}
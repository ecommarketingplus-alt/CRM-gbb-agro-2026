import React, { useState } from "react";

export function AuthPage({ onLogin, onRegister }) {
  const [tab, setTab] = useState("login");
  const [form, setForm] = useState({ 
    email: "", 
    password: "", 
    name: "", 
    role: "commercial" 
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    setLoading(true);
    const result = await onLogin(form.email, form.password);
    if (!result.success) {
      setError(result.error);
    }
    setLoading(false);
  };

  const handleRegister = async () => {
    if (!form.name || !form.email || !form.password) {
      setError("Tous les champs sont requis.");
      return;
    }
    
    setLoading(true);
    const result = await onRegister(form.email, form.password, {
      name: form.name,
      createdBy: "manager"
    });
    
    if (!result.success) {
      setError(result.error);
    }
    setLoading(false);
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <div className="auth-logo">
          <div className="auth-logo-text">GBb <span>Agro</span></div>
          <div className="auth-subtitle">CRM · Gestion Commerciale</div>
        </div>
        
        <div className="auth-tabs">
          <button 
            className={`auth-tab${tab === "login" ? " active" : ""}`} 
            onClick={() => { setTab("login"); setError(""); }}
          >
            Connexion
          </button>
          <button 
            className={`auth-tab${tab === "register" ? " active" : ""}`} 
            onClick={() => { setTab("register"); setError(""); }}
          >
            S'inscrire
          </button>
        </div>
        
        {error && <div className="auth-error">{error}</div>}
        
        {tab === "register" && (
          <div className="form-group">
            <label className="form-label">Nom complet</label>
            <input 
              className="form-input" 
              placeholder="Votre nom" 
              value={form.name} 
              onChange={e => setForm({ ...form, name: e.target.value })} 
            />
          </div>
        )}
        
        <div className="form-group">
          <label className="form-label">Email</label>
          <input 
            className="form-input" 
            type="email" 
            placeholder="votre@email.com" 
            value={form.email} 
            onChange={e => setForm({ ...form, email: e.target.value })} 
          />
        </div>
        
        <div className="form-group">
          <label className="form-label">Mot de passe</label>
          <input 
            className="form-input" 
            type="password" 
            placeholder="••••••••" 
            value={form.password} 
            onChange={e => setForm({ ...form, password: e.target.value })} 
          />
        </div>
        
        <button 
          className="btn-primary" 
          onClick={tab === "login" ? handleLogin : handleRegister}
          disabled={loading}
        >
          {loading ? "Chargement..." : (tab === "login" ? "Se connecter" : "Créer mon compte")}
        </button>
        
        <div className="auth-demo">
          <strong>⚠️ IMPORTANT :</strong><br />
          Les données de démonstration ont été supprimées.<br />
          Veuillez créer votre premier compte Manager via Firebase Console.
        </div>
      </div>
    </div>
  );
}
# 🎯 Frontend Guidelines - GBb Agro CRM

## Architecture CSS

```
src/styles/global.css
├── Variables CSS (colors, spacing, shadows)
├── Layout (app, main, sidebar)
├── Typography (page-title, page-sub, etc)
├── Components (cards, buttons, forms)
├── Utilities (grids, spacing, etc)
└── Responsive Design
```

## Système de Couleurs

### Couleurs de Base
```css
--gold: #f5a623        /* Primary - Buttons, highlights */
--green: #10b981       /* Success - Confirmations */
--red: #ef4444         /* Danger - Destructive actions */
--blue: #3b82f6        /* Info - Secondary actions */
--orange: #f97316      /* Warning - Alerts */
--purple: #8b5cf6      /* Accent - Special items */
```

### Utilisation dans les Composants

**StatCard**
```jsx
<StatCard 
  label="Revenue"
  value="$50,000"
  color="gold"        // gold, green, blue, red, orange, purple
  icon="wallet"
/>
```

**Badge**
```jsx
// Utilise les classes badge-{color}
<span className="badge badge-green">Livré</span>
<span className="badge badge-red">Annulé</span>
<span className="badge badge-gold">En attente</span>
```

## Système de Grille

### Responsive Grid System
```css
.grid-4 → 4 colonnes (desktop) → 2 (tablet) → 1 (mobile)
.grid-3 → 3 colonnes (desktop) → 1 (mobile)
.grid-2 → 2 colonnes (desktop) → 1 (mobile)
```

**Utilisation**
```jsx
<div className="grid-4">
  <StatCard ... />
  <StatCard ... />
  <StatCard ... />
  <StatCard ... />
</div>
```

## Composants Courants

### Cards
```jsx
<div className="card">
  <div className="card-title">
    <Icon name="package" size={14} />
    Titre de la carte
  </div>
  {/* Contenu */}
</div>
```

### Buttons
```jsx
// Primary
<button className="btn-primary">Soumettre</button>

// Secondary
<button className="btn-secondary">Annuler</button>

// Add
<button className="add-btn">
  <Icon name="plus" size={16} />
  Ajouter
</button>
```

### Forms
```jsx
<div className="form-group">
  <label className="form-label">Email</label>
  <input className="form-input" type="email" />
</div>
```

### Tables
```jsx
<div className="table-wrap">
  <table>
    <thead>
      <tr>
        <th>Colonne 1</th>
        <th>Colonne 2</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>Donnée</td>
        <td>Donnée</td>
      </tr>
    </tbody>
  </table>
</div>
```

### Modales
```jsx
<Modal open={isOpen} onClose={close} title="Mon Modal">
  {/* Contenu */}
</Modal>
```

### Badges
```jsx
<span className="badge badge-green">✓ Livré</span>
<span className="badge badge-orange">⏱ En attente</span>
<span className="badge badge-red">✗ Annulé</span>
```

### Progress Bar
```jsx
<div className="progress-bar">
  <div className="progress-fill" style={{ width: "65%" }} />
</div>
```

## Espacements Standards

```css
8px   - Gaps minimales
12px  - Input padding
16px  - Padding standard
20px  - Padding card
24px  - Large sections
28px  - Main padding
32px  - Section spacing
```

**Utilisation**
```jsx
<div style={{ marginBottom: 24 }}>
<div style={{ gap: 16 }}>
<div style={{ padding: 20 }}>
```

## Page Structure

```jsx
<div>
  <div className="page-title">Titre Principal</div>
  <div className="page-sub">Sous-titre ou description</div>

  <div className="section-divider"></div>

  <div className="section-title">
    <Icon name="trending" size={18} />
    Titre de Section
  </div>

  <div className="grid-4">
    {/* Contenu */}
  </div>
</div>
```

## Icônes Disponibles

```
dashboard, users, package, star, chart, trending, wallet
warning, map, target, plus, logout, close, check, clock
crown, trash, eye, phone
```

**Utilisation**
```jsx
<Icon name="dashboard" size={20} />
<Icon name="trending" size={16} />
```

## États des Éléments

### Buttons
```css
.btn-primary:hover     → translateY(-2px) + shadow élevée
.btn-primary:disabled  → opacity 0.6
.btn-primary:active    → translateY(0)
```

### Cards
```css
.card:hover            → translateY(-2px) + border lighter
.stat-card:hover       → translateY(-4px) + shadow augmentée
```

### Nav Items
```css
.nav-item:hover        → background + border lighter
.nav-item.active       → gradient + gold glow
```

## Animations

### Transitions Globales
```css
transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1)
```

### Animations Spéciales
```css
@keyframes spin              /* Loading spinner */
@keyframes float             /* Auth page background */
@keyframes slideUp           /* Modal entrance */
@keyframes fadeIn            /* Overlay entrance */
```

## Bonnes Pratiques

### ✅ À Faire
```jsx
// Utiliser les classes CSS
<button className="btn-primary">Soumettre</button>

// Utiliser les variables CSS
<div style={{ color: "var(--gold)", padding: 20 }}>

// Structurer logiquement
<div className="grid-3">
  <Card>...</Card>
  <Card>...</Card>
  <Card>...</Card>
</div>

// Utiliser les composants
<StatCard label="..." value="..." color="gold" />
```

### ❌ À Éviter
```jsx
// Styles inline excessifs
<div style={{ background: "#f5a623", ... }}>

// Couleurs en dur
<button style={{ background: "#f5a623" }}>

// Grilles custom
<div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)" }}>

// Padding/margin incohérents
<div style={{ padding: "15px 22px 18px 11px" }}>
```

## Responsive Breakpoints

```css
Desktop    > 1400px   → 4 colonnes, full sidebar
Tablet     900-1400px → 2-3 colonnes, sidebar visible
Mobile     < 900px    → 1 colonne, sidebar hidden
Small      < 480px    → minimal padding, no sidebar
```

## Dark Mode (Actuellement Activé)

Tous les composants sont en dark mode. Les couleurs sont inversées:
- `--bg: #0a0e1a` (Très sombre)
- `--surface: #111827` (Sombre)
- `--text: #e2e8f0` (Très clair)

Aucun changement nécessaire - c'est le design par défaut.

## Performance Tips

1. **Utiliser `transform`** pour les animations
2. **Utiliser `opacity`** plutôt que `display`
3. **GPU acceleration** via `transform: translateZ(0)`
4. **Éviter** les animations sur `top, left, width, height`
5. **Utiliser** `will-change` pour les éléments animés

## Débogage

### Verifier le CSS
```bash
# Vérifier les variables
body { --transition: ... }

# Vérifier les grilles
.grid-4 { grid-template-columns: repeat(4, 1fr); }

# Vérifier les couleurs
:root { --gold: #f5a623; }
```

### Chrome DevTools
- Inspecter `computed styles`
- Vérifier le cascade CSS
- Tester le responsive design (Ctrl+Shift+M)

## Support Navigateurs

- Chrome/Edge 90+
- Firefox 88+
- Safari 14+
- Mobile browsers (iOS Safari 14+, Chrome Mobile)

Toutes les features utilisent le CSS standard - pas de préfixes requis.

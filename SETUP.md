# Configuration du Projet CRM GBb Agro

## Erreurs Corrigées ✅

1. **Erreur de syntaxe dans AuthContext.jsx** - Export mal placé supprimé
2. **Sécurité Firebase** - Identifiants stockés dans `.env.local` (variables d'environnement)
3. **Bug Firestore Query** - Correction de la fonction `queryWhere()` dans `useFirestore.js`
4. **Duplication de code** - Contexte et hook d'authentification nettoyés

## Installation et Démarrage

### Prérequis
- Node.js 16+
- npm ou yarn

### Étapes

1. **Installer les dépendances**
   ```bash
   npm install
   ```

2. **Configurer les variables d'environnement**
   - Créer/modifier le fichier `.env.local`
   - Remplir avec vos identifiants Firebase (voir `.env.example`)

3. **Démarrer en développement**
   ```bash
   npm run dev
   ```
   L'application s'ouvrira à http://localhost:3000

4. **Build pour la production**
   ```bash
   npm run build
   ```

5. **Initialiser Firestore (optionnel)**
   ```bash
   npm run init-db
   ```

## Structure du Projet

```
src/
├── config/        # Configuration Firebase
├── contexts/      # Context API (Authentification)
├── hooks/         # Hooks personnalisés
├── services/      # Services Firestore
├── pages/         # Pages (Manager & Commercial)
├── components/    # Composants réutilisables
├── utils/         # Utilitaires et helpers
├── data/          # Constantes
└── styles/        # Styles globaux
```

## Rôles d'Accès

- **Manager** : Dashboard, Stock, Clients, Ambassadeurs, Commandes, Prospects, Finances
- **Commercial** : Dashboard, Mes Prospects, Mes Clients, Mes Ventes, Mes Zones

## Notes de Sécurité

- ✅ Les identifiants Firebase sont maintenant sécurisés via `.env.local`
- ✅ `.env.local` est ignoré par git (.gitignore)
- ⚠️ Ne jamais commiter les fichiers `.env.local` ou `.env`
- ⚠️ Les clés Firebase sont publiques par conception, mais c'est une bonne pratique de les garder en variables d'environnement

## Dépannage

### Erreur : "useAuth must be used within an AuthProvider"
- Vérifiez que votre composant est enveloppé par `<AuthProvider>` dans `main.jsx`

### Erreur : "Firebase configuration not loaded"
- Vérifiez que `.env.local` existe et contient les variables Firebase
- Vérifiez que `src/config/firebase.js` utilise `import.meta.env`

### Erreur de connexion Firestore
- Vérifiez les règles de sécurité Firebase Console
- Vérifiez que les collections existent

## À Implémenter

- [ ] Intégration des données Firestore pour tous les modules
- [ ] Implémentation des formulaires CRUD
- [ ] Tests automatisés
- [ ] Optimisation des images/assets

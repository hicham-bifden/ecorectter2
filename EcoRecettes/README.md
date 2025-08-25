# 🌱 EcoRecettes - Application de Gestion de Stock Alimentaire

## 📱 Description

EcoRecettes est une application mobile moderne conçue pour lutter contre le gaspillage alimentaire en aidant les utilisateurs à gérer intelligemment leurs stocks alimentaires domestiques et à générer des recettes personnalisées grâce à l'intelligence artificielle.

## 🎯 Objectifs

- **Réduire le gaspillage alimentaire** en gérant efficacement les dates de péremption
- **Générer des recettes intelligentes** basées sur les ingrédients disponibles
- **Optimiser les achats** en visualisant clairement l'état du stock
- **Promouvoir une alimentation durable** et responsable

## ✨ Fonctionnalités Principales

### 🛒 Gestion des Stocks
- **Ajout/Modification/Suppression** de produits alimentaires
- **Catégorisation** (frais, sec, surgelé, conserves, épices)
- **Suivi des dates** d'achat et de péremption
- **Alertes intelligentes** pour les produits expirant bientôt
- **Recherche et filtres** par catégorie
- **Statistiques en temps réel** du stock

### 🍳 Générateur de Recettes IA
- **Sélection d'ingrédients** depuis le stock disponible
- **Filtres avancés** (temps, difficulté, type de plat, restrictions alimentaires)
- **Génération automatique** de recettes personnalisées
- **Suggestions anti-gaspi** pour utiliser les produits proches de la péremption

### 📊 Statistiques et Analyses
- **Vue d'ensemble** du stock (total, périmés, expirant bientôt)
- **Graphiques interactifs** de répartition par catégorie
- **Suivi de l'efficacité** (produits consommés vs gaspillés)
- **Recommandations personnalisées** pour optimiser le stock

### 👤 Gestion des Comptes
- **Authentification sécurisée** avec Firebase
- **Profils utilisateurs** personnalisables
- **Préférences alimentaires** et restrictions
- **Synchronisation cloud** des données

## 🚀 Technologies Utilisées

### Frontend
- **Ionic Framework** - Application mobile cross-platform
- **Vue.js 3** - Framework JavaScript réactif
- **TypeScript** - Typage statique pour la robustesse
- **CSS Variables** - Thème personnalisable et responsive

### Backend & Services
- **Firebase** - Backend-as-a-Service
  - **Authentication** - Gestion des utilisateurs
  - **Firestore** - Base de données NoSQL
  - **Storage** - Stockage des fichiers
- **Ionic Capacitor** - Déploiement natif

### Design & UX
- **Material Design** - Interface moderne et intuitive
- **Responsive Design** - Adaptation mobile et desktop
- **Animations fluides** - Expérience utilisateur engageante
- **Thème sombre/clair** - Support des préférences système

## 📱 Compatibilité

- ✅ **iOS** (iPhone, iPad)
- ✅ **Android** (Smartphones, Tablettes)
- ✅ **Web** (PWA - Progressive Web App)
- ✅ **Desktop** (Windows, macOS, Linux)

## 🛠️ Installation et Configuration

### Prérequis
- Node.js 16+ 
- npm ou yarn
- Ionic CLI
- Compte Firebase

### 1. Cloner le projet
```bash
git clone https://github.com/votre-username/ecorecettes.git
cd ecorecettes
```

### 2. Installer les dépendances
```bash
npm install
```

### 3. Configuration Firebase
Créez un fichier `.env` à la racine du projet :
```env
VITE_FIREBASE_API_KEY=votre_api_key
VITE_FIREBASE_AUTH_DOMAIN=votre_auth_domain
VITE_FIREBASE_PROJECT_ID=votre_project_id
VITE_FIREBASE_STORAGE_BUCKET=votre_storage_bucket
VITE_FIREBASE_MESSAGING_SENDER_ID=votre_messaging_sender_id
VITE_FIREBASE_APP_ID=votre_app_id
```

### 4. Lancer l'application
```bash
# Mode développement
npm run dev

# Build de production
npm run build

# Déploiement mobile
ionic capacitor build
```

## 🏗️ Architecture du Projet

```
src/
├── components/          # Composants réutilisables
├── views/              # Pages de l'application
│   ├── LoginPage.vue   # Page de connexion
│   ├── SignupPage.vue  # Page d'inscription
│   ├── TabsPage.vue    # Navigation principale
│   ├── StockPage.vue   # Gestion du stock
│   ├── RecettesPage.vue # Générateur de recettes
│   └── StatistiquesPage.vue # Statistiques
├── services/           # Services métier
│   └── firebase.ts     # Services Firebase
├── types/              # Types TypeScript
│   └── index.ts        # Interfaces et types
├── firebase/           # Configuration Firebase
│   └── config.ts       # Configuration Firebase
├── theme/              # Styles et thèmes
│   └── variables.css   # Variables CSS personnalisées
└── router/             # Configuration des routes
    └── index.ts        # Routes de l'application
```

## 🔧 Configuration Firebase

### 1. Créer un projet Firebase
- Allez sur [Firebase Console](https://console.firebase.google.com/)
- Créez un nouveau projet
- Activez Authentication et Firestore

### 2. Configuration Firestore
Créez les collections suivantes :
- `users` - Profils utilisateurs
- `products` - Produits alimentaires
- `recipes` - Recettes générées
- `userStats` - Statistiques utilisateurs

### 3. Règles de sécurité
```javascript
// Firestore
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /users/{userId} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
    }
    match /products/{productId} {
      allow read, write: if request.auth != null && 
        request.auth.uid == resource.data.userId;
    }
    match /recipes/{recipeId} {
      allow read, write: if request.auth != null && 
        request.auth.uid == resource.data.userId;
    }
  }
}
```

## 📱 Déploiement

### Web (PWA)
```bash
npm run build
npm run preview
```

### Mobile
```bash
# iOS
ionic capacitor add ios
ionic capacitor build ios
ionic capacitor open ios

# Android
ionic capacitor add android
ionic capacitor build android
ionic capacitor open android
```

## 🎨 Personnalisation

### Thème
L'application utilise des variables CSS personnalisées pour un thème cohérent :
```css
:root {
  --primary-color: #4CAF50;
  --secondary-color: #2196F3;
  --accent-color: #FF9800;
  --success-color: #4CAF50;
  --warning-color: #FF9800;
  --danger-color: #f44336;
}
```

### Icônes
Utilisation d'Ionicons pour une cohérence visuelle parfaite.

## 🔒 Sécurité

- **Authentification Firebase** sécurisée
- **Règles Firestore** restrictives
- **Validation des données** côté client et serveur
- **HTTPS obligatoire** en production

## 📊 Performance

- **Lazy loading** des composants
- **Optimisation des images** et assets
- **Cache intelligent** des données
- **Compression** des bundles

## 🧪 Tests

```bash
# Tests unitaires
npm run test:unit

# Tests E2E
npm run test:e2e

# Tests de couverture
npm run test:coverage
```

## 🤝 Contribution

1. Fork le projet
2. Créez une branche feature (`git checkout -b feature/AmazingFeature`)
3. Committez vos changements (`git commit -m 'Add some AmazingFeature'`)
4. Push vers la branche (`git push origin feature/AmazingFeature`)
5. Ouvrez une Pull Request

## 📄 Licence

Ce projet est sous licence MIT. Voir le fichier `LICENSE` pour plus de détails.

## 🙏 Remerciements

- **Ionic Framework** pour l'excellent framework mobile
- **Firebase** pour le backend robuste et scalable
- **Vue.js** pour la réactivité et la simplicité
- **La communauté open source** pour les contributions

## 📞 Support

- **Issues GitHub** : [Signaler un bug](https://github.com/votre-username/ecorecettes/issues)
- **Discussions** : [Forum communautaire](https://github.com/votre-username/ecorecettes/discussions)
- **Email** : support@ecorecettes.com

## 🔮 Roadmap

### Version 1.1
- [ ] Intégration IA pour la génération de recettes
- [ ] Notifications push
- [ ] Mode hors-ligne
- [ ] Partage de recettes

### Version 1.2
- [ ] Scanner de codes-barres
- [ ] Reconnaissance d'images
- [ ] Intégration avec les supermarchés
- [ ] Planification des repas

### Version 2.0
- [ ] Application native iOS/Android
- [ ] Synchronisation multi-appareils
- [ ] API publique
- [ ] Marketplace de recettes

---

**EcoRecettes** - Ensemble, luttons contre le gaspillage alimentaire ! 🌱♻️

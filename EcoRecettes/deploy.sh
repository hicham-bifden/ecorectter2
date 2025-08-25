#!/bin/bash

# Script de déploiement pour EcoRecettes
# Usage: ./deploy.sh [--prod|--staging]

set -e

echo "🚀 Déploiement d'EcoRecettes..."

# Vérifier que nous sommes dans le bon répertoire
if [ ! -f "package.json" ]; then
    echo "❌ Erreur: Ce script doit être exécuté depuis la racine du projet"
    exit 1
fi

# Déterminer l'environnement
ENVIRONMENT=${1:-"--staging"}
if [ "$ENVIRONMENT" = "--prod" ]; then
    echo "📦 Déploiement en PRODUCTION"
    FIREBASE_PROJECT="bifden"
    SITE_NAME="ecorecettes-bif"
else
    echo "🧪 Déploiement en STAGING"
    FIREBASE_PROJECT="bifden"
    SITE_NAME="ecorecettes-bif-staging"
fi

# Installer les dépendances si nécessaire
if [ ! -d "node_modules" ]; then
    echo "📥 Installation des dépendances..."
    npm install
fi

# Build de l'application
echo "🔨 Build de l'application..."
npm run build

# Vérifier que le build a réussi
if [ ! -d "dist" ]; then
    echo "❌ Erreur: Le build a échoué (dossier dist manquant)"
    exit 1
fi

# Déployer sur Firebase
echo "🔥 Déploiement sur Firebase..."
firebase deploy --project $FIREBASE_PROJECT --only hosting:$SITE_NAME

echo "✅ Déploiement terminé avec succès!"
echo "🌐 Votre application est disponible sur: https://$SITE_NAME.web.app"

# Nettoyer
echo "🧹 Nettoyage..."
rm -rf dist

echo "🎉 Déploiement terminé!"

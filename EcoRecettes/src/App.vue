<template>
  <div id="app" class="eco-recettes-app">
    <ion-app>
      <ion-router-outlet />
    </ion-app>
  </div>
</template>

<script setup lang="ts">
import { IonApp, IonRouterOutlet } from '@ionic/vue';
import { onMounted } from 'vue';
import { AuthService } from './services/firebase';
import { useRouter } from 'vue-router';

const router = useRouter();

onMounted(() => {
  // Écouter les changements d'état d'authentification
  AuthService.onAuthStateChanged((user) => {
    if (user) {
      // Utilisateur connecté, rediriger vers l'application
      if (router.currentRoute.value.path === '/login' || router.currentRoute.value.path === '/signup') {
        router.push('/tabs/stock');
      }
    } else {
      // Utilisateur déconnecté, rediriger vers la connexion
      if (router.currentRoute.value.path !== '/login' && router.currentRoute.value.path !== '/signup') {
        router.push('/login');
      }
    }
  });
});
</script>

<style>
@import url('https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700&display=swap');

* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: 'Poppins', -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', sans-serif;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  min-height: 100vh;
}

.eco-recettes-app {
  --ion-font-family: 'Poppins', sans-serif;
  --ion-background-color: #f8f9fa;
  --ion-text-color: #2c3e50;
}

/* Variables CSS personnalisées */
:root {
  --primary-color: #4CAF50;
  --primary-dark: #388E3C;
  --primary-light: #81C784;
  --secondary-color: #2196F3;
  --accent-color: #FF9800;
  --success-color: #4CAF50;
  --warning-color: #FF9800;
  --danger-color: #f44336;
  --text-primary: #2c3e50;
  --text-secondary: #666666;
  --background-light: #f8f9fa;
  --background-white: #ffffff;
  --border-color: #e0e0e0;
  --shadow-light: 0 2px 8px rgba(0,0,0,0.1);
  --shadow-medium: 0 4px 12px rgba(0,0,0,0.15);
  --shadow-heavy: 0 8px 24px rgba(0,0,0,0.2);
  --border-radius: 16px;
  --border-radius-small: 12px;
  --border-radius-large: 20px;
  --transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}

/* Styles globaux */
.eco-card {
  background: var(--background-white);
  border-radius: var(--border-radius);
  box-shadow: var(--shadow-light);
  padding: 24px;
  margin: 16px;
  transition: var(--transition);
}

.eco-card:hover {
  box-shadow: var(--shadow-medium);
  transform: translateY(-2px);
}

.eco-button {
  --background: var(--primary-color);
  --color: white;
  --border-radius: var(--border-radius-small);
  --box-shadow: var(--shadow-light);
  font-weight: 600;
  transition: var(--transition);
  text-transform: none;
  font-size: 16px;
}

.eco-button:hover {
  --background: var(--primary-dark);
  --box-shadow: var(--shadow-medium);
  transform: translateY(-1px);
}

.eco-button-secondary {
  --background: var(--secondary-color);
}

.eco-button-secondary:hover {
  --background: #1976D2;
}

.eco-button-accent {
  --background: var(--accent-color);
}

.eco-button-accent:hover {
  --background: #F57C00;
}

.eco-button-outline {
  --background: transparent;
  --color: var(--primary-color);
  --border-color: var(--primary-color);
  --border-width: 2px;
}

.eco-button-outline:hover {
  --background: var(--primary-color);
  --color: white;
}

/* Animations */
@keyframes fadeInUp {
  from {
    opacity: 0;
    transform: translateY(30px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes slideInLeft {
  from {
    opacity: 0;
    transform: translateX(-30px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
}

@keyframes pulse {
  0% {
    transform: scale(1);
  }
  50% {
    transform: scale(1.05);
  }
  100% {
    transform: scale(1);
  }
}

.fade-in-up {
  animation: fadeInUp 0.6s ease-out;
}

.slide-in-left {
  animation: slideInLeft 0.6s ease-out;
}

.pulse {
  animation: pulse 2s infinite;
}

/* Utilitaires */
.text-center {
  text-align: center;
}

.text-left {
  text-align: left;
}

.text-right {
  text-align: right;
}

.mb-0 { margin-bottom: 0; }
.mb-1 { margin-bottom: 8px; }
.mb-2 { margin-bottom: 16px; }
.mb-3 { margin-bottom: 24px; }
.mb-4 { margin-bottom: 32px; }

.mt-0 { margin-top: 0; }
.mt-1 { margin-top: 8px; }
.mt-2 { margin-top: 16px; }
.mt-3 { margin-top: 24px; }
.mt-4 { margin-top: 32px; }

.p-0 { padding: 0; }
.p-1 { padding: 8px; }
.p-2 { padding: 16px; }
.p-3 { padding: 24px; }
.p-4 { padding: 32px; }

/* Responsive */
@media (max-width: 768px) {
  .eco-card {
    margin: 12px;
    padding: 20px;
  }
  
  .eco-button {
    font-size: 14px;
  }
}

@media (min-width: 1024px) {
  .eco-card {
    margin: 24px;
    padding: 32px;
  }
}

/* Thème sombre */
@media (prefers-color-scheme: dark) {
  :root {
    --background-light: #1a1a1a;
    --background-white: #2d2d2d;
    --text-primary: #ffffff;
    --text-secondary: #cccccc;
    --border-color: #404040;
  }
  
  body {
    background: linear-gradient(135deg, #1a1a1a 0%, #2d2d2d 100%);
  }
}
</style>

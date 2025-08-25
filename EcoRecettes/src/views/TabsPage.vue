<template>
  <ion-page>
    <!-- Header principal -->
    <ion-header class="main-header">
      <ion-toolbar class="header-toolbar">
        <div class="header-content">
          <div class="header-left">
            <ion-icon :icon="leaf" class="header-logo"></ion-icon>
            <h1 class="header-title">EcoRecettes</h1>
          </div>
          <div class="header-right">
            <ion-button 
              fill="clear" 
              class="profile-button"
              @click="openProfile"
            >
              <ion-icon :icon="personCircle" slot="icon-only"></ion-icon>
            </ion-button>
            <ion-button 
              fill="clear" 
              class="logout-button"
              @click="handleLogout"
            >
              <ion-icon :icon="logOut" slot="icon-only"></ion-icon>
            </ion-button>
          </div>
        </div>
      </ion-toolbar>
    </ion-header>
    
    <!-- Contenu principal -->
    <ion-tabs class="main-tabs">
      <ion-router-outlet />
      
      <!-- Barre de navigation inférieure -->
      <ion-tab-bar slot="bottom" class="custom-tab-bar">
        <ion-tab-button tab="stock" href="/tabs/stock" class="tab-button">
          <ion-icon :icon="basket" class="tab-icon"></ion-icon>
          <ion-label class="tab-label">Stock</ion-label>
        </ion-tab-button>

        <ion-tab-button tab="recettes" href="/tabs/recettes" class="tab-button">
          <ion-icon :icon="restaurant" class="tab-icon"></ion-icon>
          <ion-label class="tab-label">Recettes</ion-label>
        </ion-tab-button>

        <ion-tab-button tab="statistiques" href="/tabs/statistiques" class="tab-button">
          <ion-icon :icon="barChart" class="tab-icon"></ion-icon>
          <ion-label class="tab-label">Stats</ion-label>
        </ion-tab-button>
      </ion-tab-bar>
    </ion-tabs>

    <!-- Modal de profil -->
    <ion-modal :is-open="isProfileOpen" @didDismiss="closeProfile">
      <ion-header>
        <ion-toolbar>
          <ion-title>Profil</ion-title>
          <ion-buttons slot="end">
            <ion-button @click="closeProfile">Fermer</ion-button>
          </ion-buttons>
        </ion-toolbar>
      </ion-header>
      
      <ion-content class="profile-content">
        <div class="profile-card">
          <div class="profile-avatar">
            <ion-icon :icon="person" class="avatar-icon"></ion-icon>
          </div>
          <h2 class="profile-name">{{ currentUser?.displayName || 'Utilisateur' }}</h2>
          <p class="profile-email">{{ currentUser?.email }}</p>
          
          <div class="profile-actions">
            <ion-button expand="block" fill="outline" class="eco-button-outline">
              <ion-icon :icon="settings" slot="start"></ion-icon>
              Paramètres
            </ion-button>
            <ion-button expand="block" fill="outline" class="eco-button-outline">
              <ion-icon :icon="helpCircle" slot="start"></ion-icon>
              Aide
            </ion-button>
            <ion-button expand="block" fill="outline" class="eco-button-outline">
              <ion-icon :icon="informationCircle" slot="start"></ion-icon>
              À propos
            </ion-button>
          </div>
        </div>
      </ion-content>
    </ion-modal>
  </ion-page>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue';
import { useRouter } from 'vue-router';
import { 
  IonTabBar, IonTabButton, IonTabs, IonLabel, IonIcon, IonPage, 
  IonRouterOutlet, IonHeader, IonToolbar, IonTitle, IonContent,
  IonButton, IonButtons, IonModal
} from '@ionic/vue';
import { 
  basket, restaurant, barChart, leaf, personCircle, logOut, person,
  settings, helpCircle, informationCircle
} from 'ionicons/icons';
import { AuthService, UserService } from '../services/firebase';
import type { User } from '../types';

const router = useRouter();

// État réactif
const isProfileOpen = ref(false);
const currentUser = ref<User | null>(null);

// Méthodes
const openProfile = () => {
  isProfileOpen.value = true;
};

const closeProfile = () => {
  isProfileOpen.value = false;
};

const handleLogout = async () => {
  try {
    await AuthService.signOut();
    router.push('/login');
  } catch (error) {
    console.error('Erreur lors de la déconnexion:', error);
  }
};

// Initialisation
onMounted(async () => {
  const user = AuthService.getCurrentUser();
  if (user) {
    try {
      const userData = await UserService.getUser(user.uid);
      currentUser.value = userData;
    } catch (error) {
      console.error('Erreur lors de la récupération du profil:', error);
    }
  }
});
</script>

<style scoped>
.main-header {
  --background: linear-gradient(135deg, #4CAF50 0%, #45a049 100%);
  --color: white;
}

.header-toolbar {
  --background: transparent;
  --border-width: 0;
}

.header-content {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0 16px;
}

.header-left {
  display: flex;
  align-items: center;
  gap: 12px;
}

.header-logo {
  font-size: 28px;
  color: white;
  filter: drop-shadow(0 2px 4px rgba(0, 0, 0, 0.2));
}

.header-title {
  font-size: 24px;
  font-weight: 700;
  color: white;
  margin: 0;
  text-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);
}

.header-right {
  display: flex;
  gap: 8px;
}

.profile-button,
.logout-button {
  --color: white;
  --background: rgba(255, 255, 255, 0.1);
  --border-radius: 50%;
  width: 40px;
  height: 40px;
  margin: 0;
  transition: var(--transition);
}

.profile-button:hover,
.logout-button:hover {
  --background: rgba(255, 255, 255, 0.2);
  transform: scale(1.1);
}

.main-tabs {
  --background: var(--background-light);
}

.custom-tab-bar {
  --background: white;
  --color: var(--text-secondary);
  --color-selected: var(--primary-color);
  border-top: 1px solid var(--border-color);
  box-shadow: 0 -2px 8px rgba(0, 0, 0, 0.1);
  padding: 8px 0;
}

.tab-button {
  --color: var(--text-secondary);
  --color-selected: var(--primary-color);
  font-weight: 500;
  transition: var(--transition);
}

.tab-button:hover {
  --color: var(--primary-color);
}

.tab-icon {
  font-size: 24px;
  margin-bottom: 4px;
}

.tab-label {
  font-size: 12px;
  font-weight: 500;
}

/* Modal de profil */
.profile-content {
  --background: var(--background-light);
}

.profile-card {
  background: white;
  margin: 20px;
  border-radius: 20px;
  padding: 32px;
  text-align: center;
  box-shadow: var(--shadow-light);
}

.profile-avatar {
  width: 80px;
  height: 80px;
  background: linear-gradient(135deg, var(--primary-color), var(--primary-dark));
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto 20px;
  box-shadow: var(--shadow-medium);
}

.avatar-icon {
  font-size: 40px;
  color: white;
}

.profile-name {
  font-size: 24px;
  font-weight: 600;
  color: var(--text-primary);
  margin: 0 0 8px 0;
}

.profile-email {
  color: var(--text-secondary);
  margin: 0 0 32px 0;
  font-size: 16px;
}

.profile-actions {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.profile-actions .eco-button-outline {
  height: 48px;
  --border-radius: 12px;
  font-weight: 500;
}

/* Animations */
.custom-tab-bar ion-tab-button {
  transition: all 0.3s ease;
}

.custom-tab-bar ion-tab-button:hover {
  transform: translateY(-2px);
}

/* Responsive */
@media (max-width: 768px) {
  .header-title {
    font-size: 20px;
  }
  
  .header-logo {
    font-size: 24px;
  }
  
  .profile-card {
    margin: 16px;
    padding: 24px;
  }
}

@media (min-width: 1024px) {
  .header-content {
    padding: 0 32px;
  }
  
  .profile-card {
    margin: 32px;
    padding: 40px;
  }
}
</style>

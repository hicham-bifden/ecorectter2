<template>
  <ion-page class="signup-page">
    <div class="signup-container">
      <!-- Header avec bouton retour -->
      <div class="header-section">
        <ion-button 
          fill="clear" 
          class="back-button"
          @click="goBack"
        >
          <ion-icon :icon="arrowBack" slot="icon-only"></ion-icon>
        </ion-button>
      </div>

      <!-- Logo et titre -->
      <div class="brand-section fade-in-up">
        <div class="logo-container">
          <ion-icon :icon="leaf" class="logo-icon"></ion-icon>
        </div>
        <h1 class="app-title">EcoRecettes</h1>
        <p class="app-subtitle">Rejoignez la lutte contre le gaspillage</p>
      </div>

      <!-- Formulaire d'inscription -->
      <div class="form-section slide-in-left">
        <div class="form-card">
          <h2 class="form-title">Créer un compte</h2>
          
          <form @submit.prevent="handleSignup">
            <div class="form-group">
              <ion-item class="form-item">
                <ion-label position="floating">
                  <ion-icon :icon="person" class="input-icon"></ion-icon>
                  Nom complet
                </ion-label>
                <ion-input 
                  v-model="displayName" 
                  type="text" 
                  required
                  class="form-input"
                ></ion-input>
              </ion-item>
            </div>

            <div class="form-group">
              <ion-item class="form-item">
                <ion-label position="floating">
                  <ion-icon :icon="mail" class="input-icon"></ion-icon>
                  Email
                </ion-label>
                <ion-input 
                  v-model="email" 
                  type="email" 
                  required
                  class="form-input"
                ></ion-input>
              </ion-item>
            </div>

            <div class="form-group">
              <ion-item class="form-item">
                <ion-label position="floating">
                  <ion-icon :icon="lockClosed" class="input-icon"></ion-icon>
                  Mot de passe
                </ion-label>
                <ion-input 
                  v-model="password" 
                  type="password" 
                  required
                  class="form-input"
                  minlength="6"
                ></ion-input>
              </ion-item>
            </div>

            <div class="form-group">
              <ion-item class="form-item">
                <ion-label position="floating">
                  <ion-icon :icon="lockClosed" class="input-icon"></ion-icon>
                  Confirmer le mot de passe
                </ion-label>
                <ion-input 
                  v-model="confirmPassword" 
                  type="password" 
                  required
                  class="form-input"
                  minlength="6"
                ></ion-input>
              </ion-item>
            </div>

            <div class="form-group">
              <ion-item class="form-item checkbox-item">
                <ion-checkbox 
                  v-model="acceptTerms" 
                  required
                  class="terms-checkbox"
                ></ion-checkbox>
                <ion-label class="terms-label">
                  J'accepte les 
                  <ion-button fill="clear" class="link-button">conditions d'utilisation</ion-button>
                  et la 
                  <ion-button fill="clear" class="link-button">politique de confidentialité</ion-button>
                </ion-label>
              </ion-item>
            </div>

            <div class="form-actions">
              <ion-button 
                type="submit" 
                expand="block" 
                class="eco-button signup-button"
                :disabled="isLoading || !acceptTerms"
              >
                <ion-spinner v-if="isLoading" name="crescent"></ion-spinner>
                <span v-else>Créer mon compte</span>
              </ion-button>
            </div>

            <div v-if="error" class="error-message">
              <ion-icon :icon="warning" class="error-icon"></ion-icon>
              {{ error }}
            </div>
          </form>

          <div class="divider">
            <span>ou</span>
          </div>

          <ion-button 
            expand="block" 
            fill="outline" 
            class="eco-button-outline google-button"
            @click="signUpWithGoogle"
            :disabled="isLoading"
          >
            <ion-icon :icon="logoGoogle" slot="start"></ion-icon>
            S'inscrire avec Google
          </ion-button>

          <div class="login-link">
            <p>Déjà un compte ?</p>
            <ion-button 
              fill="clear" 
              class="link-button"
              @click="goToLogin"
            >
              Se connecter
            </ion-button>
          </div>
        </div>
      </div>

      <!-- Footer -->
      <div class="footer fade-in-up">
        <p class="footer-text">
          En créant un compte, vous acceptez nos conditions d'utilisation
        </p>
      </div>
    </div>
  </ion-page>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue';
import { useRouter } from 'vue-router';
import { 
  IonPage, IonItem, IonLabel, IonInput, IonButton, IonIcon, IonSpinner, IonCheckbox 
} from '@ionic/vue';
import { 
  leaf, mail, lockClosed, warning, logoGoogle, person, arrowBack 
} from 'ionicons/icons';
import { AuthService, UserService } from '../services/firebase';

const router = useRouter();

// État réactif
const displayName = ref('');
const email = ref('');
const password = ref('');
const confirmPassword = ref('');
const acceptTerms = ref(false);
const isLoading = ref(false);
const error = ref('');

// Computed
const isFormValid = computed(() => {
  return displayName.value && 
         email.value && 
         password.value && 
         confirmPassword.value && 
         password.value === confirmPassword.value &&
         acceptTerms.value;
});

// Méthodes
const handleSignup = async () => {
  if (!isFormValid.value) {
    if (password.value !== confirmPassword.value) {
      error.value = 'Les mots de passe ne correspondent pas';
      return;
    }
    error.value = 'Veuillez remplir tous les champs et accepter les conditions';
    return;
  }

  try {
    isLoading.value = true;
    error.value = '';
    
    const user = await AuthService.signUp(email.value, password.value, displayName.value);
    
    // Créer le profil utilisateur
    if (user) {
      await UserService.createUser({
        uid: user.uid,
        email: user.email || '',
        displayName: displayName.value
      });
    }
    
    // La redirection est gérée par App.vue
  } catch (err: any) {
    error.value = err.message || 'Erreur lors de l\'inscription';
  } finally {
    isLoading.value = false;
  }
};

const signUpWithGoogle = async () => {
  // TODO: Implémenter l'inscription Google
  error.value = 'Inscription Google à implémenter';
};

const goBack = () => {
  router.back();
};

const goToLogin = () => {
  router.push('/login');
};
</script>

<style scoped>
.signup-page {
  --background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  min-height: 100vh;
}

.signup-container {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  padding: 20px;
}

.header-section {
  display: flex;
  justify-content: flex-start;
  margin-bottom: 20px;
}

.back-button {
  --color: white;
  font-size: 24px;
}

.brand-section {
  text-align: center;
  padding: 20px 0;
}

.logo-container {
  width: 60px;
  height: 60px;
  background: rgba(255, 255, 255, 0.2);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto 16px;
  backdrop-filter: blur(10px);
  border: 2px solid rgba(255, 255, 255, 0.3);
}

.logo-icon {
  font-size: 30px;
  color: white;
}

.app-title {
  font-size: 28px;
  font-weight: 700;
  color: white;
  margin-bottom: 8px;
  text-shadow: 0 2px 4px rgba(0, 0, 0, 0.3);
}

.app-subtitle {
  font-size: 14px;
  color: rgba(255, 255, 255, 0.9);
  font-weight: 300;
}

.form-section {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
}

.form-card {
  background: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(20px);
  border-radius: 24px;
  padding: 32px;
  width: 100%;
  max-width: 400px;
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.1);
  border: 1px solid rgba(255, 255, 255, 0.2);
}

.form-title {
  font-size: 28px;
  font-weight: 600;
  color: var(--text-primary);
  text-align: center;
  margin-bottom: 32px;
}

.form-group {
  margin-bottom: 20px;
}

.form-item {
  --background: transparent;
  --border-color: var(--border-color);
  --border-radius: 12px;
  --border-width: 2px;
  --border-style: solid;
  --padding-start: 16px;
  --padding-end: 16px;
  --padding-top: 16px;
  --padding-bottom: 16px;
  margin: 0;
  border-radius: 12px;
  transition: var(--transition);
}

.form-item:focus-within {
  --border-color: var(--primary-color);
  --border-width: 3px;
  transform: translateY(-2px);
  box-shadow: 0 8px 24px rgba(76, 175, 80, 0.2);
}

.checkbox-item {
  --border-width: 0;
  --padding-start: 0;
  --padding-end: 0;
  --padding-top: 8px;
  --padding-bottom: 8px;
}

.terms-checkbox {
  --size: 20px;
  --border-radius: 4px;
  margin-right: 12px;
}

.terms-label {
  font-size: 14px;
  color: var(--text-secondary);
  line-height: 1.4;
}

.input-icon {
  margin-right: 8px;
  color: var(--primary-color);
}

.form-input {
  --color: var(--text-primary);
  font-size: 16px;
  font-weight: 500;
}

.form-actions {
  margin-top: 32px;
}

.signup-button {
  height: 56px;
  font-size: 18px;
  font-weight: 600;
  --border-radius: 16px;
  --box-shadow: 0 8px 24px rgba(76, 175, 80, 0.3);
}

.signup-button:hover:not(:disabled) {
  --box-shadow: 0 12px 32px rgba(76, 175, 80, 0.4);
  transform: translateY(-2px);
}

.signup-button:disabled {
  --background: var(--border-color);
  --color: var(--text-secondary);
  cursor: not-allowed;
}

.error-message {
  display: flex;
  align-items: center;
  gap: 8px;
  background: rgba(244, 67, 54, 0.1);
  color: var(--danger-color);
  padding: 12px 16px;
  border-radius: 12px;
  margin-top: 16px;
  font-size: 14px;
  font-weight: 500;
}

.error-icon {
  font-size: 18px;
}

.divider {
  text-align: center;
  margin: 24px 0;
  position: relative;
}

.divider::before {
  content: '';
  position: absolute;
  top: 50%;
  left: 0;
  right: 0;
  height: 1px;
  background: var(--border-color);
}

.divider span {
  background: rgba(255, 255, 255, 0.95);
  padding: 0 16px;
  color: var(--text-secondary);
  font-size: 14px;
  font-weight: 500;
}

.google-button {
  height: 56px;
  font-size: 16px;
  font-weight: 600;
  --border-radius: 16px;
  --border-color: var(--border-color);
  --color: var(--text-primary);
}

.google-button:hover:not(:disabled) {
  --background: #f5f5f5;
  --border-color: var(--primary-color);
  --color: var(--primary-color);
}

.login-link {
  text-align: center;
  margin-top: 24px;
}

.login-link p {
  color: var(--text-secondary);
  margin-bottom: 8px;
  font-size: 14px;
}

.link-button {
  --color: var(--primary-color);
  font-weight: 600;
  font-size: 14px;
  text-decoration: underline;
}

.link-button:hover {
  --color: var(--primary-dark);
}

.footer {
  text-align: center;
  padding: 20px 0;
}

.footer-text {
  color: rgba(255, 255, 255, 0.8);
  font-size: 12px;
  line-height: 1.5;
}

/* Animations */
.fade-in-up {
  animation: fadeInUp 0.8s ease-out;
}

.slide-in-left {
  animation: slideInLeft 0.8s ease-out 0.2s both;
}

/* Responsive */
@media (max-width: 480px) {
  .signup-container {
    padding: 16px;
  }
  
  .form-card {
    padding: 24px;
  }
  
  .app-title {
    font-size: 24px;
  }
  
  .form-title {
    font-size: 24px;
  }
}

@media (min-width: 768px) {
  .form-card {
    padding: 40px;
  }
  
  .brand-section {
    padding: 40px 0;
  }
  
  .logo-container {
    width: 80px;
    height: 80px;
  }
  
  .logo-icon {
    font-size: 40px;
  }
}
</style>

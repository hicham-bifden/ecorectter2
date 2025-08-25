<template>
  <ion-page class="stock-page">
    <ion-content class="stock-content">
      <!-- Header de la page -->
      <div class="page-header">
        <div class="header-info">
          <h1 class="page-title">Stock Alimentaire</h1>
          <p class="page-subtitle">Gérez vos produits et évitez le gaspillage</p>
        </div>
        <ion-button 
          @click="openAddModal" 
          class="eco-button add-button"
          size="large"
        >
          <ion-icon :icon="add" slot="start"></ion-icon>
          Ajouter
        </ion-button>
      </div>

      <!-- Statistiques rapides -->
      <div class="quick-stats">
        <div class="stat-card">
          <ion-icon :icon="basket" class="stat-icon total"></ion-icon>
          <div class="stat-content">
            <h3>{{ totalProducts }}</h3>
            <p>Total</p>
          </div>
        </div>
        <div class="stat-card">
          <ion-icon :icon="warning" class="stat-icon expired"></ion-icon>
          <div class="stat-content">
            <h3>{{ expiredProducts }}</h3>
            <p>Périmés</p>
          </div>
        </div>
        <div class="stat-card">
          <ion-icon :icon="time" class="stat-icon expiring"></ion-icon>
          <div class="stat-content">
            <h3>{{ expiringSoonProducts }}</h3>
            <p>Expirent bientôt</p>
          </div>
        </div>
      </div>

      <!-- Barre de recherche et filtres -->
      <div class="search-filters-section">
        <ion-searchbar 
          v-model="searchTerm" 
          placeholder="Rechercher un produit..."
          class="search-bar"
          @ionInput="filterProducts"
        ></ion-searchbar>
        
        <div class="category-filters">
          <ion-chip 
            v-for="category in categories" 
            :key="category.value"
            :color="selectedCategory === category.value ? 'primary' : 'medium'"
            @click="filterByCategory(category.value)"
            class="filter-chip"
          >
            <ion-icon :icon="category.icon" slot="start"></ion-icon>
            {{ category.label }}
          </ion-chip>
        </div>
      </div>

      <!-- Liste des produits -->
      <div class="products-section">
        <div v-if="filteredProducts.length === 0" class="empty-state">
          <div class="empty-icon-container">
            <ion-icon :icon="basketOutline" class="empty-icon"></ion-icon>
          </div>
          <h3>Aucun produit trouvé</h3>
          <p v-if="searchTerm || selectedCategory !== 'all'">
            Aucun produit ne correspond à vos critères de recherche
          </p>
          <p v-else>
            Commencez par ajouter votre premier produit alimentaire
          </p>
          <ion-button 
            @click="openAddModal" 
            class="eco-button"
            fill="outline"
          >
            <ion-icon :icon="add" slot="start"></ion-icon>
            Ajouter un produit
          </ion-button>
        </div>

        <div v-else class="products-grid">
          <div 
            v-for="product in filteredProducts" 
            :key="product.id" 
            class="product-card"
            :class="getExpirationClass(product.expirationDate)"
          >
            <div class="product-header">
              <div class="product-title">
                <h3>{{ product.name }}</h3>
                <span class="product-category">{{ product.category }}</span>
              </div>
              <div class="product-actions">
                <ion-button @click="editProduct(product)" fill="clear" size="small" class="action-button">
                  <ion-icon :icon="create" slot="icon-only"></ion-icon>
                </ion-button>
                <ion-button @click="deleteProduct(product.id)" fill="clear" size="small" color="danger" class="action-button">
                  <ion-icon :icon="trash" slot="icon-only"></ion-icon>
                </ion-button>
              </div>
            </div>
            
            <div class="product-info">
              <div class="info-row">
                <ion-icon :icon="scale" class="info-icon"></ion-icon>
                <span>{{ product.quantity }} {{ product.unit }}</span>
              </div>
              <div class="info-row">
                <ion-icon :icon="calendar" class="info-icon"></ion-icon>
                <span>Achat: {{ formatDate(product.purchaseDate) }}</span>
              </div>
              <div class="info-row">
                <ion-icon :icon="warning" class="info-icon"></ion-icon>
                <span>Expire: {{ formatDate(product.expirationDate) }}</span>
              </div>
            </div>

            <div class="expiration-badge" :class="getExpirationClass(product.expirationDate)">
              {{ getExpirationText(product.expirationDate) }}
            </div>

            <div class="product-footer">
              <ion-button 
                @click="markAsConsumed(product.id)"
                fill="clear" 
                size="small" 
                class="consumed-button"
              >
                <ion-icon :icon="checkmarkCircle" slot="start"></ion-icon>
                Consommé
              </ion-button>
            </div>
          </div>
        </div>
      </div>

      <!-- Modal d'ajout/édition de produit -->
      <ion-modal :is-open="isModalOpen" @didDismiss="closeModal">
        <ion-header>
          <ion-toolbar>
            <ion-title>{{ editingProduct ? 'Modifier' : 'Ajouter' }} un produit</ion-title>
            <ion-buttons slot="end">
              <ion-button @click="closeModal">Fermer</ion-button>
            </ion-buttons>
          </ion-toolbar>
        </ion-header>
        
        <ion-content class="modal-content">
          <form @submit.prevent="saveProduct">
            <div class="form-group">
              <ion-item class="form-item">
                <ion-label position="stacked">Nom du produit *</ion-label>
                <ion-input 
                  v-model="productForm.name" 
                  placeholder="Ex: Tomates, Riz basmati..."
                  required
                  class="form-input"
                ></ion-input>
              </ion-item>
            </div>

            <div class="form-group">
              <ion-item class="form-item">
                <ion-label position="stacked">Catégorie *</ion-label>
                <ion-select 
                  v-model="productForm.category" 
                  placeholder="Sélectionner une catégorie" 
                  required
                  class="form-select"
                >
                  <ion-select-option value="frais">🥬 Frais</ion-select-option>
                  <ion-select-option value="sec">🌾 Sec</ion-select-option>
                  <ion-select-option value="surgelé">❄️ Surgelé</ion-select-option>
                  <ion-select-option value="conserves">🥫 Conserves</ion-select-option>
                  <ion-select-option value="épices">🧂 Épices</ion-select-option>
                </ion-select>
              </ion-item>
            </div>

            <div class="form-row">
              <div class="form-group half">
                <ion-item class="form-item">
                  <ion-label position="stacked">Quantité *</ion-label>
                  <ion-input 
                    v-model="productForm.quantity" 
                    type="number" 
                    min="0" 
                    step="0.1" 
                    required
                    class="form-input"
                  ></ion-input>
                </ion-item>
              </div>
              <div class="form-group half">
                <ion-item class="form-item">
                  <ion-label position="stacked">Unité *</ion-label>
                  <ion-select 
                    v-model="productForm.unit" 
                    placeholder="Unité" 
                    required
                    class="form-select"
                  >
                    <ion-select-option value="kg">kg</ion-select-option>
                    <ion-select-option value="g">g</ion-select-option>
                    <ion-select-option value="L">L</ion-select-option>
                    <ion-select-option value="ml">ml</ion-select-option>
                    <ion-select-option value="unités">unités</ion-select-option>
                    <ion-select-option value="paquets">paquets</ion-select-option>
                  </ion-select>
                </ion-item>
              </div>
            </div>

            <div class="form-row">
              <div class="form-group half">
                <ion-item class="form-item">
                  <ion-label position="stacked">Date d'achat *</ion-label>
                  <ion-datetime 
                    v-model="productForm.purchaseDate" 
                    presentation="date" 
                    required
                    class="form-datetime"
                  ></ion-datetime>
                </ion-item>
              </div>
              <div class="form-group half">
                <ion-item class="form-item">
                  <ion-label position="stacked">Date de péremption *</ion-label>
                  <ion-datetime 
                    v-model="productForm.expirationDate" 
                    presentation="date" 
                    required
                    class="form-datetime"
                  ></ion-datetime>
                </ion-item>
              </div>
            </div>

            <div class="form-actions">
              <ion-button 
                type="submit" 
                expand="block" 
                class="eco-button"
                :disabled="!isFormValid"
              >
                <ion-icon :icon="editingProduct ? create : add" slot="start"></ion-icon>
                {{ editingProduct ? 'Modifier' : 'Ajouter' }}
              </ion-button>
            </div>
          </form>
        </ion-content>
      </ion-modal>
    </ion-content>
  </ion-page>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue';
import { 
  IonPage, IonContent, IonButton, IonIcon, IonSearchbar, IonChip,
  IonModal, IonHeader, IonToolbar, IonTitle, IonButtons, IonItem,
  IonLabel, IonInput, IonSelect, IonSelectOption, IonDatetime
} from '@ionic/vue';
import { 
  add, basket, warning, time, create, trash, scale, calendar, 
  checkmarkCircle, basketOutline
} from 'ionicons/icons';
import { ProductService, AuthService } from '../services/firebase';
import type { Product } from '../types';

// Types
interface ProductForm {
  name: string;
  category: string;
  quantity: number;
  unit: string;
  purchaseDate: string;
  expirationDate: string;
}

interface Category {
  value: string;
  label: string;
  icon: string;
}

// État réactif
const products = ref<Product[]>([]);
const searchTerm = ref('');
const selectedCategory = ref('all');
const isModalOpen = ref(false);
const editingProduct = ref<Product | null>(null);
const productForm = ref<ProductForm>({
  name: '',
  category: '',
  quantity: 0,
  unit: '',
  purchaseDate: '',
  expirationDate: ''
});

// Catégories
const categories: Category[] = [
  { value: 'all', label: 'Tous', icon: 'basket' },
  { value: 'frais', label: 'Frais', icon: 'leaf' },
  { value: 'sec', label: 'Sec', icon: 'grain' },
  { value: 'surgelé', label: 'Surgelé', icon: 'snow' },
  { value: 'conserves', label: 'Conserves', icon: 'can' },
  { value: 'épices', label: 'Épices', icon: 'flask' }
];

// Computed
const filteredProducts = computed(() => {
  let filtered = products.value;
  
  if (searchTerm.value) {
    filtered = filtered.filter(product => 
      product.name.toLowerCase().includes(searchTerm.value.toLowerCase())
    );
  }
  
  if (selectedCategory.value !== 'all') {
    filtered = filtered.filter(product => product.category === selectedCategory.value);
  }
  
  return filtered.sort((a, b) => new Date(a.expirationDate).getTime() - new Date(b.expirationDate).getTime());
});

const totalProducts = computed(() => products.value.length);

const expiredProducts = computed(() => {
  const today = new Date();
  return products.value.filter(product => 
    new Date(product.expirationDate) < today
  ).length;
});

const expiringSoonProducts = computed(() => {
  const today = new Date();
  const threeDaysFromNow = new Date(today.getTime() + (3 * 24 * 60 * 60 * 1000));
  return products.value.filter(product => {
    const expiration = new Date(product.expirationDate);
    return expiration >= today && expiration <= threeDaysFromNow;
  }).length;
});

const isFormValid = computed(() => {
  return productForm.value.name && 
         productForm.value.category && 
         productForm.value.quantity > 0 && 
         productForm.value.unit && 
         productForm.value.purchaseDate && 
         productForm.value.expirationDate;
});

// Méthodes
const openAddModal = () => {
  editingProduct.value = null;
  resetForm();
  isModalOpen.value = true;
};

const editProduct = (product: Product) => {
  editingProduct.value = product;
  productForm.value = { ...product };
  isModalOpen.value = true;
};

const closeModal = () => {
  isModalOpen.value = false;
  resetForm();
};

const resetForm = () => {
  productForm.value = {
    name: '',
    category: '',
    quantity: 0,
    unit: '',
    purchaseDate: '',
    expirationDate: ''
  };
};

const saveProduct = async () => {
  try {
    const userId = AuthService.getCurrentUser()?.uid;
    if (!userId) throw new Error('Utilisateur non connecté');

    if (editingProduct.value) {
      // Modifier le produit existant
      await ProductService.updateProduct(editingProduct.value.id, productForm.value);
    } else {
      // Ajouter un nouveau produit
      await ProductService.addProduct({
        ...productForm.value,
        userId,
        isExcluded: false
      });
    }
    
    closeModal();
    loadProducts(); // Recharger la liste
  } catch (error) {
    console.error('Erreur lors de la sauvegarde:', error);
  }
};

const deleteProduct = async (id: string) => {
  try {
    await ProductService.deleteProduct(id);
    loadProducts(); // Recharger la liste
  } catch (error) {
    console.error('Erreur lors de la suppression:', error);
  }
};

const markAsConsumed = async (id: string) => {
  try {
    await ProductService.deleteProduct(id);
    loadProducts(); // Recharger la liste
  } catch (error) {
    console.error('Erreur lors du marquage comme consommé:', error);
  }
};

const filterByCategory = (category: string) => {
  selectedCategory.value = category;
};

const filterProducts = () => {
  // La logique de filtrage est gérée par le computed
};

const formatDate = (dateString: string) => {
  return new Date(dateString).toLocaleDateString('fr-FR');
};

const getExpirationClass = (expirationDate: string) => {
  const today = new Date();
  const expiration = new Date(expirationDate);
  const diffTime = expiration.getTime() - today.getTime();
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  
  if (diffDays < 0) return 'expired';
  if (diffDays <= 3) return 'expiring-soon';
  return 'ok';
};

const getExpirationText = (expirationDate: string) => {
  const today = new Date();
  const expiration = new Date(expirationDate);
  const diffTime = expiration.getTime() - today.getTime();
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  
  if (diffDays < 0) return 'Périmé';
  if (diffDays === 0) return 'Expire aujourd\'hui';
  if (diffDays === 1) return 'Expire demain';
  if (diffDays <= 3) return `${diffDays} jours`;
  return 'OK';
};

const loadProducts = async () => {
  try {
    const userId = AuthService.getCurrentUser()?.uid;
    if (userId) {
      products.value = await ProductService.getProducts(userId);
    }
  } catch (error) {
    console.error('Erreur lors du chargement des produits:', error);
  }
};

// Initialisation
onMounted(() => {
  loadProducts();
});
</script>

<style scoped>
.stock-page {
  --background: var(--background-light);
}

.stock-content {
  --background: var(--background-light);
}

.page-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 24px 20px;
  background: white;
  border-bottom: 1px solid var(--border-color);
}

.header-info h1 {
  margin: 0 0 8px 0;
  font-size: 28px;
  font-weight: 700;
  color: var(--text-primary);
}

.page-subtitle {
  margin: 0;
  color: var(--text-secondary);
  font-size: 16px;
}

.add-button {
  --background: var(--primary-color);
  --color: white;
  height: 48px;
  --border-radius: 12px;
  font-weight: 600;
}

.quick-stats {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;
  padding: 20px;
}

.stat-card {
  background: white;
  border-radius: 16px;
  padding: 20px;
  text-align: center;
  box-shadow: var(--shadow-light);
  transition: var(--transition);
}

.stat-card:hover {
  transform: translateY(-2px);
  box-shadow: var(--shadow-medium);
}

.stat-icon {
  font-size: 32px;
  margin-bottom: 12px;
}

.stat-icon.total {
  color: var(--primary-color);
}

.stat-icon.expired {
  color: var(--danger-color);
}

.stat-icon.expiring {
  color: var(--warning-color);
}

.stat-content h3 {
  margin: 0 0 4px 0;
  font-size: 24px;
  font-weight: 700;
  color: var(--text-primary);
}

.stat-content p {
  margin: 0;
  color: var(--text-secondary);
  font-size: 14px;
  font-weight: 500;
}

.search-filters-section {
  padding: 0 20px 20px;
  background: white;
  border-bottom: 1px solid var(--border-color);
}

.search-bar {
  margin-bottom: 16px;
  --background: var(--background-light);
  --border-radius: 12px;
  --box-shadow: var(--shadow-light);
}

.category-filters {
  display: flex;
  gap: 8px;
  overflow-x: auto;
  padding-bottom: 8px;
}

.filter-chip {
  --background: var(--background-light);
  --color: var(--text-secondary);
  font-weight: 500;
  white-space: nowrap;
}

.products-section {
  padding: 20px;
}

.empty-state {
  text-align: center;
  padding: 60px 20px;
  color: var(--text-secondary);
}

.empty-icon-container {
  width: 80px;
  height: 80px;
  background: var(--background-light);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto 20px;
}

.empty-icon {
  font-size: 40px;
  color: var(--border-color);
}

.empty-state h3 {
  margin: 0 0 12px 0;
  color: var(--text-primary);
  font-size: 20px;
  font-weight: 600;
}

.empty-state p {
  margin: 0 0 24px 0;
  line-height: 1.5;
}

.products-grid {
  display: grid;
  gap: 16px;
  grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
}

.product-card {
  background: white;
  border-radius: 16px;
  padding: 20px;
  box-shadow: var(--shadow-light);
  position: relative;
  border-left: 4px solid var(--primary-color);
  transition: var(--transition);
}

.product-card:hover {
  transform: translateY(-2px);
  box-shadow: var(--shadow-medium);
}

.product-card.expired {
  border-left-color: var(--danger-color);
}

.product-card.expiring-soon {
  border-left-color: var(--warning-color);
}

.product-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 16px;
}

.product-title h3 {
  margin: 0 0 4px 0;
  font-size: 18px;
  font-weight: 600;
  color: var(--text-primary);
}

.product-category {
  background: var(--background-light);
  color: var(--text-secondary);
  padding: 4px 8px;
  border-radius: 8px;
  font-size: 12px;
  font-weight: 500;
}

.product-actions {
  display: flex;
  gap: 4px;
}

.action-button {
  --color: var(--text-secondary);
  --background: transparent;
}

.action-button:hover {
  --color: var(--primary-color);
}

.product-info {
  display: flex;
  flex-direction: column;
  gap: 12px;
  margin-bottom: 16px;
}

.info-row {
  display: flex;
  align-items: center;
  gap: 8px;
  color: var(--text-secondary);
  font-size: 14px;
}

.info-icon {
  color: var(--primary-color);
  font-size: 16px;
}

.expiration-badge {
  position: absolute;
  top: 16px;
  right: 16px;
  padding: 4px 8px;
  border-radius: 12px;
  font-size: 12px;
  font-weight: 500;
  color: white;
}

.expiration-badge.expired {
  background: var(--danger-color);
}

.expiration-badge.expiring-soon {
  background: var(--warning-color);
}

.expiration-badge.ok {
  background: var(--success-color);
}

.product-footer {
  display: flex;
  justify-content: flex-end;
  margin-top: 16px;
  padding-top: 16px;
  border-top: 1px solid var(--border-color);
}

.consumed-button {
  --color: var(--success-color);
  --background: transparent;
  font-size: 14px;
  font-weight: 500;
}

.consumed-button:hover {
  --background: rgba(76, 175, 80, 0.1);
}

/* Modal */
.modal-content {
  padding: 20px;
}

.form-group {
  margin-bottom: 20px;
}

.form-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;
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

.form-input,
.form-select,
.form-datetime {
  --color: var(--text-primary);
  font-size: 16px;
  font-weight: 500;
}

.form-actions {
  margin-top: 32px;
}

.form-actions .eco-button {
  height: 56px;
  font-size: 18px;
  font-weight: 600;
  --border-radius: 16px;
}

/* Responsive */
@media (max-width: 768px) {
  .page-header {
    flex-direction: column;
    gap: 16px;
    align-items: stretch;
    text-align: center;
  }
  
  .add-button {
    align-self: center;
  }
  
  .quick-stats {
    grid-template-columns: 1fr;
    gap: 12px;
    padding: 16px;
  }
  
  .products-grid {
    grid-template-columns: 1fr;
  }
  
  .form-row {
    grid-template-columns: 1fr;
    gap: 0;
  }
}

@media (min-width: 1024px) {
  .products-grid {
    grid-template-columns: repeat(auto-fill, minmax(380px, 1fr));
  }
}
</style>

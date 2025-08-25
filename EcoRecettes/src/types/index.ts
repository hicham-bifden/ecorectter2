// Types pour les produits alimentaires
export interface Product {
  id: string;
  name: string;
  category: 'frais' | 'sec' | 'surgelé' | 'conserves' | 'épices';
  quantity: number;
  unit: string;
  purchaseDate: Date;
  expirationDate: Date;
  userId: string;
  isExcluded: boolean;
  createdAt: Date;
  updatedAt: Date;
}

// Types pour les recettes
export interface Recipe {
  id: string;
  title: string;
  description: string;
  ingredients: RecipeIngredient[];
  instructions: string[];
  prepTime: number;
  cookTime: number;
  difficulty: 'facile' | 'moyen' | 'difficile';
  mealType: 'entrée' | 'plat' | 'dessert' | 'boisson';
  cuisine: string;
  tags: string[];
  imageUrl?: string;
  userId: string;
  isFavorite: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface RecipeIngredient {
  productId: string;
  name: string;
  quantity: number;
  unit: string;
  isOptional: boolean;
}

// Types pour les filtres de recettes
export interface RecipeFilters {
  prepTime: number;
  difficulty: string;
  mealType: string;
  cuisine: string;
  dietaryRestrictions: string[];
  maxIngredients: number;
}

// Types pour les préférences utilisateur
export interface UserPreferences {
  userId: string;
  dietaryRestrictions: string[];
  allergies: string[];
  cuisinePreferences: string[];
  difficultyPreference: string;
  maxPrepTime: number;
  notifications: {
    expirationAlerts: boolean;
    recipeSuggestions: boolean;
    weeklyReports: boolean;
  };
}

// Types pour les statistiques
export interface UserStats {
  userId: string;
  totalProducts: number;
  expiredProducts: number;
  consumedProducts: number;
  wastedProducts: number;
  favoriteRecipes: number;
  totalRecipesGenerated: number;
  lastUpdated: Date;
}

// Types pour l'authentification
export interface User {
  uid: string;
  email: string;
  displayName?: string;
  photoURL?: string;
  householdId?: string;
  createdAt: Date;
  lastLogin: Date;
}

// Types pour les ménages
export interface Household {
  id: string;
  name: string;
  members: string[];
  ownerId: string;
  createdAt: Date;
  updatedAt: Date;
}

// Types pour les notifications
export interface Notification {
  id: string;
  userId: string;
  type: 'expiration' | 'recipe' | 'system';
  title: string;
  message: string;
  isRead: boolean;
  createdAt: Date;
  data?: any;
}

// Types pour l'IA
export interface AIRecipeRequest {
  ingredients: string[];
  dietaryRestrictions: string[];
  cuisine: string;
  difficulty: string;
  maxPrepTime: number;
  mealType: string;
}

export interface AIRecipeResponse {
  recipe: Recipe;
  confidence: number;
  alternatives: Recipe[];
}

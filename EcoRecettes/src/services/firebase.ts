import { 
  collection, 
  doc, 
  addDoc, 
  updateDoc, 
  deleteDoc, 
  getDocs, 
  getDoc, 
  query, 
  where, 
  orderBy, 
  limit,
  Timestamp,
  serverTimestamp 
} from 'firebase/firestore';
import { 
  signInWithEmailAndPassword, 
  createUserWithEmailAndPassword, 
  signOut, 
  onAuthStateChanged,
  User as FirebaseUser 
} from 'firebase/auth';
import { db, auth } from '../firebase/config';
import type { 
  Product, 
  Recipe, 
  User, 
  UserPreferences, 
  UserStats, 
  Household,
  Notification 
} from '../types';

// Service d'authentification
export class AuthService {
  static async signIn(email: string, password: string) {
    try {
      const userCredential = await signInWithEmailAndPassword(auth, email, password);
      return userCredential.user;
    } catch (error) {
      throw new Error('Erreur de connexion: ' + error);
    }
  }

  static async signUp(email: string, password: string, displayName: string) {
    try {
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      await updateDoc(doc(db, 'users', userCredential.user.uid), {
        displayName,
        createdAt: serverTimestamp(),
        lastLogin: serverTimestamp()
      });
      return userCredential.user;
    } catch (error) {
      throw new Error('Erreur d\'inscription: ' + error);
    }
  }

  static async signOut() {
    try {
      await signOut(auth);
    } catch (error) {
      throw new Error('Erreur de déconnexion: ' + error);
    }
  }

  static onAuthStateChanged(callback: (user: FirebaseUser | null) => void) {
    return onAuthStateChanged(auth, callback);
  }

  static getCurrentUser() {
    return auth.currentUser;
  }
}

// Service de gestion des produits
export class ProductService {
  static async addProduct(product: Omit<Product, 'id' | 'createdAt' | 'updatedAt'>) {
    try {
      const docRef = await addDoc(collection(db, 'products'), {
        ...product,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp()
      });
      return docRef.id;
    } catch (error) {
      throw new Error('Erreur lors de l\'ajout du produit: ' + error);
    }
  }

  static async updateProduct(id: string, updates: Partial<Product>) {
    try {
      const productRef = doc(db, 'products', id);
      await updateDoc(productRef, {
        ...updates,
        updatedAt: serverTimestamp()
      });
    } catch (error) {
      throw new Error('Erreur lors de la mise à jour du produit: ' + error);
    }
  }

  static async deleteProduct(id: string) {
    try {
      await deleteDoc(doc(db, 'products', id));
    } catch (error) {
      throw new Error('Erreur lors de la suppression du produit: ' + error);
    }
  }

  static async getProducts(userId: string): Promise<Product[]> {
    try {
      const q = query(
        collection(db, 'products'),
        where('userId', '==', userId),
        orderBy('expirationDate', 'asc')
      );
      const querySnapshot = await getDocs(q);
      return querySnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data(),
        purchaseDate: doc.data().purchaseDate?.toDate() || new Date(),
        expirationDate: doc.data().expirationDate?.toDate() || new Date(),
        createdAt: doc.data().createdAt?.toDate() || new Date(),
        updatedAt: doc.data().updatedAt?.toDate() || new Date()
      })) as Product[];
    } catch (error) {
      throw new Error('Erreur lors de la récupération des produits: ' + error);
    }
  }

  static async getExpiringProducts(userId: string, days: number = 3): Promise<Product[]> {
    try {
      const products = await this.getProducts(userId);
      const now = new Date();
      const futureDate = new Date(now.getTime() + (days * 24 * 60 * 60 * 1000));
      
      return products.filter(product => 
        product.expirationDate <= futureDate && product.expirationDate >= now
      );
    } catch (error) {
      throw new Error('Erreur lors de la récupération des produits expirant: ' + error);
    }
  }
}

// Service de gestion des recettes
export class RecipeService {
  static async addRecipe(recipe: Omit<Recipe, 'id' | 'createdAt' | 'updatedAt'>) {
    try {
      const docRef = await addDoc(collection(db, 'recipes'), {
        ...recipe,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp()
      });
      return docRef.id;
    } catch (error) {
      throw new Error('Erreur lors de l\'ajout de la recette: ' + error);
    }
  }

  static async updateRecipe(id: string, updates: Partial<Recipe>) {
    try {
      const recipeRef = doc(db, 'recipes', id);
      await updateDoc(recipeRef, {
        ...updates,
        updatedAt: serverTimestamp()
      });
    } catch (error) {
      throw new Error('Erreur lors de la mise à jour de la recette: ' + error);
    }
  }

  static async deleteRecipe(id: string) {
    try {
      await deleteDoc(doc(db, 'recipes', id));
    } catch (error) {
      throw new Error('Erreur lors de la suppression de la recette: ' + error);
    }
  }

  static async getRecipes(userId: string): Promise<Recipe[]> {
    try {
      const q = query(
        collection(db, 'recipes'),
        where('userId', '==', userId),
        orderBy('createdAt', 'desc')
      );
      const querySnapshot = await getDocs(q);
      return querySnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data(),
        createdAt: doc.data().createdAt?.toDate() || new Date(),
        updatedAt: doc.data().updatedAt?.toDate() || new Date()
      })) as Recipe[];
    } catch (error) {
      throw new Error('Erreur lors de la récupération des recettes: ' + error);
    }
  }

  static async getFavoriteRecipes(userId: string): Promise<Recipe[]> {
    try {
      const q = query(
        collection(db, 'recipes'),
        where('userId', '==', userId),
        where('isFavorite', '==', true),
        orderBy('createdAt', 'desc')
      );
      const querySnapshot = await getDocs(q);
      return querySnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data(),
        createdAt: doc.data().createdAt?.toDate() || new Date(),
        updatedAt: doc.data().updatedAt?.toDate() || new Date()
      })) as Recipe[];
    } catch (error) {
      throw new Error('Erreur lors de la récupération des recettes favorites: ' + error);
    }
  }
}

// Service de gestion des utilisateurs
export class UserService {
  static async createUser(userData: Omit<User, 'uid' | 'createdAt' | 'lastLogin'>) {
    try {
      const userRef = doc(db, 'users', userData.uid);
      await updateDoc(userRef, {
        ...userData,
        createdAt: serverTimestamp(),
        lastLogin: serverTimestamp()
      });
    } catch (error) {
      throw new Error('Erreur lors de la création de l\'utilisateur: ' + error);
    }
  }

  static async updateUser(uid: string, updates: Partial<User>) {
    try {
      const userRef = doc(db, 'users', uid);
      await updateDoc(userRef, updates);
    } catch (error) {
      throw new Error('Erreur lors de la mise à jour de l\'utilisateur: ' + error);
    }
  }

  static async getUser(uid: string): Promise<User | null> {
    try {
      const userDoc = await getDoc(doc(db, 'users', uid));
      if (userDoc.exists()) {
        const data = userDoc.data();
        return {
          uid: userDoc.id,
          ...data,
          createdAt: data.createdAt?.toDate() || new Date(),
          lastLogin: data.lastLogin?.toDate() || new Date()
        } as User;
      }
      return null;
    } catch (error) {
      throw new Error('Erreur lors de la récupération de l\'utilisateur: ' + error);
    }
  }
}

// Service de gestion des préférences
export class PreferencesService {
  static async savePreferences(preferences: Omit<UserPreferences, 'userId'>) {
    try {
      const userId = auth.currentUser?.uid;
      if (!userId) throw new Error('Utilisateur non connecté');
      
      const userRef = doc(db, 'users', userId);
      await updateDoc(userRef, {
        preferences: {
          ...preferences,
          userId
        }
      });
    } catch (error) {
      throw new Error('Erreur lors de la sauvegarde des préférences: ' + error);
    }
  }

  static async getPreferences(): Promise<UserPreferences | null> {
    try {
      const userId = auth.currentUser?.uid;
      if (!userId) throw new Error('Utilisateur non connecté');
      
      const userDoc = await getDoc(doc(db, 'users', userId));
      if (userDoc.exists()) {
        return userDoc.data().preferences || null;
      }
      return null;
    } catch (error) {
      throw new Error('Erreur lors de la récupération des préférences: ' + error);
    }
  }
}

// Service de gestion des statistiques
export class StatsService {
  static async updateStats(stats: Partial<UserStats>) {
    try {
      const userId = auth.currentUser?.uid;
      if (!userId) throw new Error('Utilisateur non connecté');
      
      const statsRef = doc(db, 'userStats', userId);
      await updateDoc(statsRef, {
        ...stats,
        userId,
        lastUpdated: serverTimestamp()
      });
    } catch (error) {
      throw new Error('Erreur lors de la mise à jour des statistiques: ' + error);
    }
  }

  static async getStats(): Promise<UserStats | null> {
    try {
      const userId = auth.currentUser?.uid;
      if (!userId) throw new Error('Utilisateur non connecté');
      
      const statsDoc = await getDoc(doc(db, 'userStats', userId));
      if (statsDoc.exists()) {
        const data = statsDoc.data();
        return {
          ...data,
          lastUpdated: data.lastUpdated?.toDate() || new Date()
        } as UserStats;
      }
      return null;
    } catch (error) {
      throw new Error('Erreur lors de la récupération des statistiques: ' + error);
    }
  }
}

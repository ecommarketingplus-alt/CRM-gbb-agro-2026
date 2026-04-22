import { db } from "../config/firebase";
import {
  collection,
  doc,
  getDocs,
  getDoc,
  setDoc,
  updateDoc,
  query,
  where,
  orderBy,
  Timestamp
} from "firebase/firestore";

const COLLECTION = "stock";

// Récupérer tout le stock
export const getAllStock = async () => {
  try {
    const querySnapshot = await getDocs(collection(db, COLLECTION));
    const stock = [];
    querySnapshot.forEach((doc) => {
      stock.push({ id: doc.id, ...doc.data() });
    });
    return stock;
  } catch (error) {
    console.error("Erreur récupération stock:", error);
    throw error;
  }
};

// Récupérer le stock d'un produit
export const getStockByProductId = async (productId) => {
  try {
    const docRef = doc(db, COLLECTION, productId);
    const docSnap = await getDoc(docRef);
    return docSnap.exists() ? { id: docSnap.id, ...docSnap.data() } : null;
  } catch (error) {
    console.error("Erreur récupération produit:", error);
    throw error;
  }
};

// Mettre à jour le stock
export const updateStock = async (productId, type, quantite, note = "") => {
  try {
    const docRef = doc(db, COLLECTION, productId);
    const docSnap = await getDoc(docRef);
    
    let newDisponible = 0;
    let newEcoulé = 0;
    
    if (!docSnap.exists()) {
      // Créer le stock si inexistant
      if (type === "ajout") {
        newDisponible = quantite;
      }
      await setDoc(docRef, {
        productId,
        disponible: newDisponible,
        ecoulé: newEcoulé,
        createdAt: Timestamp.now(),
        updatedAt: Timestamp.now(),
        historique: [{
          type,
          quantite,
          note,
          date: Timestamp.now()
        }]
      });
    } else {
      const currentData = docSnap.data();
      newDisponible = currentData.disponible || 0;
      newEcoulé = currentData.ecoulé || 0;
      
      switch (type) {
        case "ajout":
          newDisponible += quantite;
          break;
        case "retrait":
          newDisponible = Math.max(0, newDisponible - quantite);
          break;
        case "ecoulé":
          newEcoulé += quantite;
          newDisponible = Math.max(0, newDisponible - quantite);
          break;
        default:
          break;
      }
      
      const historique = [...(currentData.historique || []), {
        type,
        quantite,
        note,
        date: Timestamp.now(),
        ancienDisponible: currentData.disponible,
        nouveauDisponible: newDisponible
      }];
      
      await updateDoc(docRef, {
        disponible: newDisponible,
        ecoulé: newEcoulé,
        updatedAt: Timestamp.now(),
        historique
      });
    }
    
    return { disponible: newDisponible, ecoulé: newEcoulé };
  } catch (error) {
    console.error("Erreur mise à jour stock:", error);
    throw error;
  }
};

// Obtenir l'historique des mouvements
export const getStockHistory = async (productId, limit = 50) => {
  try {
    const docRef = doc(db, COLLECTION, productId);
    const docSnap = await getDoc(docRef);
    if (docSnap.exists()) {
      const historique = docSnap.data().historique || [];
      return historique.slice(-limit).reverse();
    }
    return [];
  } catch (error) {
    console.error("Erreur récupération historique:", error);
    throw error;
  }
};

// Obtenir les produits avec stock bas
export const getLowStockProducts = async (seuil = 100) => {
  try {
    const allStock = await getAllStock();
    return allStock.filter(item => (item.disponible || 0) < seuil);
  } catch (error) {
    console.error("Erreur récupération stock bas:", error);
    throw error;
  }
};
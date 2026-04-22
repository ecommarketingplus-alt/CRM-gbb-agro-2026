import { db } from "../config/firebase";
import {
  collection,
  doc,
  getDocs,
  getDoc,
  addDoc,
  updateDoc,
  deleteDoc,
  query,
  where,
  orderBy,
  Timestamp
} from "firebase/firestore";

const COLLECTION = "commandes";

// Récupérer toutes les commandes
export const getAllCommandes = async () => {
  try {
    const querySnapshot = await getDocs(collection(db, COLLECTION));
    const commandes = [];
    querySnapshot.forEach((doc) => {
      commandes.push({ id: doc.id, ...doc.data() });
    });
    return commandes;
  } catch (error) {
    console.error("Erreur récupération commandes:", error);
    throw error;
  }
};

// Récupérer une commande par ID
export const getCommandeById = async (commandeId) => {
  try {
    const docRef = doc(db, COLLECTION, commandeId);
    const docSnap = await getDoc(docRef);
    return docSnap.exists() ? { id: docSnap.id, ...docSnap.data() } : null;
  } catch (error) {
    console.error("Erreur récupération commande:", error);
    throw error;
  }
};

// Récupérer les commandes par commercial
export const getCommandesByCommercial = async (commercialId) => {
  try {
    const q = query(collection(db, COLLECTION), where("commercialId", "==", commercialId));
    const querySnapshot = await getDocs(q);
    const commandes = [];
    querySnapshot.forEach((doc) => {
      commandes.push({ id: doc.id, ...doc.data() });
    });
    return commandes;
  } catch (error) {
    console.error("Erreur récupération commandes par commercial:", error);
    throw error;
  }
};

// Récupérer les commandes par statut
export const getCommandesByStatus = async (status) => {
  try {
    const q = query(collection(db, COLLECTION), where("status", "==", status));
    const querySnapshot = await getDocs(q);
    const commandes = [];
    querySnapshot.forEach((doc) => {
      commandes.push({ id: doc.id, ...doc.data() });
    });
    return commandes;
  } catch (error) {
    console.error("Erreur récupération commandes par statut:", error);
    throw error;
  }
};

// Récupérer les commandes par client
export const getCommandesByClient = async (clientId, clientType) => {
  try {
    const q = query(
      collection(db, COLLECTION), 
      where("clientId", "==", clientId),
      where("clientType", "==", clientType)
    );
    const querySnapshot = await getDocs(q);
    const commandes = [];
    querySnapshot.forEach((doc) => {
      commandes.push({ id: doc.id, ...doc.data() });
    });
    return commandes;
  } catch (error) {
    console.error("Erreur récupération commandes par client:", error);
    throw error;
  }
};

// Ajouter une commande
export const addCommande = async (commandeData) => {
  try {
    const newCommande = {
      ...commandeData,
      status: "en_attente",
      createdAt: Timestamp.now(),
      updatedAt: Timestamp.now()
    };
    const docRef = await addDoc(collection(db, COLLECTION), newCommande);
    return { id: docRef.id, ...newCommande };
  } catch (error) {
    console.error("Erreur ajout commande:", error);
    throw error;
  }
};

// Marquer une commande comme livrée
export const marquerCommandeLivree = async (commandeId) => {
  try {
    const docRef = doc(db, COLLECTION, commandeId);
    await updateDoc(docRef, {
      status: "livrée",
      dateLivraison: Timestamp.now(),
      updatedAt: Timestamp.now()
    });
    return true;
  } catch (error) {
    console.error("Erreur mise à jour commande:", error);
    throw error;
  }
};

// Calculer le CA total
export const getCATotal = async () => {
  try {
    const commandes = await getAllCommandes();
    return commandes
      .filter(c => c.status === "livrée")
      .reduce((total, c) => total + (c.montant || 0), 0);
  } catch (error) {
    console.error("Erreur calcul CA total:", error);
    throw error;
  }
};

// Calculer le CA par période
export const getCAPeriod = async (startDate, endDate) => {
  try {
    const commandes = await getAllCommandes();
    return commandes
      .filter(c => c.status === "livrée" && c.date >= startDate && c.date <= endDate)
      .reduce((total, c) => total + (c.montant || 0), 0);
  } catch (error) {
    console.error("Erreur calcul CA période:", error);
    throw error;
  }
};

// Mettre à jour une commande
export const updateCommande = async (commandeId, data) => {
  try {
    const docRef = doc(db, COLLECTION, commandeId);
    await updateDoc(docRef, {
      ...data,
      updatedAt: Timestamp.now()
    });
    return { id: commandeId, ...data };
  } catch (error) {
    console.error("Erreur mise à jour commande:", error);
    throw error;
  }
};

// Supprimer une commande
export const deleteCommande = async (commandeId) => {
  try {
    await deleteDoc(doc(db, COLLECTION, commandeId));
    return true;
  } catch (error) {
    console.error("Erreur suppression commande:", error);
    throw error;
  }
};
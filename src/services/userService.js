import { db } from "../config/firebase";
import {
  collection,
  doc,
  getDocs,
  getDoc,
  setDoc,
  updateDoc,
  deleteDoc,
  query,
  where
} from "firebase/firestore";

const COLLECTION = "users";

// Récupérer tous les utilisateurs
export const getAllUsers = async () => {
  try {
    const querySnapshot = await getDocs(collection(db, COLLECTION));
    const users = [];
    querySnapshot.forEach((doc) => {
      users.push({ id: doc.id, ...doc.data() });
    });
    return users;
  } catch (error) {
    console.error("Erreur récupération utilisateurs:", error);
    throw error;
  }
};

// Récupérer un utilisateur par ID
export const getUserById = async (userId) => {
  try {
    const docRef = doc(db, COLLECTION, userId);
    const docSnap = await getDoc(docRef);
    return docSnap.exists() ? { id: docSnap.id, ...docSnap.data() } : null;
  } catch (error) {
    console.error("Erreur récupération utilisateur:", error);
    throw error;
  }
};

// Récupérer les commerciaux
export const getCommerciaux = async () => {
  try {
    const q = query(collection(db, COLLECTION), where("role", "==", "commercial"));
    const querySnapshot = await getDocs(q);
    const commerciaux = [];
    querySnapshot.forEach((doc) => {
      commerciaux.push({ id: doc.id, ...doc.data() });
    });
    return commerciaux;
  } catch (error) {
    console.error("Erreur récupération commerciaux:", error);
    throw error;
  }
};

// Récupérer le manager
export const getManager = async () => {
  try {
    const q = query(collection(db, COLLECTION), where("role", "==", "manager"));
    const querySnapshot = await getDocs(q);
    const managers = [];
    querySnapshot.forEach((doc) => {
      managers.push({ id: doc.id, ...doc.data() });
    });
    return managers[0] || null;
  } catch (error) {
    console.error("Erreur récupération manager:", error);
    throw error;
  }
};

// Mettre à jour un utilisateur
export const updateUser = async (userId, data) => {
  try {
    const docRef = doc(db, COLLECTION, userId);
    await updateDoc(docRef, {
      ...data,
      updatedAt: new Date().toISOString()
    });
    return { id: userId, ...data };
  } catch (error) {
    console.error("Erreur mise à jour utilisateur:", error);
    throw error;
  }
};

// Supprimer un utilisateur
export const deleteUser = async (userId) => {
  try {
    await deleteDoc(doc(db, COLLECTION, userId));
    return true;
  } catch (error) {
    console.error("Erreur suppression utilisateur:", error);
    throw error;
  }
};

// Mettre à jour l'objectif CA d'un commercial
export const updateObjectifCA = async (userId, objectifCA) => {
  try {
    const docRef = doc(db, COLLECTION, userId);
    await updateDoc(docRef, {
      objectifCA,
      updatedAt: new Date().toISOString()
    });
    return { id: userId, objectifCA };
  } catch (error) {
    console.error("Erreur mise à jour objectif:", error);
    throw error;
  }
};

// Classement des commerciaux par CA
export const getCommercialRanking = async (caData) => {
  try {
    const commerciaux = await getCommerciaux();
    const ranking = commerciaux.map(com => ({
      ...com,
      ca: caData[com.id] || 0
    }));
    return ranking.sort((a, b) => b.ca - a.ca);
  } catch (error) {
    console.error("Erreur classement commerciaux:", error);
    throw error;
  }
};
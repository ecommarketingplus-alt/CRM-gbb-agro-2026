import { db } from "../config/firebase";
import {
  collection,
  doc,
  getDocs,
  getDoc,
  addDoc,
  setDoc,
  updateDoc,
  deleteDoc,
  query,
  where,
  Timestamp
} from "firebase/firestore";

const COLLECTION = "clients";

// Récupérer tous les clients
export const getAllClients = async () => {
  try {
    const querySnapshot = await getDocs(collection(db, COLLECTION));
    const clients = [];
    querySnapshot.forEach((doc) => {
      clients.push({ id: doc.id, ...doc.data() });
    });
    return clients;
  } catch (error) {
    console.error("Erreur récupération clients:", error);
    throw error;
  }
};

// Récupérer un client par ID
export const getClientById = async (clientId) => {
  try {
    const docRef = doc(db, COLLECTION, clientId);
    const docSnap = await getDoc(docRef);
    return docSnap.exists() ? { id: docSnap.id, ...docSnap.data() } : null;
  } catch (error) {
    console.error("Erreur récupération client:", error);
    throw error;
  }
};

// Récupérer les clients par commercial
export const getClientsByCommercial = async (commercialId) => {
  try {
    const q = query(collection(db, COLLECTION), where("commercialId", "==", commercialId));
    const querySnapshot = await getDocs(q);
    const clients = [];
    querySnapshot.forEach((doc) => {
      clients.push({ id: doc.id, ...doc.data() });
    });
    return clients;
  } catch (error) {
    console.error("Erreur récupération clients par commercial:", error);
    throw error;
  }
};

// Récupérer les clients par zone
export const getClientsByZone = async (zone) => {
  try {
    const q = query(collection(db, COLLECTION), where("zone", "==", zone));
    const querySnapshot = await getDocs(q);
    const clients = [];
    querySnapshot.forEach((doc) => {
      clients.push({ id: doc.id, ...doc.data() });
    });
    return clients;
  } catch (error) {
    console.error("Erreur récupération clients par zone:", error);
    throw error;
  }
};

// Récupérer les clients par type
export const getClientsByType = async (type) => {
  try {
    const q = query(collection(db, COLLECTION), where("type", "==", type));
    const querySnapshot = await getDocs(q);
    const clients = [];
    querySnapshot.forEach((doc) => {
      clients.push({ id: doc.id, ...doc.data() });
    });
    return clients;
  } catch (error) {
    console.error("Erreur récupération clients par type:", error);
    throw error;
  }
};

// Ajouter un client
export const addClient = async (clientData) => {
  try {
    const newClient = {
      ...clientData,
      createdAt: Timestamp.now(),
      updatedAt: Timestamp.now()
    };
    const docRef = await addDoc(collection(db, COLLECTION), newClient);
    return { id: docRef.id, ...newClient };
  } catch (error) {
    console.error("Erreur ajout client:", error);
    throw error;
  }
};

// Mettre à jour un client
export const updateClient = async (clientId, data) => {
  try {
    const docRef = doc(db, COLLECTION, clientId);
    await updateDoc(docRef, {
      ...data,
      updatedAt: Timestamp.now()
    });
    return { id: clientId, ...data };
  } catch (error) {
    console.error("Erreur mise à jour client:", error);
    throw error;
  }
};

// Supprimer un client
export const deleteClient = async (clientId) => {
  try {
    await deleteDoc(doc(db, COLLECTION, clientId));
    return true;
  } catch (error) {
    console.error("Erreur suppression client:", error);
    throw error;
  }
};

// Compter les clients
export const countClients = async () => {
  try {
    const querySnapshot = await getDocs(collection(db, COLLECTION));
    return querySnapshot.size;
  } catch (error) {
    console.error("Erreur comptage clients:", error);
    throw error;
  }
};
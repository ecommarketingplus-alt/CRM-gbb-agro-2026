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
  Timestamp
} from "firebase/firestore";

const COLLECTION = "prospects";

// Récupérer tous les prospects
export const getAllProspects = async () => {
  try {
    const querySnapshot = await getDocs(collection(db, COLLECTION));
    const prospects = [];
    querySnapshot.forEach((doc) => {
      prospects.push({ id: doc.id, ...doc.data() });
    });
    return prospects;
  } catch (error) {
    console.error("Erreur récupération prospects:", error);
    throw error;
  }
};

// Récupérer un prospect par ID
export const getProspectById = async (prospectId) => {
  try {
    const docRef = doc(db, COLLECTION, prospectId);
    const docSnap = await getDoc(docRef);
    return docSnap.exists() ? { id: docSnap.id, ...docSnap.data() } : null;
  } catch (error) {
    console.error("Erreur récupération prospect:", error);
    throw error;
  }
};

// Récupérer les prospects par commercial
export const getProspectsByCommercial = async (commercialId) => {
  try {
    const q = query(collection(db, COLLECTION), where("commercialId", "==", commercialId));
    const querySnapshot = await getDocs(q);
    const prospects = [];
    querySnapshot.forEach((doc) => {
      prospects.push({ id: doc.id, ...doc.data() });
    });
    return prospects;
  } catch (error) {
    console.error("Erreur récupération prospects par commercial:", error);
    throw error;
  }
};

// Récupérer les prospects par source
export const getProspectsBySource = async (source) => {
  try {
    const q = query(collection(db, COLLECTION), where("source", "==", source));
    const querySnapshot = await getDocs(q);
    const prospects = [];
    querySnapshot.forEach((doc) => {
      prospects.push({ id: doc.id, ...doc.data() });
    });
    return prospects;
  } catch (error) {
    console.error("Erreur récupération prospects par source:", error);
    throw error;
  }
};

// Récupérer les prospects par statut
export const getProspectsByStatus = async (status) => {
  try {
    const q = query(collection(db, COLLECTION), where("status", "==", status));
    const querySnapshot = await getDocs(q);
    const prospects = [];
    querySnapshot.forEach((doc) => {
      prospects.push({ id: doc.id, ...doc.data() });
    });
    return prospects;
  } catch (error) {
    console.error("Erreur récupération prospects par statut:", error);
    throw error;
  }
};

// Ajouter un prospect
export const addProspect = async (prospectData) => {
  try {
    const newProspect = {
      ...prospectData,
      status: "en_cours",
      date: new Date().toISOString().split("T")[0],
      createdAt: Timestamp.now(),
      updatedAt: Timestamp.now()
    };
    const docRef = await addDoc(collection(db, COLLECTION), newProspect);
    return { id: docRef.id, ...newProspect };
  } catch (error) {
    console.error("Erreur ajout prospect:", error);
    throw error;
  }
};

// Convertir un prospect en client
export const convertProspectToClient = async (prospectId) => {
  try {
    const docRef = doc(db, COLLECTION, prospectId);
    await updateDoc(docRef, {
      status: "converti",
      convertedAt: Timestamp.now(),
      updatedAt: Timestamp.now()
    });
    return true;
  } catch (error) {
    console.error("Erreur conversion prospect:", error);
    throw error;
  }
};

// Mettre à jour un prospect
export const updateProspect = async (prospectId, data) => {
  try {
    const docRef = doc(db, COLLECTION, prospectId);
    await updateDoc(docRef, {
      ...data,
      updatedAt: Timestamp.now()
    });
    return { id: prospectId, ...data };
  } catch (error) {
    console.error("Erreur mise à jour prospect:", error);
    throw error;
  }
};

// Supprimer un prospect
export const deleteProspect = async (prospectId) => {
  try {
    await deleteDoc(doc(db, COLLECTION, prospectId));
    return true;
  } catch (error) {
    console.error("Erreur suppression prospect:", error);
    throw error;
  }
};

// Compter les prospects par source
export const countProspectsBySource = async () => {
  try {
    const prospects = await getAllProspects();
    return {
      terrain: prospects.filter(p => p.source === "terrain").length,
      ads: prospects.filter(p => p.source === "ads").length
    };
  } catch (error) {
    console.error("Erreur comptage prospects par source:", error);
    throw error;
  }
};

// Taux de conversion
export const getTauxConversion = async () => {
  try {
    const prospects = await getAllProspects();
    const total = prospects.length;
    const convertis = prospects.filter(p => p.status === "converti").length;
    return total > 0 ? (convertis / total) * 100 : 0;
  } catch (error) {
    console.error("Erreur calcul taux conversion:", error);
    throw error;
  }
};
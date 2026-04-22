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

const COLLECTION = "commercialZones";

// Récupérer toutes les zones visitées
export const getAllZones = async () => {
  try {
    const querySnapshot = await getDocs(collection(db, COLLECTION));
    const zones = [];
    querySnapshot.forEach((doc) => {
      zones.push({ id: doc.id, ...doc.data() });
    });
    return zones;
  } catch (error) {
    console.error("Erreur récupération zones:", error);
    throw error;
  }
};

// Récupérer une zone par ID
export const getZoneById = async (zoneId) => {
  try {
    const docRef = doc(db, COLLECTION, zoneId);
    const docSnap = await getDoc(docRef);
    return docSnap.exists() ? { id: docSnap.id, ...docSnap.data() } : null;
  } catch (error) {
    console.error("Erreur récupération zone:", error);
    throw error;
  }
};

// Récupérer les zones par commercial
export const getZonesByCommercial = async (commercialId) => {
  try {
    const q = query(collection(db, COLLECTION), where("commercialId", "==", commercialId));
    const querySnapshot = await getDocs(q);
    const zones = [];
    querySnapshot.forEach((doc) => {
      zones.push({ id: doc.id, ...doc.data() });
    });
    return zones;
  } catch (error) {
    console.error("Erreur récupération zones par commercial:", error);
    throw error;
  }
};

// Récupérer les zones uniques visitées par un commercial
export const getZonesUniquesByCommercial = async (commercialId) => {
  try {
    const zones = await getZonesByCommercial(commercialId);
    const zonesUniques = [...new Set(zones.map(z => z.zone))];
    return zonesUniques;
  } catch (error) {
    console.error("Erreur récupération zones uniques:", error);
    throw error;
  }
};

// Ajouter une zone visitée
export const addZoneVisitee = async (zoneData) => {
  try {
    const newZone = {
      ...zoneData,
      date: new Date().toISOString().split("T")[0],
      createdAt: Timestamp.now(),
      updatedAt: Timestamp.now()
    };
    const docRef = await addDoc(collection(db, COLLECTION), newZone);
    return { id: docRef.id, ...newZone };
  } catch (error) {
    console.error("Erreur ajout zone:", error);
    throw error;
  }
};

// Mettre à jour une zone
export const updateZone = async (zoneId, data) => {
  try {
    const docRef = doc(db, COLLECTION, zoneId);
    await updateDoc(docRef, {
      ...data,
      updatedAt: Timestamp.now()
    });
    return { id: zoneId, ...data };
  } catch (error) {
    console.error("Erreur mise à jour zone:", error);
    throw error;
  }
};

// Supprimer une zone
export const deleteZone = async (zoneId) => {
  try {
    await deleteDoc(doc(db, COLLECTION, zoneId));
    return true;
  } catch (error) {
    console.error("Erreur suppression zone:", error);
    throw error;
  }
};

// Compter les visites par zone
export const countVisitesByZone = async () => {
  try {
    const zones = await getAllZones();
    const compteur = {};
    zones.forEach(zone => {
      compteur[zone.zone] = (compteur[zone.zone] || 0) + 1;
    });
    return compteur;
  } catch (error) {
    console.error("Erreur comptage visites par zone:", error);
    throw error;
  }
};

// Compter les visites par commercial
export const countVisitesByCommercial = async () => {
  try {
    const zones = await getAllZones();
    const compteur = {};
    zones.forEach(zone => {
      if (zone.commercialId) {
        compteur[zone.commercialId] = (compteur[zone.commercialId] || 0) + 1;
      }
    });
    return compteur;
  } catch (error) {
    console.error("Erreur comptage visites par commercial:", error);
    throw error;
  }
};

// Obtenir les dernières visites
export const getDernieresVisites = async (limit = 10) => {
  try {
    const zones = await getAllZones();
    return zones
      .sort((a, b) => new Date(b.date) - new Date(a.date))
      .slice(0, limit);
  } catch (error) {
    console.error("Erreur récupération dernières visites:", error);
    throw error;
  }
};
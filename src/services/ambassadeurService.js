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

const COLLECTION = "ambassadeurs";

// Récupérer tous les ambassadeurs
export const getAllAmbassadeurs = async () => {
  try {
    const querySnapshot = await getDocs(collection(db, COLLECTION));
    const ambassadeurs = [];
    querySnapshot.forEach((doc) => {
      ambassadeurs.push({ id: doc.id, ...doc.data() });
    });
    return ambassadeurs;
  } catch (error) {
    console.error("Erreur récupération ambassadeurs:", error);
    throw error;
  }
};

// Récupérer un ambassadeur par ID
export const getAmbassadeurById = async (ambassadeurId) => {
  try {
    const docRef = doc(db, COLLECTION, ambassadeurId);
    const docSnap = await getDoc(docRef);
    return docSnap.exists() ? { id: docSnap.id, ...docSnap.data() } : null;
  } catch (error) {
    console.error("Erreur récupération ambassadeur:", error);
    throw error;
  }
};

// Récupérer les ambassadeurs par commercial
export const getAmbassadeursByCommercial = async (commercialId) => {
  try {
    const q = query(collection(db, COLLECTION), where("commercialId", "==", commercialId));
    const querySnapshot = await getDocs(q);
    const ambassadeurs = [];
    querySnapshot.forEach((doc) => {
      ambassadeurs.push({ id: doc.id, ...doc.data() });
    });
    return ambassadeurs;
  } catch (error) {
    console.error("Erreur récupération ambassadeurs par commercial:", error);
    throw error;
  }
};

// Ajouter un ambassadeur
export const addAmbassadeur = async (ambassadeurData) => {
  try {
    const newAmbassadeur = {
      ...ambassadeurData,
      montantPayé: 0,
      status: "actif",
      createdAt: Timestamp.now(),
      updatedAt: Timestamp.now()
    };
    const docRef = await addDoc(collection(db, COLLECTION), newAmbassadeur);
    return { id: docRef.id, ...newAmbassadeur };
  } catch (error) {
    console.error("Erreur ajout ambassadeur:", error);
    throw error;
  }
};

// Enregistrer un paiement
export const enregistrerPaiementAmbassadeur = async (ambassadeurId, montant) => {
  try {
    const docRef = doc(db, COLLECTION, ambassadeurId);
    const docSnap = await getDoc(docRef);
    
    if (!docSnap.exists()) {
      throw new Error("Ambassadeur non trouvé");
    }
    
    const currentData = docSnap.data();
    const nouveauPayé = (currentData.montantPayé || 0) + montant;
    const restant = currentData.totalDû - nouveauPayé;
    
    let status = currentData.status;
    if (restant <= 0) {
      status = "bon";
    } else if (restant > currentData.totalDû * 0.7) {
      status = "dangereux";
    }
    
    await updateDoc(docRef, {
      montantPayé: nouveauPayé,
      status,
      dernierPaiement: Timestamp.now(),
      updatedAt: Timestamp.now()
    });
    
    return { montantPayé: nouveauPayé, restant, status };
  } catch (error) {
    console.error("Erreur enregistrement paiement:", error);
    throw error;
  }
};

// Obtenir les ambassadeurs en danger
export const getAmbassadeursDangereux = async () => {
  try {
    const allAmbassadeurs = await getAllAmbassadeurs();
    const today = new Date();
    return allAmbassadeurs.filter(a => {
      const deadline = new Date(a.creditDate);
      deadline.setDate(deadline.getDate() + 30);
      const joursRetard = Math.floor((today - deadline) / (1000 * 60 * 60 * 24));
      return joursRetard > 0 && (a.totalDû - a.montantPayé) > 0;
    });
  } catch (error) {
    console.error("Erreur récupération ambassadeurs dangereux:", error);
    throw error;
  }
};

// Calculer le total des créances
export const getTotalCreances = async () => {
  try {
    const allAmbassadeurs = await getAllAmbassadeurs();
    return allAmbassadeurs.reduce((total, a) => total + (a.totalDû - a.montantPayé), 0);
  } catch (error) {
    console.error("Erreur calcul créances:", error);
    throw error;
  }
};

// Mettre à jour un ambassadeur
export const updateAmbassadeur = async (ambassadeurId, data) => {
  try {
    const docRef = doc(db, COLLECTION, ambassadeurId);
    await updateDoc(docRef, {
      ...data,
      updatedAt: Timestamp.now()
    });
    return { id: ambassadeurId, ...data };
  } catch (error) {
    console.error("Erreur mise à jour ambassadeur:", error);
    throw error;
  }
};

// Supprimer un ambassadeur
export const deleteAmbassadeur = async (ambassadeurId) => {
  try {
    await deleteDoc(doc(db, COLLECTION, ambassadeurId));
    return true;
  } catch (error) {
    console.error("Erreur suppression ambassadeur:", error);
    throw error;
  }
};
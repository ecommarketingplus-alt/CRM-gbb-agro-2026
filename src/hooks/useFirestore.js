import { useState, useCallback } from "react";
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
  orderBy,
  Timestamp
} from "firebase/firestore";

export const useFirestore = (collectionName) => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Récupérer tous les documents
  const getAll = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const querySnapshot = await getDocs(collection(db, collectionName));
      const items = [];
      querySnapshot.forEach((doc) => {
        items.push({ id: doc.id, ...doc.data() });
      });
      return items;
    } catch (err) {
      setError(err.message);
      return [];
    } finally {
      setLoading(false);
    }
  }, [collectionName]);

  // Récupérer un document par ID
  const getById = useCallback(async (id) => {
    setLoading(true);
    setError(null);
    try {
      const docRef = doc(db, collectionName, id);
      const docSnap = await getDoc(docRef);
      return docSnap.exists() ? { id: docSnap.id, ...docSnap.data() } : null;
    } catch (err) {
      setError(err.message);
      return null;
    } finally {
      setLoading(false);
    }
  }, [collectionName]);

  // Ajouter un document
  const add = useCallback(async (data) => {
    setLoading(true);
    setError(null);
    try {
      const docRef = await addDoc(collection(db, collectionName), {
        ...data,
        createdAt: Timestamp.now(),
        updatedAt: Timestamp.now()
      });
      return { id: docRef.id, ...data };
    } catch (err) {
      setError(err.message);
      return null;
    } finally {
      setLoading(false);
    }
  }, [collectionName]);

  // Ajouter ou mettre à jour avec ID spécifique
  const set = useCallback(async (id, data) => {
    setLoading(true);
    setError(null);
    try {
      await setDoc(doc(db, collectionName, id), {
        ...data,
        updatedAt: Timestamp.now()
      }, { merge: true });
      return { id, ...data };
    } catch (err) {
      setError(err.message);
      return null;
    } finally {
      setLoading(false);
    }
  }, [collectionName]);

  // Mettre à jour un document
  const update = useCallback(async (id, data) => {
    setLoading(true);
    setError(null);
    try {
      const docRef = doc(db, collectionName, id);
      await updateDoc(docRef, {
        ...data,
        updatedAt: Timestamp.now()
      });
      return { id, ...data };
    } catch (err) {
      setError(err.message);
      return null;
    } finally {
      setLoading(false);
    }
  }, [collectionName]);

  // Supprimer un document
  const remove = useCallback(async (id) => {
    setLoading(true);
    setError(null);
    try {
      await deleteDoc(doc(db, collectionName, id));
      return true;
    } catch (err) {
      setError(err.message);
      return false;
    } finally {
      setLoading(false);
    }
  }, [collectionName]);

  // Requête personnalisée
  const queryWhere = useCallback(async (conditions, orderByField = null, orderDirection = "asc") => {
    setLoading(true);
    setError(null);
    try {
      const constraints = [];

      if (conditions && conditions.length > 0) {
        conditions.forEach(cond => {
          constraints.push(where(cond.field, cond.operator, cond.value));
        });
      }

      if (orderByField) {
        constraints.push(orderBy(orderByField, orderDirection));
      }

      const q = query(collection(db, collectionName), ...constraints);
      const querySnapshot = await getDocs(q);
      const items = [];
      querySnapshot.forEach((doc) => {
        items.push({ id: doc.id, ...doc.data() });
      });
      return items;
    } catch (err) {
      setError(err.message);
      return [];
    } finally {
      setLoading(false);
    }
  }, [collectionName]);

  return {
    loading,
    error,
    getAll,
    getById,
    add,
    set,
    update,
    remove,
    queryWhere
  };
};
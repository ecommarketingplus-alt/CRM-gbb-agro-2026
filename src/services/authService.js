import { auth, db } from "../config/firebase";
import { 
  signInWithEmailAndPassword, 
  createUserWithEmailAndPassword, 
  signOut 
} from "firebase/auth";
import { doc, setDoc, getDoc } from "firebase/firestore";

export const login = async (email, password) => {
  const userCredential = await signInWithEmailAndPassword(auth, email, password);
  const userDoc = await getDoc(doc(db, "users", userCredential.user.uid));
  
  if (!userDoc.exists()) {
    throw new Error("Utilisateur non trouvé dans la base");
  }
  
  return { id: userCredential.user.uid, ...userDoc.data() };
};

export const registerCommercial = async (email, password, userData) => {
  const userCredential = await createUserWithEmailAndPassword(auth, email, password);
  
  const userDoc = {
    id: userCredential.user.uid,
    email: email,
    role: "commercial",
    name: userData.name,
    avatar: userData.name.split(" ").map(n => n[0]).join("").toUpperCase().slice(0, 2),
    objectifCA: 100000000,
    createdAt: new Date().toISOString(),
    createdBy: userData.createdBy
  };
  
  await setDoc(doc(db, "users", userCredential.user.uid), userDoc);
  return userDoc;
};

export const logout = async () => {
  await signOut(auth);
};

export const getUserById = async (userId) => {
  const userDoc = await getDoc(doc(db, "users", userId));
  return userDoc.exists() ? { id: userDoc.id, ...userDoc.data() } : null;
};
import { initializeApp } from "firebase/app";
import { getFirestore, doc, setDoc, collection, query, where, getDocs } from "firebase/firestore";
import dotenv from "dotenv";

// Charger les variables d'environnement
dotenv.config({ path: ".env.local" });

const firebaseConfig = {
  apiKey: process.env.VITE_FIREBASE_API_KEY,
  authDomain: process.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: process.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.VITE_FIREBASE_APP_ID,
  measurementId: process.env.VITE_FIREBASE_MEASUREMENT_ID
};

// Vérifier que les variables d'environnement sont chargées
if (!firebaseConfig.apiKey) {
  console.error("❌ Erreur: Variables d'environnement Firebase non chargées!");
  console.error("Assurez-vous que .env.local existe avec les variables VITE_FIREBASE_*");
  process.exit(1);
}

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

const PRODUCTS = [
  { id: "p1", name: "Riz 25 kg", weight: 25, price: 18000, available: true },
  { id: "p2", name: "Riz 22.5 kg", weight: 22.5, price: 16500, available: true },
  { id: "p3", name: "Riz 5 kg", weight: 5, price: 3800, available: true },
  { id: "p4", name: "Riz 4.5 kg", weight: 4.5, price: 3400, available: true },
];

const ZONES = [
  { id: "z1", name: "Dakar" },
  { id: "z2", name: "Thiès" },
  { id: "z3", name: "Kaolack" },
  { id: "z4", name: "Tambacounda" },
  { id: "z5", name: "Saint-Louis" },
];

async function checkCollectionExists(collectionName) {
  try {
    const q = query(collection(db, collectionName));
    const snapshot = await getDocs(q);
    return snapshot.docs.length > 0;
  } catch (error) {
    return false;
  }
}

async function initFirestore() {
  try {
    console.log("\n🔄 Initialisation de Firestore...\n");
    console.log("📍 Project ID:", firebaseConfig.projectId);
    console.log("🌐 Auth Domain:", firebaseConfig.authDomain);
    console.log("");

    // 1. Initialiser les produits
    console.log("📦 Produits:");
    for (const product of PRODUCTS) {
      try {
        await setDoc(doc(db, "products", product.id), {
          ...product,
          createdAt: new Date().toISOString(),
        });
        console.log(`   ✓ ${product.name} - ${product.price} FCFA`);
      } catch (error) {
        console.error(`   ✗ Erreur pour ${product.name}:`, error.message);
      }
    }

    // 2. Initialiser les zones
    console.log("\n🗺️  Zones:");
    for (const zone of ZONES) {
      try {
        await setDoc(doc(db, "zones", zone.id), zone);
        console.log(`   ✓ ${zone.name}`);
      } catch (error) {
        console.error(`   ✗ Erreur pour ${zone.name}:`, error.message);
      }
    }

    console.log("\n✅ Initialisation de Firestore terminée !");
    console.log("\n📋 Résumé:");
    console.log(`   - ${PRODUCTS.length} produits créés`);
    console.log(`   - ${ZONES.length} zones créées`);
    console.log("\n💡 Rappel:");
    console.log("   1. Créer un utilisateur Manager dans Firebase Console");
    console.log("   2. Accéder à l'app et créer des utilisateurs commerciaux");
    console.log("   3. Les données seront stockées dans Firestore");

  } catch (error) {
    console.error("❌ Erreur lors de l'initialisation:", error.message);
    process.exit(1);
  }
}

// Lancer l'initialisation
initFirestore();
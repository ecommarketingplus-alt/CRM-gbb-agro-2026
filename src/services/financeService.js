import { getAllCommandes, getCATotal, getCAPeriod } from "./commandeService";
import { getAllAmbassadeurs, getTotalCreances } from "./ambassadeurService";
import { getAllStock } from "./stockService";
import { getProductById } from "../data/products";

// Obtenir les statistiques financières complètes
export const getFinancialStats = async () => {
  try {
    const commandes = await getAllCommandes();
    const ambassadeurs = await getAllAmbassadeurs();
    
    const commandesLivrees = commandes.filter(c => c.status === "livrée");
    const commandesEnAttente = commandes.filter(c => c.status === "en_attente");
    
    const totalCA = commandesLivrees.reduce((sum, c) => sum + (c.montant || 0), 0);
    const caEnAttente = commandesEnAttente.reduce((sum, c) => sum + (c.montant || 0), 0);
    const totalCreances = await getTotalCreances();
    const creditTotal = ambassadeurs.reduce((sum, a) => sum + (a.totalDû || 0), 0);
    const creditRecouvre = ambassadeurs.reduce((sum, a) => sum + (a.montantPayé || 0), 0);
    
    return {
      totalCA,
      caEnAttente,
      totalCreances,
      creditTotal,
      creditRecouvre,
      tauxRecouvrement: creditTotal > 0 ? (creditRecouvre / creditTotal) * 100 : 0,
      nombreCommandesLivrees: commandesLivrees.length,
      nombreCommandesEnAttente: commandesEnAttente.length,
      nombreAmbassadeurs: ambassadeurs.length
    };
  } catch (error) {
    console.error("Erreur récupération statistiques financières:", error);
    throw error;
  }
};

// Obtenir le CA par mois
export const getCAParMois = async (annee = new Date().getFullYear()) => {
  try {
    const commandes = await getAllCommandes();
    const commandesLivrees = commandes.filter(c => c.status === "livrée");
    
    const caParMois = Array(12).fill(0);
    
    commandesLivrees.forEach(commande => {
      const date = new Date(commande.date);
      if (date.getFullYear() === annee) {
        const mois = date.getMonth();
        caParMois[mois] += commande.montant || 0;
      }
    });
    
    return caParMois;
  } catch (error) {
    console.error("Erreur calcul CA par mois:", error);
    throw error;
  }
};

// Obtenir le CA par commercial
export const getCAParCommercial = async () => {
  try {
    const commandes = await getAllCommandes();
    const commandesLivrees = commandes.filter(c => c.status === "livrée" && c.commercialId);
    
    const caParCommercial = {};
    commandesLivrees.forEach(commande => {
      const id = commande.commercialId;
      caParCommercial[id] = (caParCommercial[id] || 0) + (commande.montant || 0);
    });
    
    return caParCommercial;
  } catch (error) {
    console.error("Erreur calcul CA par commercial:", error);
    throw error;
  }
};

// Obtenir le CA par produit
export const getCAParProduit = async () => {
  try {
    const commandes = await getAllCommandes();
    const commandesLivrees = commandes.filter(c => c.status === "livrée");
    
    const caParProduit = {};
    commandesLivrees.forEach(commande => {
      const productId = commande.productId;
      caParProduit[productId] = (caParProduit[productId] || 0) + (commande.montant || 0);
    });
    
    // Ajouter les noms des produits
    const result = [];
    for (const [productId, montant] of Object.entries(caParProduit)) {
      const product = getProductById(productId);
      result.push({
        productId,
        productName: product?.name || productId,
        montant
      });
    }
    
    return result.sort((a, b) => b.montant - a.montant);
  } catch (error) {
    console.error("Erreur calcul CA par produit:", error);
    throw error;
  }
};

// Obtenir les prévisions (basées sur la moyenne des 3 derniers mois)
export const getPrevisions = async () => {
  try {
    const aujourdhui = new Date();
    const troisMois = [];
    
    for (let i = 1; i <= 3; i++) {
      const date = new Date(aujourdhui);
      date.setMonth(date.getMonth() - i);
      const debutMois = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-01`;
      const finMois = `${date.getFullYear()}-${String(date.getMonth() + 2).padStart(2, '0')}-01`;
      
      const ca = await getCAPeriod(debutMois, finMois);
      troisMois.push(ca);
    }
    
    const moyenne = troisMois.reduce((sum, val) => sum + val, 0) / 3;
    const projectionAnnuelle = moyenne * 12;
    
    return {
      moyenneMensuelle: moyenne,
      projectionAnnuelle,
      historique3Mois: troisMois
    };
  } catch (error) {
    console.error("Erreur calcul prévisions:", error);
    throw error;
  }
};

// Obtenir la valeur du stock
export const getValeurStock = async () => {
  try {
    const stock = await getAllStock();
    let valeurTotale = 0;
    
    for (const item of stock) {
      const product = getProductById(item.productId);
      if (product) {
        valeurTotale += (item.disponible || 0) * product.price;
      }
    }
    
    return valeurTotale;
  } catch (error) {
    console.error("Erreur calcul valeur stock:", error);
    throw error;
  }
};

// Obtenir le bilan complet
export const getBilanComplet = async () => {
  try {
    const stats = await getFinancialStats();
    const valeurStock = await getValeurStock();
    const caParCommercial = await getCAParCommercial();
    const caParProduit = await getCAParProduit();
    
    return {
      ...stats,
      valeurStock,
      actifTotal: stats.totalCA + stats.creditRecouvre + valeurStock,
      caParCommercial,
      caParProduit
    };
  } catch (error) {
    console.error("Erreur génération bilan:", error);
    throw error;
  }
};
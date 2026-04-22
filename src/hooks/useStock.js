import { useFirestore } from "./useFirestore";
import { getProductById } from "../data/products";

export const useStock = () => {
  const {
    loading,
    error,
    getAll,
    getById,
    update,
    queryWhere
  } = useFirestore("stock");

  // Récupérer tout le stock avec infos produits
  const getAllStock = async () => {
    const stock = await getAll();
    return stock.map(item => ({
      ...item,
      product: getProductById(item.productId),
      valeurStock: (item.disponible || 0) * (getProductById(item.productId)?.price || 0)
    }));
  };

  // Récupérer le stock d'un produit spécifique
  const getStockByProduct = async (productId) => {
    const items = await queryWhere([
      { field: "productId", operator: "==", value: productId }
    ]);
    return items[0] || null;
  };

  // Mettre à jour le stock (ajout ou retrait)
  const updateStock = async (productId, type, quantite, note = "") => {
    const currentStock = await getStockByProduct(productId);
    
    if (!currentStock) {
      // Créer le stock si inexistant
      const { set } = useFirestore("stock");
      return await set(productId, {
        productId,
        disponible: type === "ajout" ? quantite : 0,
        ecoulé: type === "ecoulé" ? quantite : 0,
        historique: [{
          type,
          quantite,
          note,
          date: new Date().toISOString()
        }]
      });
    }

    let newDisponible = currentStock.disponible || 0;
    let newEcoulé = currentStock.ecoulé || 0;

    switch (type) {
      case "ajout":
        newDisponible += quantite;
        break;
      case "retrait":
        newDisponible = Math.max(0, newDisponible - quantite);
        break;
      case "ecoulé":
        newEcoulé += quantite;
        newDisponible = Math.max(0, newDisponible - quantite);
        break;
      default:
        break;
    }

    const historique = [...(currentStock.historique || []), {
      type,
      quantite,
      note,
      date: new Date().toISOString(),
      ancienDisponible: currentStock.disponible,
      nouveauDisponible: newDisponible
    }];

    return await update(productId, {
      disponible: newDisponible,
      ecoulé: newEcoulé,
      historique
    });
  };

  // Obtenir les produits avec stock bas
  const getLowStock = async (seuil = 100) => {
    const allStock = await getAllStock();
    return allStock.filter(item => (item.disponible || 0) < seuil);
  };

  // Obtenir la valeur totale du stock
  const getValeurTotaleStock = async () => {
    const allStock = await getAllStock();
    return allStock.reduce((total, item) => total + (item.valeurStock || 0), 0);
  };

  return {
    loading,
    error,
    getAllStock,
    getStockByProduct,
    updateStock,
    getLowStock,
    getValeurTotaleStock
  };
};
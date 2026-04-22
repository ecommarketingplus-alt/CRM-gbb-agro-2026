import { useFirestore } from "./useFirestore";
import { getProductById, getProductPrice } from "../data/products";

export const useCommandes = () => {
  const {
    loading,
    error,
    getAll,
    getById,
    add,
    update,
    remove,
    queryWhere
  } = useFirestore("commandes");

  // Récupérer toutes les commandes
  const getAllCommandes = async () => {
    return await getAll();
  };

  // Récupérer les commandes par commercial
  const getCommandesByCommercial = async (commercialId) => {
    return await queryWhere([
      { field: "commercialId", operator: "==", value: commercialId }
    ]);
  };

  // Récupérer les commandes par client
  const getCommandesByClient = async (clientId, clientType) => {
    return await queryWhere([
      { field: "clientId", operator: "==", value: clientId },
      { field: "clientType", operator: "==", value: clientType }
    ]);
  };

  // Récupérer les commandes par statut
  const getCommandesByStatus = async (status) => {
    return await queryWhere([
      { field: "status", operator: "==", value: status }
    ]);
  };

  // Ajouter une commande
  const addCommande = async (commandeData) => {
    const product = getProductById(commandeData.productId);
    const montant = (product?.price || 0) * commandeData.quantite;
    
    const newCommande = {
      ...commandeData,
      montant,
      status: "en_attente",
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    return await add(newCommande);
  };

  // Marquer une commande comme livrée
  const marquerLivree = async (id) => {
    return await update(id, {
      status: "livrée",
      dateLivraison: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    });
  };

  // Calculer le CA total
  const getCATotal = async () => {
    const commandes = await getAll();
    return commandes
      .filter(c => c.status === "livrée")
      .reduce((total, c) => total + (c.montant || 0), 0);
  };

  // Calculer le CA par période
  const getCAPeriod = async (startDate, endDate) => {
    const commandes = await getAll();
    return commandes
      .filter(c => c.status === "livrée" && c.date >= startDate && c.date <= endDate)
      .reduce((total, c) => total + (c.montant || 0), 0);
  };

  // Calculer le CA par commercial
  const getCAParCommercial = async () => {
    const commandes = await getAll();
    const caParCommercial = {};
    commandes
      .filter(c => c.status === "livrée" && c.commercialId)
      .forEach(c => {
        caParCommercial[c.commercialId] = (caParCommercial[c.commercialId] || 0) + c.montant;
      });
    return caParCommercial;
  };

  // Compter les commandes par statut
  const countByStatus = async () => {
    const commandes = await getAll();
    return {
      livrée: commandes.filter(c => c.status === "livrée").length,
      en_attente: commandes.filter(c => c.status === "en_attente").length
    };
  };

  return {
    loading,
    error,
    getAllCommandes,
    getCommandesByCommercial,
    getCommandesByClient,
    getCommandesByStatus,
    addCommande,
    marquerLivree,
    getCATotal,
    getCAPeriod,
    getCAParCommercial,
    countByStatus,
    getById,
    update,
    remove
  };
};
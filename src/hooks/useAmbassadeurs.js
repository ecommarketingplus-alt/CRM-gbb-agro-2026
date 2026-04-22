import { useFirestore } from "./useFirestore";
import { getProductPrice } from "../data/products";

export const useAmbassadeurs = () => {
  const {
    loading,
    error,
    getAll,
    getById,
    add,
    update,
    remove,
    queryWhere
  } = useFirestore("ambassadeurs");

  // Récupérer tous les ambassadeurs
  const getAllAmbassadeurs = async () => {
    return await getAll();
  };

  // Récupérer les ambassadeurs par commercial
  const getAmbassadeursByCommercial = async (commercialId) => {
    return await queryWhere([
      { field: "commercialId", operator: "==", value: commercialId }
    ]);
  };

  // Récupérer les ambassadeurs par zone
  const getAmbassadeursByZone = async (zone) => {
    return await queryWhere([
      { field: "zone", operator: "==", value: zone }
    ]);
  };

  // Ajouter un ambassadeur
  const addAmbassadeur = async (ambassadeurData) => {
    const newAmbassadeur = {
      ...ambassadeurData,
      montantPayé: 0,
      status: "actif",
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    return await add(newAmbassadeur);
  };

  // Enregistrer un paiement
  const enregistrerPaiement = async (id, montant) => {
    const ambassadeur = await getById(id);
    if (!ambassadeur) return null;

    const nouveauPayé = (ambassadeur.montantPayé || 0) + montant;
    const restant = ambassadeur.totalDû - nouveauPayé;
    
    let status = ambassadeur.status;
    if (restant <= 0) {
      status = "bon";
    } else if (restant > ambassadeur.totalDû * 0.7) {
      status = "dangereux";
    }

    return await update(id, {
      montantPayé: nouveauPayé,
      status,
      derniereEchéance: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    });
  };

  // Obtenir les ambassadeurs en danger
  const getDangereux = async () => {
    const all = await getAll();
    const today = new Date();
    return all.filter(a => {
      const deadline = new Date(a.creditDate);
      deadline.setDate(deadline.getDate() + 30);
      const joursRetard = Math.floor((today - deadline) / (1000 * 60 * 60 * 24));
      return joursRetard > 0 && (a.totalDû - a.montantPayé) > 0;
    });
  };

  // Obtenir les ambassadeurs à éliminer
  const getAEliminer = async () => {
    const dangereux = await getDangereux();
    return dangereux.filter(a => {
      const deadline = new Date(a.creditDate);
      deadline.setDate(deadline.getDate() + 37); // 7 jours de plus
      const today = new Date();
      return today > deadline;
    });
  };

  // Calculer le total des créances
  const getTotalCreances = async () => {
    const all = await getAll();
    return all.reduce((total, a) => total + (a.totalDû - a.montantPayé), 0);
  };

  return {
    loading,
    error,
    getAllAmbassadeurs,
    getAmbassadeursByCommercial,
    getAmbassadeursByZone,
    addAmbassadeur,
    enregistrerPaiement,
    getDangereux,
    getAEliminer,
    getTotalCreances,
    getById,
    update,
    remove
  };
};
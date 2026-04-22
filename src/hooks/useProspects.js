import { useFirestore } from "./useFirestore";

export const useProspects = () => {
  const {
    loading,
    error,
    getAll,
    getById,
    add,
    update,
    remove,
    queryWhere
  } = useFirestore("prospects");

  // Récupérer tous les prospects
  const getAllProspects = async () => {
    return await getAll();
  };

  // Récupérer les prospects par commercial
  const getProspectsByCommercial = async (commercialId) => {
    return await queryWhere([
      { field: "commercialId", operator: "==", value: commercialId }
    ]);
  };

  // Récupérer les prospects par source
  const getProspectsBySource = async (source) => {
    return await queryWhere([
      { field: "source", operator: "==", value: source }
    ]);
  };

  // Récupérer les prospects par statut
  const getProspectsByStatus = async (status) => {
    return await queryWhere([
      { field: "status", operator: "==", value: status }
    ]);
  };

  // Ajouter un prospect
  const addProspect = async (prospectData) => {
    const newProspect = {
      ...prospectData,
      status: "en_cours",
      date: new Date().toISOString().split("T")[0],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    return await add(newProspect);
  };

  // Convertir un prospect en client
  const convertToClient = async (prospectId, clientData) => {
    // Mettre à jour le prospect
    await update(prospectId, {
      status: "converti",
      convertedAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    });
    
    return { prospectId, ...clientData };
  };

  // Compter les prospects par source
  const countBySource = async () => {
    const prospects = await getAll();
    return {
      terrain: prospects.filter(p => p.source === "terrain").length,
      ads: prospects.filter(p => p.source === "ads").length
    };
  };

  // Compter les prospects par statut
  const countByStatus = async () => {
    const prospects = await getAll();
    return {
      en_cours: prospects.filter(p => p.status === "en_cours").length,
      converti: prospects.filter(p => p.status === "converti").length
    };
  };

  // Taux de conversion
  const getTauxConversion = async () => {
    const prospects = await getAll();
    const total = prospects.length;
    const convertis = prospects.filter(p => p.status === "converti").length;
    return total > 0 ? (convertis / total) * 100 : 0;
  };

  return {
    loading,
    error,
    getAllProspects,
    getProspectsByCommercial,
    getProspectsBySource,
    getProspectsByStatus,
    addProspect,
    convertToClient,
    countBySource,
    countByStatus,
    getTauxConversion,
    getById,
    update,
    remove
  };
};
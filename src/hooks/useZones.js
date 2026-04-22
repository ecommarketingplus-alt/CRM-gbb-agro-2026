import { useFirestore } from "./useFirestore";

export const useZones = () => {
  const {
    loading,
    error,
    getAll,
    getById,
    add,
    update,
    remove,
    queryWhere
  } = useFirestore("commercialZones");

  // Récupérer toutes les zones
  const getAllZones = async () => {
    return await getAll();
  };

  // Récupérer les zones par commercial
  const getZonesByCommercial = async (commercialId) => {
    return await queryWhere([
      { field: "commercialId", operator: "==", value: commercialId }
    ]);
  };

  // Ajouter une zone visitée
  const addZoneVisitee = async (zoneData) => {
    const newZone = {
      ...zoneData,
      date: new Date().toISOString().split("T")[0],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    return await add(newZone);
  };

  // Obtenir les zones uniques visitées par un commercial
  const getZonesUniquesByCommercial = async (commercialId) => {
    const zones = await getZonesByCommercial(commercialId);
    const zonesUniques = [...new Set(zones.map(z => z.zone))];
    return zonesUniques;
  };

  // Compter le nombre de visites par zone
  const countVisitesByZone = async () => {
    const zones = await getAll();
    const compteur = {};
    zones.forEach(zone => {
      compteur[zone.zone] = (compteur[zone.zone] || 0) + 1;
    });
    return compteur;
  };

  // Compter le nombre de visites par commercial
  const countVisitesByCommercial = async () => {
    const zones = await getAll();
    const compteur = {};
    zones.forEach(zone => {
      if (zone.commercialId) {
        compteur[zone.commercialId] = (compteur[zone.commercialId] || 0) + 1;
      }
    });
    return compteur;
  };

  // Obtenir les dernières visites
  const getDernieresVisites = async (limit = 10) => {
    const zones = await getAll();
    return zones
      .sort((a, b) => new Date(b.date) - new Date(a.date))
      .slice(0, limit);
  };

  return {
    loading,
    error,
    getAllZones,
    getZonesByCommercial,
    addZoneVisitee,
    getZonesUniquesByCommercial,
    countVisitesByZone,
    countVisitesByCommercial,
    getDernieresVisites,
    getById,
    update,
    remove
  };
};
import { useFirestore } from "./useFirestore";

export const useClients = () => {
  const {
    loading,
    error,
    getAll,
    getById,
    add,
    update,
    remove,
    queryWhere
  } = useFirestore("clients");

  // Récupérer tous les clients
  const getAllClients = async () => {
    return await getAll();
  };

  // Récupérer les clients par commercial
  const getClientsByCommercial = async (commercialId) => {
    return await queryWhere([
      { field: "commercialId", operator: "==", value: commercialId }
    ]);
  };

  // Récupérer les clients par zone
  const getClientsByZone = async (zone) => {
    return await queryWhere([
      { field: "zone", operator: "==", value: zone }
    ]);
  };

  // Récupérer les clients par type
  const getClientsByType = async (type) => {
    return await queryWhere([
      { field: "type", operator: "==", value: type }
    ]);
  };

  // Ajouter un client
  const addClient = async (clientData) => {
    const newClient = {
      ...clientData,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    return await add(newClient);
  };

  // Mettre à jour un client
  const updateClient = async (id, clientData) => {
    return await update(id, {
      ...clientData,
      updatedAt: new Date().toISOString()
    });
  };

  // Supprimer un client
  const deleteClient = async (id) => {
    return await remove(id);
  };

  // Compter le nombre de clients
  const countClients = async () => {
    const clients = await getAll();
    return clients.length;
  };

  // Compter par type
  const countByType = async () => {
    const clients = await getAll();
    return {
      grossiste_cash: clients.filter(c => c.type === "grossiste_cash").length,
      particulier: clients.filter(c => c.type === "particulier").length
    };
  };

  // Compter par zone
  const countByZone = async () => {
    const clients = await getAll();
    const zones = {};
    clients.forEach(client => {
      zones[client.zone] = (zones[client.zone] || 0) + 1;
    });
    return zones;
  };

  return {
    loading,
    error,
    getAllClients,
    getClientsByCommercial,
    getClientsByZone,
    getClientsByType,
    addClient,
    updateClient,
    deleteClient,
    countClients,
    countByType,
    countByZone,
    getById
  };
};
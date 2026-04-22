// Valider que le champ n'est pas vide
export const isRequired = (value) => {
  return value !== undefined && value !== null && value.toString().trim() !== "";
};

// Valider un email
export const isValidEmail = (email) => {
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return regex.test(email);
};

// Valider un numéro de téléphone (format sénégalais)
export const isValidPhone = (phone) => {
  const cleaned = phone?.toString().replace(/[^0-9+]/g, "") || "";
  const regex = /^(?:(?:\+|00)221)?[76][0-9]{8}$/;
  return regex.test(cleaned);
};

// Valider un nombre
export const isNumber = (value, min = null, max = null) => {
  const num = Number(value);
  if (isNaN(num)) return false;
  if (min !== null && num < min) return false;
  if (max !== null && num > max) return false;
  return true;
};

// Valider un entier
export const isInteger = (value, min = null, max = null) => {
  if (!Number.isInteger(Number(value))) return false;
  return isNumber(value, min, max);
};

// Valider un montant (positif)
export const isValidAmount = (value) => {
  return isNumber(value, 0);
};

// Valider une date au format YYYY-MM-DD
export const isValidDate = (dateStr) => {
  const regex = /^\d{4}-\d{2}-\d{2}$/;
  if (!regex.test(dateStr)) return false;
  const date = new Date(dateStr);
  return date instanceof Date && !isNaN(date);
};

// Valider que la date n'est pas dans le passé
export const isNotPastDate = (dateStr) => {
  if (!isValidDate(dateStr)) return false;
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const date = new Date(dateStr);
  return date >= today;
};

// Valider que la date n'est pas dans le futur
export const isNotFutureDate = (dateStr) => {
  if (!isValidDate(dateStr)) return false;
  const today = new Date();
  today.setHours(23, 59, 59, 999);
  const date = new Date(dateStr);
  return date <= today;
};

// Valider une longueur de texte
export const hasMinLength = (value, min) => {
  return value && value.toString().length >= min;
};

export const hasMaxLength = (value, max) => {
  return value && value.toString().length <= max;
};

// Valider un mot de passe (au moins 6 caractères)
export const isValidPassword = (password) => {
  return password && password.length >= 6;
};

// Valider que deux champs correspondent
export const matches = (value1, value2) => {
  return value1 === value2;
};

// Valider une zone (parmi une liste)
export const isValidZone = (zone, zonesList) => {
  return zonesList.includes(zone);
};

// Valider un rôle utilisateur
export const isValidRole = (role) => {
  return ["manager", "commercial"].includes(role);
};

// Valider un type de client
export const isValidClientType = (type) => {
  return ["grossiste_cash", "particulier"].includes(type);
};

// Valider un statut de commande
export const isValidCommandeStatus = (status) => {
  return ["en_attente", "livrée"].includes(status);
};

// Valider un statut de prospect
export const isValidProspectStatus = (status) => {
  return ["en_cours", "converti"].includes(status);
};

// Valider une source de prospect
export const isValidProspectSource = (source) => {
  return ["terrain", "ads"].includes(source);
};

// Obtenir les erreurs de validation
export const validateClient = (client) => {
  const errors = {};
  
  if (!isRequired(client.name)) errors.name = "Le nom est requis";
  if (client.name && !hasMinLength(client.name, 2)) errors.name = "Le nom doit faire au moins 2 caractères";
  
  if (!isRequired(client.contact)) errors.contact = "Le contact est requis";
  if (client.contact && !isValidPhone(client.contact)) errors.contact = "Numéro de téléphone invalide";
  
  if (!isRequired(client.type)) errors.type = "Le type est requis";
  if (client.type && !isValidClientType(client.type)) errors.type = "Type de client invalide";
  
  return errors;
};

// Valider une commande
export const validateCommande = (commande, produits) => {
  const errors = {};
  
  if (!isRequired(commande.clientId)) errors.clientId = "Le client est requis";
  if (!isRequired(commande.productId)) errors.productId = "Le produit est requis";
  if (!isNumber(commande.quantite, 1)) errors.quantite = "La quantité doit être au moins 1";
  
  return errors;
};
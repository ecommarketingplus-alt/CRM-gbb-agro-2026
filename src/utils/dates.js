// Obtenir la date du jour au format YYYY-MM-DD
export const today = () => {
  return new Date().toISOString().split("T")[0];
};

// Obtenir une date il y a N jours
export const daysAgo = (n) => {
  const d = new Date();
  d.setDate(d.getDate() - n);
  return d.toISOString().split("T")[0];
};

// Ajouter N jours à une date
export const addDays = (dateStr, n) => {
  const d = new Date(dateStr);
  d.setDate(d.getDate() + n);
  return d.toISOString().split("T")[0];
};

// Nombre de jours entre deux dates
export const daysBetween = (d1, d2) => {
  const a = new Date(d1);
  const b = new Date(d2);
  return Math.floor((b - a) / 86400000);
};

// Début de semaine (lundi)
export const weekStart = () => {
  const d = new Date();
  const day = d.getDay();
  const diff = day === 0 ? 6 : day - 1;
  d.setDate(d.getDate() - diff);
  return d.toISOString().split("T")[0];
};

// Début du mois
export const monthStart = () => {
  const d = new Date();
  d.setDate(1);
  return d.toISOString().split("T")[0];
};

// Fin du mois
export const monthEnd = () => {
  const d = new Date();
  d.setMonth(d.getMonth() + 1);
  d.setDate(0);
  return d.toISOString().split("T")[0];
};

// Début de l'année
export const yearStart = () => {
  const d = new Date();
  d.setMonth(0, 1);
  return d.toISOString().split("T")[0];
};

// Fin de l'année
export const yearEnd = () => {
  const d = new Date();
  d.setMonth(11, 31);
  return d.toISOString().split("T")[0];
};

// Formater une date (JJ/MM/YYYY)
export const formatDate = (dateStr, separator = "/") => {
  if (!dateStr) return "";
  const [year, month, day] = dateStr.split("-");
  return `${day}${separator}${month}${separator}${year}`;
};

// Formater une date avec heure
export const formatDateTime = (timestamp) => {
  if (!timestamp) return "";
  const date = timestamp.toDate ? timestamp.toDate() : new Date(timestamp);
  return date.toLocaleDateString("fr-FR") + " " + date.toLocaleTimeString("fr-FR");
};

// Vérifier si une date est dans le passé
export const isPastDate = (dateStr) => {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const date = new Date(dateStr);
  return date < today;
};

// Vérifier si une date est dans le futur
export const isFutureDate = (dateStr) => {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const date = new Date(dateStr);
  return date > today;
};

// Obtenir le mois en texte
export const getMonthName = (month, short = false) => {
  const months = short 
    ? ["Jan", "Fév", "Mar", "Avr", "Mai", "Juin", "Juil", "Aoû", "Sep", "Oct", "Nov", "Déc"]
    : ["Janvier", "Février", "Mars", "Avril", "Mai", "Juin", "Juillet", "Août", "Septembre", "Octobre", "Novembre", "Décembre"];
  return months[month] || "";
};

// Obtenir le jour en texte
export const getDayName = (day, short = false) => {
  const days = short
    ? ["Dim", "Lun", "Mar", "Mer", "Jeu", "Ven", "Sam"]
    : ["Dimanche", "Lundi", "Mardi", "Mercredi", "Jeudi", "Vendredi", "Samedi"];
  return days[day] || "";
};
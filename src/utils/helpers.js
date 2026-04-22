// Générer un ID unique
export const generateId = () => {
  return Math.random().toString(36).substr(2, 9);
};

// Générer un ID plus court
export const generateShortId = () => {
  return Date.now().toString(36) + Math.random().toString(36).substr(2, 4);
};

// Tronquer un texte
export const truncate = (str, length = 50) => {
  if (!str) return "";
  if (str.length <= length) return str;
  return str.substring(0, length) + "...";
};

// Mettre en majuscule la première lettre
export const capitalize = (str) => {
  if (!str) return "";
  return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();
};

// Mettre en majuscule chaque mot
export const capitalizeWords = (str) => {
  if (!str) return "";
  return str.split(" ").map(word => capitalize(word)).join(" ");
};

// Nettoyer un numéro de téléphone
export const cleanPhoneNumber = (phone) => {
  if (!phone) return "";
  return phone.replace(/[^0-9+]/g, "");
};

// Valider un email
export const isValidEmail = (email) => {
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return regex.test(email);
};

// Valider un numéro de téléphone (format sénégalais)
export const isValidPhoneNumber = (phone) => {
  const cleaned = cleanPhoneNumber(phone);
  const regex = /^(?:(?:\+|00)221)?[76][0-9]{8}$/;
  return regex.test(cleaned);
};

// Grouper des éléments par clé
export const groupBy = (array, key) => {
  return array.reduce((result, item) => {
    const groupKey = item[key];
    if (!result[groupKey]) {
      result[groupKey] = [];
    }
    result[groupKey].push(item);
    return result;
  }, {});
};

// Trier un tableau par propriété
export const sortBy = (array, key, ascending = true) => {
  return [...array].sort((a, b) => {
    let valA = a[key];
    let valB = b[key];
    
    if (typeof valA === "string") {
      valA = valA.toLowerCase();
      valB = valB.toLowerCase();
    }
    
    if (valA < valB) return ascending ? -1 : 1;
    if (valA > valB) return ascending ? 1 : -1;
    return 0;
  });
};

// Filtrer les doublons
export const uniqueBy = (array, key) => {
  const seen = new Set();
  return array.filter(item => {
    const value = item[key];
    if (seen.has(value)) return false;
    seen.add(value);
    return true;
  });
};

// Debounce (limiter les appels de fonction)
export const debounce = (func, delay) => {
  let timeoutId;
  return (...args) => {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => func(...args), delay);
  };
};

// Throttle (limiter la fréquence d'exécution)
export const throttle = (func, limit) => {
  let inThrottle;
  return (...args) => {
    if (!inThrottle) {
      func(...args);
      inThrottle = true;
      setTimeout(() => (inThrottle = false), limit);
    }
  };
};

// Copier dans le presse-papier
export const copyToClipboard = async (text) => {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch (error) {
    console.error("Erreur copie:", error);
    return false;
  }
};

// Télécharger un fichier JSON
export const downloadJSON = (data, filename) => {
  const json = JSON.stringify(data, null, 2);
  const blob = new Blob([json], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
};

// Exporter en CSV
export const exportToCSV = (data, headers, filename) => {
  if (!data || data.length === 0) return;
  
  const csvRows = [];
  csvRows.push(headers.map(h => `"${h.label}"`).join(","));
  
  for (const row of data) {
    const values = headers.map(header => {
      const value = row[header.key];
      return `"${String(value || "").replace(/"/g, '""')}"`;
    });
    csvRows.push(values.join(","));
  }
  
  const blob = new Blob([csvRows.join("\n")], { type: "text/csv" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
};
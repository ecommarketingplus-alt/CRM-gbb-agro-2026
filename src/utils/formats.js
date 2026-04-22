export function formatCFA(n) {
  if (n >= 1000000) return (n / 1000000).toFixed(1) + "M";
  if (n >= 1000) return (n / 1000).toFixed(0) + "K";
  return n.toLocaleString();
}

export function fullCFA(n) {
  return n.toLocaleString("fr-FR") + " FCFA";
}
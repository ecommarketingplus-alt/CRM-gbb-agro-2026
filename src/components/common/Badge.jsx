import React from "react";

export function Badge({ children, variant = "gray" }) {
  const variants = {
    green: "badge-green",
    red: "badge-red",
    orange: "badge-orange",
    blue: "badge-blue",
    gold: "badge-gold",
    purple: "badge-purple",
    gray: "badge-gray",
  };
  
  return <span className={`badge ${variants[variant] || variants.gray}`}>{children}</span>;
}
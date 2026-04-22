import React from "react";

export function ProgressRing({ pct, color = "#f5a623", size = 80 }) {
  const r = 30;
  const circ = 2 * Math.PI * r;
  const offset = circ - (Math.min(pct / 100, 1) * circ);
  
  return (
    <svg width={size} height={size} viewBox="0 0 70 70">
      <circle 
        cx="35" 
        cy="35" 
        r={r} 
        fill="none" 
        stroke="rgba(255,255,255,0.06)" 
        strokeWidth="6" 
      />
      <circle 
        cx="35" 
        cy="35" 
        r={r} 
        fill="none" 
        stroke={color} 
        strokeWidth="6"
        strokeDasharray={circ} 
        strokeDashoffset={offset}
        strokeLinecap="round" 
        transform="rotate(-90 35 35)" 
      />
      <text 
        x="35" 
        y="40" 
        textAnchor="middle" 
        fill={color} 
        fontSize="13" 
        fontWeight="700" 
        fontFamily="Space Mono"
      >
        {Math.min(Math.round(pct), 100)}%
      </text>
    </svg>
  );
}
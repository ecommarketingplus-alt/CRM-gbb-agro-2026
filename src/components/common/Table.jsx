import React from "react";

export function Table({ 
  columns, 
  data, 
  onRowClick, 
  emptyMessage = "Aucune donnée disponible",
  loading = false 
}) {
  if (loading) {
    return (
      <div className="table-wrap">
        <div className="empty">
          <div className="loading-spinner" style={{ 
            width: 30, 
            height: 30, 
            border: "2px solid var(--surface2)",
            borderTopColor: "var(--gold)",
            borderRadius: "50%",
            animation: "spin 0.8s linear infinite",
            margin: "0 auto 12px"
          }} />
          <div>Chargement...</div>
        </div>
      </div>
    );
  }

  if (!data || data.length === 0) {
    return (
      <div className="table-wrap">
        <div className="empty">{emptyMessage}</div>
      </div>
    );
  }

  return (
    <div className="table-wrap">
      <table>
        <thead>
          <tr>
            {columns.map((col, index) => (
              <th 
                key={index} 
                style={{ width: col.width, textAlign: col.align || "left" }}
              >
                {col.header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.map((row, rowIndex) => (
            <tr 
              key={rowIndex} 
              onClick={() => onRowClick?.(row)}
              style={{ cursor: onRowClick ? "pointer" : "default" }}
            >
              {columns.map((col, colIndex) => (
                <td 
                  key={colIndex}
                  style={{ textAlign: col.align || "left" }}
                >
                  {col.cell ? col.cell(row) : row[col.accessor]}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
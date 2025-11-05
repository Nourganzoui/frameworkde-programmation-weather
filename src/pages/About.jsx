import React from "react";

export default function About() {
  return (
    <div style={{ textAlign: "center", marginTop: "40px", padding: "20px" }}>
      <h2 style={{ color: "#0078D7", marginBottom: "15px" }}>À propos de cette application ☀️</h2>
      <p style={{ maxWidth: "600px", margin: "0 auto", lineHeight: "1.6", color: "#333" }}>
        Cette application météo a été développée avec <strong>React</strong> pour afficher 
        les conditions météorologiques des principales villes tunisiennes.  
        <br />
        Vous pouvez rechercher une ville, voir sa température et un icône représentant son état du ciel.
        <br /><br />
        Elle utilise des composants simples comme <code>WeatherCard</code>, <code>Search</code> et 
        <code>NavBar</code> pour démontrer la puissance du routage et de la gestion d’état dans React.
      </p>

      <p style={{ marginTop: "30px", fontStyle: "italic", color: "#555" }}>
        Projet réalisé par <strong>Nour Ganzoui</strong> 💻
      </p>
    </div>
  );
}

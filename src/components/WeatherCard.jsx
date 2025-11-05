import React from "react";
import "../styles/Weather.css"; // pour utiliser les styles communs

function WeatherCard({ city, temperature, icon }) {
  return (
    <div className="weather-card">
      <h3>{city}</h3>
      <img
        src={icon}
        alt={`Météo de ${city}`}
        className="weather-icon"
      />
      <p>{temperature}°C</p>
    </div>
  );
}

export default WeatherCard;

import React from "react";
import "../styles/Home.css";

export default function Home() {
  return (
    <div className="home-page">
      <h1>Bienvenue sur l’application météo 🌦️</h1>
      <p>
        Consultez la météo de différentes villes tunisiennes, recherchez votre ville préférée
        et découvrez la température en temps réel.
      </p>

      <div className="home-image">
        <img
          src="/assets/weather_banner.png"
          alt="Météo Tunisie"
        />
      </div>
    </div>
  );
}

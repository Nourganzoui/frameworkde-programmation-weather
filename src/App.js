import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import "./App.css";
import Header from "./components/Header";
import WeatherCard from "./components/WeatherCard";
import NavBar from "./components/NavBar";
import Home from "./pages/Home";
import Weather from "./pages/Weather";
import About from "./pages/About";

const dataweather = [
  { city: "Bizerte", temperature: "25°C", icon: "/assets/some_clouds.png" },
  { city: "Tunis", temperature: "26°C", icon: "/assets/some_sun.png" },
  { city: "Sousse", temperature: "30°C", icon: "/assets/some_sun.png" },
  { city: "Nabeul", temperature: "18°C", icon: "/assets/some_rain.png" } // Corrigé : .png au lieu de .npmpng
];

function App() {
  return (
    <Router>
      <div className="app">
        <Header />
        <NavBar />

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/weather" element={<Weather />} />
          <Route path="/about" element={<About />} />
        </Routes>

        <main>
          <h2 style={{ textAlign: "center", marginTop: "20px" }}>Weather in Tunisia</h2>
          <div className="weather-list" style={{
            display: "flex",
            justifyContent: "center",
            flexWrap: "wrap",
            gap: "20px",
            marginTop: "20px"
          }}>
            {dataweather.map((w, index) => (
              <WeatherCard
                key={index}
                city={w.city}
                temperature={w.temperature}
                icon={w.icon}
              />
            ))}
          </div>
        </main>
      </div>
    </Router>
  );
}

export default App;

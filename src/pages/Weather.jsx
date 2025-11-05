import React, { useState } from 'react';
import '../styles/Weather.css';
import Search from '../components/Search';
import WeatherCard from '../components/WeatherCard';

const initialWeatherData = [
  { city: 'Tunis', temperature: 18, icon: '/assets/some_clouds.png' },
  { city: 'Bizerte', temperature: 22, icon: '/assets/some_sun.png' },
  { city: 'Sousse', temperature: 25, icon: '/assets/some_rain.png' },
  { city: 'Gafsa', temperature: 16, icon: '/assets/some_sun.png' },
];

export default function Weather() {
  const [weatherData] = useState(initialWeatherData);
  const [filteredData, setFilteredData] = useState(initialWeatherData);

  // Fonction déclenchée quand l'utilisateur recherche une ville
  const handleSearch = (city) => {
    const result = weatherData.filter((item) =>
      item.city.toLowerCase().includes(city.toLowerCase())
    );

    setFilteredData(result.length > 0 ? result : []);
  };

  return (
    <div className="weather-page">
      <Search onSearch={handleSearch} />

      <div className="weather-container">
        {filteredData.length > 0 ? (
          filteredData.map((weather, index) => (
            <WeatherCard
              key={index}
              city={weather.city}
              temperature={weather.temperature}
              icon={weather.icon}
            />
          ))
        ) : (
          <p style={{ textAlign: 'center', marginTop: '20px' }}>
            Aucune ville trouvée 😢
          </p>
        )}
      </div>
    </div>
  );
}

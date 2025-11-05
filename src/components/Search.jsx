import React, { useState } from "react";

export default function Search({ onSearch }) {
  const [city, setCity] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    onSearch(city);
  };

  return (
    <form
      onSubmit={handleSubmit}
      style={{ textAlign: "center", margin: "20px 0" }}
    >
      <input
        type="text"
        placeholder="Rechercher une ville..."
        value={city}
        onChange={(e) => setCity(e.target.value)}
        style={{
          padding: "10px",
          width: "250px",
          borderRadius: "8px",
          border: "1px solid #ccc",
        }}
      />
      <button
        type="submit"
        style={{
          marginLeft: "10px",
          padding: "10px 15px",
          border: "none",
          backgroundColor: "#0078D7",
          color: "white",
          borderRadius: "8px",
          cursor: "pointer",
        }}
      >
        Rechercher
      </button>
    </form>
  );
}

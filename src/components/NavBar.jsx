// src/components/NavBar.jsx
import React from "react";
import { Link } from "react-router-dom";

function NavBar() {
  return (
    <nav
      style={{
        display: "flex",
        justifyContent: "center",
        gap: "20px",
        backgroundColor: "#0078D7",
        padding: "10px",
      }}
    >
      <Link style={{ color: "white", textDecoration: "none" }} to="/">
        Home
      </Link>
      <Link style={{ color: "white", textDecoration: "none" }} to="/weather">
        Weather
      </Link>
      <Link style={{ color: "white", textDecoration: "none" }} to="/about">
        About
      </Link>
    </nav>
  );
}

export default NavBar;

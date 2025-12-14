import React from "react";
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav style={{
      display: "flex",
      gap: "1rem",       // space between links
      padding: "1rem",
      backgroundColor: "#f8b400"
    }}>
      <Link to="/" style={{ textDecoration: "none", color: "#000" }}>Dashboard</Link>
      <Link to="/login" style={{ textDecoration: "none", color: "#000" }}>Login</Link>
      <Link to="/register" style={{ textDecoration: "none", color: "#000" }}>Register</Link>
      <Link to="/add-sweet" style={{ textDecoration: "none", color: "#000" }}>Add Sweet</Link>
    </nav>
  );
}

export default Navbar;


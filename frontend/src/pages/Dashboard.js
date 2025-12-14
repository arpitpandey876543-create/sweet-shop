import React from "react";
import { Link } from "react-router-dom";

function Dashboard() {
  const sweets = [
    { id: 1, name: "Chocolate", price: 10 },
    { id: 2, name: "Candy", price: 5 },
    { id: 3, name: "Lollipop", price: 3 },
  ];

  return (
    <div style={{ padding: "1rem" }}>
      <h2>All Sweets</h2>
      <ul>
        {sweets.map((sweet) => (
          <li key={sweet.id}>
            {sweet.name} - ${sweet.price}
          </li>
        ))}
      </ul>

      <Link to="/add-sweet" style={{
        display: "inline-block",
        marginTop: "1rem",
        padding: "0.5rem 1rem",
        backgroundColor: "#f85c00",
        color: "#fff",
        borderRadius: "4px",
        textDecoration: "none"
      }}>
        Add Sweet
      </Link>
    </div>
  );
}

export default Dashboard;


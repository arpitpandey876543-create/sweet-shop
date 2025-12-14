import React from "react";

function SweetCard({ sweet }) {
  return (
    <div style={{ border: "1px solid #ccc", padding: "1rem", margin: "1rem" }}>
      <h3>{sweet.name}</h3>
      <p>Category: {sweet.category}</p>
      <p>Price: ${sweet.price}</p>
      <p>Quantity: {sweet.quantity}</p>
    </div>
  );
}

export default SweetCard;

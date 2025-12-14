import React, { useState } from "react";

function SweetForm() {
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Sweet added: ${name} - $${price}`);
    setName("");
    setPrice("");
  };

  return (
    <div style={{ padding: "1rem" }}>
      <h2>Add Sweet</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Sweet Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />
        <input
          type="number"
          placeholder="Price"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          required
        />
        <button type="submit">Submit</button>
      </form>
    </div>
  );
}

export default SweetForm;

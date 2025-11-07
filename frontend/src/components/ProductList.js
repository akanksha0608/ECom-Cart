import React from "react";

function ProductList({ products, refreshCart }) {
  const addToCart = async (productId) => {
    await fetch("http://localhost:5000/api/cart", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ productId, qty: 1 }),
    });
    refreshCart();
  };

  return (
    <div>
      <h2>Products</h2>
      {products.map((p) => (
        <div key={p._id} style={{ border: "1px solid #ddd", margin: "10px", padding: "10px" }}>
          <h3>{p.name}</h3>
          <p>₹{p.price}</p>
          <button onClick={() => addToCart(p._id)}>Add to Cart</button>
        </div>
      ))}
    </div>
  );
}

export default ProductList;

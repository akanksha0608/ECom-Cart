import React, { useState } from "react";

function Cart({ cart, total, refreshCart }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [receipt, setReceipt] = useState(null);

  const removeFromCart = async (id) => {
    await fetch(`http://localhost:5000/api/cart/${id}`, { method: "DELETE" });
    refreshCart();
  };

  const checkout = async () => {
    const res = await fetch("http://localhost:5000/api/checkout", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email }),
    });

    const data = await res.json();
    setReceipt(data);
    refreshCart();
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>🛒 Cart</h2>

      {cart.length === 0 ? (
        <p>Cart is empty</p>
      ) : (
        <>
          {cart.map((item) => (
            <div
              key={item._id}
              style={{
                border: "1px solid #ccc",
                margin: "10px",
                padding: "10px",
                borderRadius: "8px",
              }}
            >
              <p>
                <b>{item.product.name}</b> (x{item.qty})
              </p>
              <p>₹{item.product.price * item.qty}</p>
              <button onClick={() => removeFromCart(item._id)}>Remove</button>
            </div>
          ))}
          <h3>Total: ₹{total}</h3>

          <div style={{ marginTop: "20px" }}>
            <h4>Checkout</h4>
            <input
              type="text"
              placeholder="Enter name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              style={{ marginRight: "10px", padding: "5px" }}
            />
            <input
              type="email"
              placeholder="Enter email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              style={{ marginRight: "10px", padding: "5px" }}
            />
            <button onClick={checkout}>Checkout</button>
          </div>
        </>
      )}

      {/* Receipt Section */}
      {receipt && (
        <div
          style={{
            marginTop: "30px",
            padding: "15px",
            border: "1px solid green",
            borderRadius: "8px",
            backgroundColor: "#f0fff0",
          }}
        >
          <h3>🧾 Receipt</h3>
          <p>
            <b>Name:</b> {receipt.customer?.name}
          </p>
          <p>
            <b>Email:</b> {receipt.customer?.email}
          </p>
          <p>
            <b>Total:</b> ₹{receipt.total}
          </p>
          <p>
            <b>Date:</b>{" "}
            {new Date(receipt.timestamp).toLocaleString()}
          </p>
          <p>{receipt.message}</p>
        </div>
      )}
    </div>
  );
}

export default Cart;

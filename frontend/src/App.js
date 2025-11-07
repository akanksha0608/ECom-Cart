import React, { useEffect, useState } from "react";
import ProductList from "./components/ProductList";
import Cart from "./components/Cart";

function App() {
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState([]);
  const [total, setTotal] = useState(0);

  // Fetch products
  useEffect(() => {
    fetch("http://localhost:5000/api/products")
      .then(res => res.json())
      .then(data => setProducts(data))
      .catch(err => console.error(err));
  }, []);

  // Fetch cart
  const fetchCart = () => {
    fetch("http://localhost:5000/api/cart")
      .then(res => res.json())
      .then(data => {
        setCart(data.items);
        setTotal(data.total);
      })
      .catch(err => console.error(err));
  };

  useEffect(() => {
    fetchCart();
  }, []);

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h1>🛒 ECom Cart</h1>
      <div style={{ display: "flex", gap: "50px" }}>
        <ProductList products={products} refreshCart={fetchCart} />
        <Cart cart={cart} total={total} refreshCart={fetchCart} />
      </div>
    </div>
  );
}

export default App;

import { useEffect, useState } from "react";

function App() {

  const [products, setProducts] = useState([]);

  const [cart, setCart] = useState(() => {
    return JSON.parse(localStorage.getItem("cart")) || [];
  });

  // fetch products
  useEffect(() => {
    fetch("http://localhost:5000/api/products")
      .then(res => res.json())
      .then(data => setProducts(data));
  }, []);

  // save cart
  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  const addToCart = (item) => {
    setCart([...cart, item]);
  };

  const removeItem = (index) => {
    const newCart = cart.filter((_, i) => i !== index);
    setCart(newCart);
  };

  // total price
  const total = cart.reduce((sum, item) => sum + item.price, 0);

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>

      <h1>🛒 My Store</h1>

      <h2>Cart Items: {cart.length}</h2>

      {/* PRODUCTS */}
      <div style={{
        display: "flex",
        gap: "20px",
        flexWrap: "wrap"
      }}>
        {products.map((item) => (
          <div key={item.id} style={{
            border: "1px solid #ddd",
            padding: "15px",
            width: "200px",
            borderRadius: "10px",
            boxShadow: "0 2px 8px #ccc"
          }}>
            <h3>{item.name}</h3>
            <p>₹{item.price}</p>

            <button
              onClick={() => addToCart(item)}
              style={{
                background: "green",
                color: "white",
                border: "none",
                padding: "5px 10px",
                borderRadius: "5px"
              }}
            >
              Add
            </button>
          </div>
        ))}
      </div>

      {/* CART BOX */}
      <div style={{
        marginTop: "30px",
        padding: "20px",
        border: "2px solid #000",
        borderRadius: "10px"
      }}>

        <h2>Your Cart</h2>

        {cart.length === 0 && <p>No items</p>}

        {cart.map((item, index) => (
          <div key={index} style={{ marginBottom: "10px" }}>
            {item.name} - ₹{item.price}

            <button
              onClick={() => removeItem(index)}
              style={{
                marginLeft: "10px",
                background: "red",
                color: "white",
                border: "none",
                padding: "3px 8px",
                borderRadius: "5px"
              }}
            >
              Remove
            </button>
          </div>
        ))}

        {/* TOTAL */}
        <h3>Total: ₹{total}</h3>

      </div>

    </div>
  );
}

export default App;
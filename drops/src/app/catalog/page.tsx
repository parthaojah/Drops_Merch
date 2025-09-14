"use client";
import { useCart } from "../context/CartContext";

export default function Catalog() {
  const products = [
    {
      id: 1,
      name: "Drops Hoodie",
      price: "₹1499",
      image: "https://via.placeholder.com/200x200.png?text=Hoodie"
    },
    {
      id: 2,
      name: "Drops T-Shirt",
      price: "₹799",
      image: "https://via.placeholder.com/200x200.png?text=T-Shirt"
    },
    {
      id: 3,
      name: "Drops Cap",
      price: "₹499",
      image: "https://via.placeholder.com/200x200.png?text=Cap"
    }
  ];

  return (
    <div style={{ padding: "100px 40px" }}>
      <h1 style={{ fontSize: "40px", fontWeight: "bold", marginBottom: "20px" }}>
        Product Catalog
      </h1>
      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
        gap: "20px"
      }}>
        {products.map(product => (
          <div key={product.id} style={{
            backdropFilter: "blur(10px)",
            background: "rgba(255,255,255,0.3)",
            borderRadius: "12px",
            padding: "20px",
            textAlign: "center",
            boxShadow: "0 4px 30px rgba(0,0,0,0.1)"
          }}>
            <img src={product.image} alt={product.name} style={{ width: "100%", borderRadius: "10px" }} />
            <h3 style={{ marginTop: "10px", fontWeight: "bold", fontSize: "18px" }}>{product.name}</h3>
            <p style={{ color: "gray", margin: "10px 0" }}>{product.price}</p>
            <button style={{
              padding: "10px 20px",
              background: "blue",
              color: "white",
              border: "none",
              borderRadius: "8px",
              cursor: "pointer"
            }}>
              Add to Cart
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

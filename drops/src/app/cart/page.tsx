"use client";
import { useCart } from "../context/CartContext";

export default function Cart() {
  const { cart, removeFromCart } = useCart();

  return (
    <div style={{ padding: "100px 40px" }}>
      <h1 style={{ fontSize: "40px", fontWeight: "bold", marginBottom: "20px" }}>
        Your Cart
      </h1>
      {cart.length === 0 ? (
        <p>Your cart is empty 🛒</p>
      ) : (
        <div>
          {cart.map((item) => (
            <div key={item.id} style={{
              marginBottom: "20px",
              backdropFilter: "blur(10px)",
              background: "rgba(255,255,255,0.3)",
              borderRadius: "12px",
              padding: "20px"
            }}>
              <h3>{item.name} - {item.price}</h3>
              <button
                onClick={() => removeFromCart(item.id)}
                style={{
                  padding: "6px 12px",
                  background: "red",
                  color: "white",
                  border: "none",
                  borderRadius: "6px",
                  cursor: "pointer"
                }}>
                Remove
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

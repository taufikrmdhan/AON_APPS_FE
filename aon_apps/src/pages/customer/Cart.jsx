import React from "react";

export default function Cart({ cart, handleCheckout }) {
  const total = cart.reduce((sum, p) => sum + p.price, 0);

  return (
    <div style={{ padding: "20px" }}>
      <h2>Cart Anda</h2>
      {cart.length === 0 && <p>Cart kosong</p>}
      <ul>
        {cart.map((p, idx) => (
          <li key={idx}>
            {p.productName} - Rp {p.price}
          </li>
        ))}
      </ul>

      {cart.length > 0 && (
        <div style={{ marginTop: "10px" }}>
          <p>Total: Rp {total}</p>
          <button
            style={{
              backgroundColor: "#4f46e5",
              color: "white",
              padding: "5px 15px",
              borderRadius: "5px",
              cursor: "pointer"
            }}
            onClick={handleCheckout}
          >
            Checkout
          </button>
        </div>
      )}
    </div>
  );
}
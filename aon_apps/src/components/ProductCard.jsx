import React from "react";

export default function ProductCard({ product, addToCart }) {
  return (
    <div style={{
      border:"1px solid #ddd", borderRadius:"8px", padding:"15px",
      width:"220px", margin:"10px", boxShadow:"0 2px 8px rgba(0,0,0,0.1)"
    }}>
      <h3 style={{fontWeight:"bold"}}>{product.productName}</h3>
      <p>Price: Rp {product.price}</p>
      <p>Stock: {product.stock}</p>
      <button
        style={{
          backgroundColor:"#4f46e5", color:"white", padding:"5px 10px",
          borderRadius:"5px", cursor:"pointer", marginTop:"10px"
        }}
        onClick={() => addToCart(product)} // ini yang memanggil fungsi
      >
        Add to Cart
      </button>
    </div>
  );
}
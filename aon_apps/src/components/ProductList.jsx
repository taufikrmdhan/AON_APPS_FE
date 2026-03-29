import React, { useEffect, useState } from "react";
import { getProducts } from "../services/api";

export default function ProductList({ addToCart }) {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    getProducts().then(setProducts);
  }, []);

  return (
    <div>
      <h2>Daftar Produk</h2>
      <ul>
        {products.map(p => (
          <li key={p.productId}>
            {p.productName} - Rp {p.price} - Stock: {p.stock}{" "}
            <button onClick={() => addToCart(p)}>Add to Cart</button>
          </li>
        ))}
      </ul>
    </div>
  );
}
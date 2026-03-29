import React, { useEffect, useState } from "react";
import { getProducts } from "../../services/api";
import ProductCard from "../../components/ProductCard.jsx";

export default function Dashboard({ addToCart }) {
  const [products, setProducts] = useState([]);
  

  useEffect(() => {
    getProducts().then(setProducts);
  }, []);
  

  return (
    <div style={{ padding: "20px" }}>
      <h2>Produk Tersedia</h2>
      {products.length === 0 ? <p>Loading...</p> : (
        <div style={{ display: "flex", flexWrap: "wrap" }}>
          {products.map(product => (
            console.log("Rendering product:", product), // Debug log untuk memastikan data produk diterima
            <ProductCard
              key={product.productId}
              product={product}
              addToCart={addToCart} // pastikan props diteruskan
            />
          ))}
        </div>
      )}
    </div>
  );
}
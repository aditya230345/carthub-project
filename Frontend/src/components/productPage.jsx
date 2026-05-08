import { useEffect, useState } from "react";
import ProductCard from "./Cards";


function ProductDisplay() {
  const [products, setProducts] = useState([]);

  useEffect(() => {

    fetch('http://localhost:8000/api/products')
      .then(res => res.json())
      .then(({ data }) => setProducts(data))
      .catch(err => console.error("Database fetch error:", err));
  }, []);

  return (
    <div className="store-container">
      <h1>Our Collection</h1>
      <div className="product-grid">
        
        {products.map((item) => (
          <ProductCard  key={item._id} product={item} />
        ))}
      </div>
    </div>
  );
}

export default ProductDisplay;
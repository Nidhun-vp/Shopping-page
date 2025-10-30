import React, { useState, useEffect } from "react";
import "./Home.css";
import { getAllProducts } from "../../ApiService/api";
import { Link } from "react-router-dom";

function Home() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    const fetchProducts = async () => {
      const data = await getAllProducts();
      setProducts(data);
    };
    fetchProducts();
  }, []);

  return (
    <div className="product-grid">
      {products.length === 0 ? (
        <p>Loading products...</p>
      ) : (
        products.map((product, index) => (
          <div
            className="product"
            key={index}
            style={
              product.id
                ? {}
                : {
                    border: "2px solid gold",
                    backgroundColor: "#fff7df",
                    borderRadius: "10px",
                  }
            }
          >
            <img
              src={product.image || "https://via.placeholder.com/150"}
              alt={product.title}
            />
            <h2>{product.title}</h2>
            <p>
              <span className="price">${product.price}</span>
            </p>
            {product.id ? (
              <Link to={`/product/${product.id}`}>
                <button>Product Details</button>
              </Link>
            ) : (
              <button disabled>Custom Product (No Details)</button>
            )}
          </div>
        ))
      )}
    </div>
  );
}

export default Home;

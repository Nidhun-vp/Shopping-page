import React, { useState } from "react";
import "./AddProduct.css";

function AddProduct() {
  const [product, setProduct] = useState({
    title: "",
    price: "",
    description: "",
    image: "",
    category: "",
  });

  const handleChange = (e) => {
    setProduct({ ...product, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const newProduct = {
      id: Date.now(),
      title: product.title,
      price: product.price,
      description: product.description,
      image: product.image,
      category: product.category,
      isCustom: true, //  identify local products
    };

    // Save to localStorage
    const existingProducts =
      JSON.parse(localStorage.getItem("customProducts")) || [];
    existingProducts.push(newProduct);
    localStorage.setItem("customProducts", JSON.stringify(existingProducts));

    alert("Product added successfully!");
    setProduct({ title: "", price: "", description: "", image: "", category: "" });
  };

  return (
    <div className="add-product-container">
      <h2>Add New Product</h2>
      <form onSubmit={handleSubmit} className="add-product-form">
        <input
          type="text"
          name="title"
          placeholder="Enter Product Title"
          value={product.title}
          onChange={handleChange}
          required
        />
        <input
          type="number"
          name="price"
          placeholder="Enter Price"
          value={product.price}
          onChange={handleChange}
          required
        />
        <textarea
          name="description"
          placeholder="Enter Description"
          value={product.description}
          onChange={handleChange}
          required
        />
        <input
          type="text"
          name="image"
          placeholder="Enter Image URL"
          value={product.image}
          onChange={handleChange}
          required
        />
        <input
          type="text"
          name="category"
          placeholder="Enter Category"
          value={product.category}
          onChange={handleChange}
          required
        />

        <button type="submit">Add Product</button>
        
      </form>
    </div>
  );
}

export default AddProduct;

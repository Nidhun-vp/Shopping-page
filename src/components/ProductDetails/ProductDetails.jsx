import React, { useEffect, useState } from "react";
import { getProductId, updateProduct, deleteProduct } from "../../ApiService/api";
import { Link, useParams, useNavigate } from "react-router-dom";
import "./ProductDetails.css";

function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [productDetails, setProductDetails] = useState({});

  useEffect(() => {
    const fetchProductDetails = async () => {
      try {
        // Try to get product from API
        const data = await getProductId(id);
        if (data && Object.keys(data).length > 0) {
          setProductDetails(data);
        } else {
          // If not found, check localStorage
          const localProducts = JSON.parse(localStorage.getItem("customProducts")) || [];
          const localProduct = localProducts.find((p) => p.id === parseInt(id));
          if (localProduct) setProductDetails(localProduct);
        }
      } catch (error) {
        console.error("Error fetching product:", error);

        // fallback to local storage if API fails
        const localProducts = JSON.parse(localStorage.getItem("customProducts")) || [];
        const localProduct = localProducts.find((p) => p.id === parseInt(id));
        if (localProduct) setProductDetails(localProduct);
      }
    };

    fetchProductDetails();
  }, [id]);

  const handleBuyNow = () => {
    window.confirm("The product is out of stock!");
  };

  const handleEdit = async () => {
    const newTitle = prompt("Enter new product title:", productDetails.title);
    const newPrice = prompt("Enter new price:", productDetails.price);
    const newDescription = prompt("Enter new description:", productDetails.description);
    const newImage = prompt("Enter new image URL:", productDetails.image);
    const newCategory = prompt("Enter new category:", productDetails.category);

    if (!newTitle || !newPrice || !newDescription) {
      alert("❗All fields are required!");
      return;
    }

    const updatedData = {
      ...productDetails,
      title: newTitle,
      price: newPrice,
      description: newDescription,
      image: newImage,
      category: newCategory,
    };

    try {
      // If product is local (id > 1000), update localStorage
      if (parseInt(id) > 1000) {
        const localProducts = JSON.parse(localStorage.getItem("customProducts")) || [];
        const updatedProducts = localProducts.map((p) =>
          p.id === parseInt(id) ? updatedData : p
        );
        localStorage.setItem("customProducts", JSON.stringify(updatedProducts));
        setProductDetails(updatedData);
        alert("Product updated locally!");
      } else {
        // Otherwise update API
        await updateProduct(id, updatedData);
        alert(" Product updated successfully!");
        setProductDetails(updatedData);
      }
    } catch (error) {
      console.error("Error updating product:", error);
      alert(" Failed to update product.");
    }
  };

  const handleDelete = async () => {
    const confirmDelete = window.confirm("Are you sure you want to delete this product?");
    if (confirmDelete) {
      try {
        // Delete from localStorage if custom
        if (parseInt(id) > 1000) {
          const localProducts = JSON.parse(localStorage.getItem("customProducts")) || [];
          const updatedProducts = localProducts.filter((p) => p.id !== parseInt(id));
          localStorage.setItem("customProducts", JSON.stringify(updatedProducts));
          alert(" Product deleted locally!");
          navigate("/");
        } else {
          await deleteProduct(id);
          alert("Product deleted successfully!");
          navigate("/");
        }
      } catch (error) {
        console.error("Error deleting product:", error);
        alert("Failed to delete product.");
      }
    }
  };

  return (
    <div className="product-details-container">
      {productDetails.image ? (
        <img src={productDetails.image} alt="product" className="product-image" />
      ) : (
        <p>Loading image...</p>
      )}

      <div className="product-info">
        <h2 className="product-title">{productDetails.title}</h2>
        <p className="product-description">{productDetails.description}</p>
        <p className="product-price">${productDetails.price}</p>

        <button className="buy-now-button" onClick={handleBuyNow}>
          Buy Now
        </button>

        <button className="edit-button" onClick={handleEdit}>
          Edit
        </button>

        <button className="delete-button" onClick={handleDelete}>
          Delete
        </button>

        <Link to="/">
          <button className="go-back-home-button">Go back home</button>
        </Link>
      </div>
    </div>
  );
}

export default ProductDetails;

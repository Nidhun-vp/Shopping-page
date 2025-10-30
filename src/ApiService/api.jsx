import axios from "axios";
const BASE_URL = "https://fakestoreapi.com";

//  Fetch all products (FakeStore + Local custom)
export const getAllProducts = async () => {
  const response = await axios.get(`${BASE_URL}/products`);
  const apiProducts = response.data;
  const localProducts = JSON.parse(localStorage.getItem("customProducts")) || [];

  // Local items will appear first (optional)
  return [...localProducts, ...apiProducts];
};

//  Get product by ID
export const getProductId = async (id) => {
  const response = await axios.get(`${BASE_URL}/products/${id}`);
  return response.data;
};

// Get product image (if needed)
export const getProductImage = async (id) => {
  const response = await axios.get(`${BASE_URL}/products/${id}/image`);
  return response.data;
};

// Add new product to FakeStore (works for testing, not permanent)
export const addNewProduct = async (product) => {
  const response = await axios.post(`${BASE_URL}/products`, product);
  return response.data;
};

//  Save locally (temporary custom product)
export const saveProductToLocal = (product) => {
  const existing = JSON.parse(localStorage.getItem("customProducts")) || [];
  existing.push(product);
  localStorage.setItem("customProducts", JSON.stringify(existing));
};

//  Update existing product (FakeStore test)
export const updateProduct = async (id, product) => {
  const response = await axios.put(`${BASE_URL}/products/${id}`, product);
  return response.data;
};

//  Delete product (FakeStore test)
export const deleteProduct = async (id) => {
  const response = await axios.delete(`${BASE_URL}/products/${id}`);
  return response.data;
};



import api from "./api";

export const getProducts = async () => {
  const response = await api.get("/products");

  return response.data;
};

export const getProductById = async (id) => {
  const response = await api.get(`/products/${id}`);
  return response.data;
};

export const updateProductStock = async (id, stock) => {
  const response = await api.patch(`/products/${id}`, {
    stock: stock,
  });

  return response.data;
};

export const createProduct = async (productData) => {
  const response = await api.post("/products", productData);

  return response.data;
};

export const uploadProductImage = async (imageFile) => {
  const formData = new FormData();

  formData.append("image", imageFile);

  const response = await api.post(
    "http://localhost:5001/upload",
    formData
  );

  return response.data.image;
};

export const updateProduct = async (id, productData) => {
  const response = await api.patch(`/products/${id}`,productData);

  return response.data;
};

export const deleteProduct = async (id) => {
  const response = await api.delete(`/products/${id}`);
  return response.data;
};
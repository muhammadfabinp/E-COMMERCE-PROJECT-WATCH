import api from "./api";


export const getCart = async () => {
  const response = await api.get("/cart");
  return response.data;
};

export const addToCart = async (cartItem) => {
  const response = await api.post("/cart", cartItem);
  return response.data;
};

export const removeFromCart = async (id) => {
  const response = await api.delete(`/cart/${id}`);
  return response.data;
};

export const updateCartQuantity = async (id, quantity) => {
  const response = await api.patch(`/cart/${id}`, {
    quantity: quantity,
  });

  return response.data;
};
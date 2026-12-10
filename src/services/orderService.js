import api from "./api";

export const createOrder = async (orderData) => {
  const response = await api.post("/orders", orderData);
  return response.data;
};
export const getOrders = async () => {
  const response = await api.get("/orders");
  return response.data;
};

export const updateOrder = async (id, orderData) => {
  const response = await api.patch(`/orders/${id}`, orderData);
  return response.data;
};
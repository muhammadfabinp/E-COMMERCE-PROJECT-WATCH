
import api from "./api";

export const getUsers = async () => {
  const response = await api.get("/users");
  return response.data;
};

export const registerUser = async (userData) => {
  const response = await api.post("/users", userData);
  return response.data;
};

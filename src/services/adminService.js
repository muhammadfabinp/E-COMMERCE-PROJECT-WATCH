
import api from "./api";

export const loginAdmin = async (email, password) => {
  const response = await api.get(
    `/admins?email=${encodeURIComponent(email)}`
  );

  const admin = response.data[0];

 if (!admin) {
  return null;
}

if (admin.password !== password) {
  throw new Error("Invalid email or password");
}

  return {
    id: admin.id,
    email: admin.email,
  };
};

import api from "./api";
export const userLogin = async (data) => {
  const response = await api.post("/grocery/login", data);
  return response.data;
};
export const userRegister = async (data) => {
  const response = await api.post("/grocery/register", data);
  return response.data;
};
export const getCart = async () => {
  const response = await api.get("/grocery/cart");
  return response.data;
};
export const addCart = async (id, quantity) => {
  const response = await api.post(
    `/grocery/cart?idVariant=${id}&quantity=${quantity}`,
  );
  return response.data;
};
export const deleteCart = async (id) => {
  const response = await api.delete(`/grocery/cart/${id}`);
  return response.data;
};
export const getProfile = async () => {
  const response = await api.get("/grocery/profile");
  return response.data;
};
export const getOrder = async () => {
  const response = await api.get("/grocery/order");
  return response.data;
};
export const setQuantity = async (id, quantity) => {
  const response = await api.put(`/grocery/cart?id=${id}&quantity=${quantity}`);
  return response.data;
};
export const checkout = async (data) => {
  const response = await api.post("/grocery/checkout/preview", data);
  return response.data;
};

export const buyProducts = async (body) => {
  const response = await api.post("/pay/momo/create", body);
  return response.data;
};
export const updateUser = async (data) => {
  const response = await api.post("/grocery/user", data);
  return response.data;
};

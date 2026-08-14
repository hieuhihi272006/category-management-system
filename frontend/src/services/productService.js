import api from "./api";

export const getBanner = async () => {
  const response = await api.get("/grocery/banners");
  return response.data;
};

export const getProducts = async () => {
  const response = await api.get("/grocery/products");
  return response.data;
};

export const searchProductByName = async (name) => {
  const response = await api.get(`/grocery/products?name=${name}`);
  return response.data;
};
export const searchProductByOptions = async (query) => {
  const response = await api.get(`/grocery/products?${query.toString()}`);
  return response.data;
};
export const detailProduct = async (id) => {
  const response = await api.get(`/grocery/product/${id}`);
  return response.data;
};

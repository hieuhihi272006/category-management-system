import api from "./api";

export const searchProduct = async (keyword) => {
  const response = await api.get("/admin/products", {
    params: {
      keyword,
    },
  });
  return response.data;
};
export const changeStatus = async (status, id) => {
  const response = await api.put(`/admin/status?status=${status}&id=${id}`);
  return response.data;
};
export const loadOptions = async () => {
  const response = await api.get("/admin/options");
  return response.data;
};
export const searchByCode = async (code) => {
  const response = await api.get(`/admin/code?code=${code}`);
  return response.data;
};
export const createSupplier = async (data) => {
  const response = await api.post("/admin/supplier", data);
  return response.data;
};
export const createColor = async (data) => {
  const response = await api.post(`/admin/color?colorName=${data}`);
  return response.data;
};

export const createSize = async (data) => {
  const response = await api.post(`/admin/size?sizeName=${data}`);
  return response.data;
};
export const addProduct = async (data) => {
  const response = await api.post("/admin/product/import", data);
  return response.data;
};
export const getImport = async (startDate, endDate) => {
  const response = await api.get(
    `/admin/imports/history?startDate=${startDate}&endDate=${endDate}`,
  );
  return response.data;
};
export const loadProduct = async (id) => {
  const response = await api.get(`/admin/product/${id}`);
  return response.data;
};
export const createBrand = async (data) => {
  const response = await api.post(`/admin/brand?brandName=${data}`);
  return response.data;
};
export const editProduct = async (data) => {
  const response = await api.put("/admin/product", data);
  return response.data;
};

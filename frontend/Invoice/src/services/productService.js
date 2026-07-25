import api from "./api";

const BASE_URL = "/products/";

// Get All Products
export const getProducts = (params = {}) => {
    return api.get(BASE_URL, { params });
};

// Get Single Product
export const getProduct = (id) => {
    return api.get(`${BASE_URL}/${id}/`);
};

// Create Product
export const createProduct = (data) => {
    return api.post("/products/", data);
};

// Update Product
export const updateProduct = (id, data) => {
    return api.put(`/products/${id}/`, data);
};

// Delete Product
export const deleteProduct = (id) => {
    return api.delete(`/products/${id}/`);
};
import api from "./api";

const BASE_URL = "/customers";

// Get All Customers
export const getCustomers = (params = {}) => {
    return api.get(BASE_URL, { params });
};

// Get Single Customer
export const getCustomer = (id) => {
    return api.get(`${BASE_URL}/${id}/`);
};

// Create Customer
export const createCustomer = (data) => {
    return api.post(BASE_URL, data);
};

// Update Customer
export const updateCustomer = (id, data) => {
    return api.put(`${BASE_URL}/${id}/`, data);
};

// Delete Customer
export const deleteCustomer = (id) => {
    return api.delete(`${BASE_URL}/${id}/`);
};
import api from "./axios";

const BASE_URL = "/customers";

export const getCustomers = (params = {}) =>
    api.get(`${BASE_URL}/`, { params });

export const getCustomer = (id) =>
    api.get(`${BASE_URL}/${id}/`);

export const createCustomer = (data) =>
    api.post(`${BASE_URL}/create/`, data);

export const updateCustomer = (id, data) =>
    api.put(`${BASE_URL}/${id}/update/`, data);

export const deleteCustomer = (id) =>
    api.delete(`${BASE_URL}/${id}/delete/`);
import api from "./api";

const BASE_URL = "/invoices";

export const getInvoices = (params) =>
    api.get(BASE_URL, { params });

export const getInvoice = (id) =>
    api.get(`${BASE_URL}/${id}/`);

export const createInvoice = (data) =>
    api.post(`${BASE_URL}/create/`, data);

export const updateInvoice = (id, data) =>
    api.put(`${BASE_URL}/${id}/update/`, data);

export const deleteInvoice = (id) =>
    api.delete(`${BASE_URL}/${id}/delete/`);

export const restoreInvoice = (id) =>
    api.patch(`${BASE_URL}/${id}/restore/`);

export const downloadInvoicePDF = (id) =>
    api.get(`${BASE_URL}/${id}/pdf/`, {
        responseType: "blob",
    });
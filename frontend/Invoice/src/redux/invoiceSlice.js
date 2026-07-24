import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    invoices: [],
    selectedInvoice: null,
    loading: false,
    error: null,
};

const invoiceSlice = createSlice({
    name: "invoice",
    initialState,
    reducers: {
        setLoading(state, action) {
            state.loading = action.payload;
        },
        setInvoices(state, action) {
            state.invoices = action.payload;
        },
        setSelectedInvoice(state, action) {
            state.selectedInvoice = action.payload;
        },
        setError(state, action) {
            state.error = action.payload;
        },
    },
});

export const {
    setLoading,
    setInvoices,
    setSelectedInvoice,
    setError,
} = invoiceSlice.actions;

export default invoiceSlice.reducer;
import { configureStore } from "@reduxjs/toolkit";
import authReducer from "./authSlice";
import invoiceReducer from "./invoiceSlice";
import customerReducer from "./customerSlice";
import productReducer from "./productSlice";

export const store = configureStore({
    reducer: {
        auth: authReducer,
        invoice: invoiceReducer,
        customer: customerReducer,
        product: productReducer,
    },
});
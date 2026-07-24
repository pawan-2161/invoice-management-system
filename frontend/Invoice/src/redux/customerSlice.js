import {createSlice} from "@reduxjs/toolkit";


    const initialState={
        customers:[],
        loading:false,
        error:null,
    };
const customerSlice=createSlice({
            name:"customer",
            initialState,
            reducers:{
                setCustomers:(state,action)=>{
                    state.customers=action.payload;
                },
                setLoading:(state,action)=>{
                    state.loading=action.payload;
                },
                setError:(state,action)=>{
                    state.error=action.payload;
                }
            }
        });


        export const {
        setCustomers,
        setLoading,
        setError
        }=customerSlice.actions;

export default customerSlice.reducer;
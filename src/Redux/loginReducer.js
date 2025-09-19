import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    isLogin:false,
}

export const LogInSliceReducer = createSlice({
    initialState,
    name:"LogInSliceReducer",
    reducers:{
        removeLogInFn:(state, action)=>{
            state.isLogin=true;
        },

        setLogInFn:(state)=>{
            state.isLogin=false;
        }
    }
})

export const {showLogInFn, removeLogInFn, setLogInFn} = LogInSliceReducer.actions;
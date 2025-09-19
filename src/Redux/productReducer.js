import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    groceryArr:[],
    womenArr:[],
    jewelleryArr:[],
    menArr:[],
    perfumesArr:[],
    shoesArr:[],
    smartphonesArr:[],
    watchesArr:[],
}


export const ProductSliceReducer = createSlice({
    initialState,
    name:"ProductSliceReducer",
    reducers:{
        
        setGroceryFn:(state, action)=>{
            state.groceryArr=action.payload;
        },

        setWomenFn:(state, action)=>{
            state.womenArr=action.payload;
        },

        setJewelleryFn:(state, action)=>{
            state.jewelleryArr=action.payload;
        },

        setMenFn:(state, action)=>{
            state.menArr=action.payload;
        },

        setPerfumesFn:(state, action)=>{
            state.perfumesArr=action.payload;
        },

        setShoesFn:(state, action)=>{
            state.shoesArr=action.payload;
        },

        setSmartphonesFn:(state, action)=>{
            state.smartphonesArr=action.payload;
        },

        setWatchesFn:(state, action)=>{
            state.watchesArr=action.payload;
        },
    }
})

export const {setGroceryFn, setWomenFn, setJewelleryFn, setMenFn, setPerfumesFn, setShoesFn, setSmartphonesFn, setWatchesFn} = ProductSliceReducer.actions;
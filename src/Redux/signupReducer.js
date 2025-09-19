import { createSlice } from "@reduxjs/toolkit";


const getInitialUsers = ()=>{

    const initialUsers = JSON.parse(window.localStorage.getItem("SignedUpUsers"));
    return initialUsers ? initialUsers : [];
}

const initialState = {
    users:getInitialUsers(),
}

export const SignUpSliceReducer = createSlice({
    initialState,
    name:"SignupSliceReducer",
    reducers:{

        removeSignupFn:(state, action)=>{

            const newUser = {
                username:action.payload.username,
                email:action.payload.email,
                password:action.payload.password,
            }

            state.users.push(newUser);
            window.localStorage.setItem("SignedUpUsers", JSON.stringify(state.users));
        },

    }
})

export const {removeSignupFn} = SignUpSliceReducer.actions;
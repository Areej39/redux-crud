import { configureStore } from "@reduxjs/toolkit";
import UserReducer from "../redux/UserReducer"

const store = configureStore({
    reducer: {
        users: UserReducer,
    },
   
});

console.log(store.getState());
export default store;


import { configureStore } from "@reduxjs/toolkit";
import userReducer from "../features/userSlice";
import restaurantReducer from "../features/restaurantSlice";
import menuReducer from "../features/menuSlice";
import cartReducer from "../features/cartSlice";
import orderReducer from "../features/orderSlice";

const store = configureStore({
  reducer: {
    user: userReducer,
    restaurants: restaurantReducer,
    menu: menuReducer,
    cart: cartReducer,
    orders: orderReducer
  }
});

export default store;

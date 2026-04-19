import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import api from "../api/axios";

const initialState = {
  loading: false,
  cart: null,
  error: null
};

export const fetchCart = createAsyncThunk("cart/fetch", async (_, thunkAPI) => {
  try {
    const { data } = await api.get("/cart/get-cart");
    return data.cart;
  } catch (error) {
    return thunkAPI.rejectWithValue(error.response?.data?.message || error.message);
  }
});

export const addCartItem = createAsyncThunk("cart/add", async (payload, thunkAPI) => {
  try {
    const { data } = await api.post("/cart/add-to-cart", payload);
    return data.cart;
  } catch (error) {
    return thunkAPI.rejectWithValue(error.response?.data?.message || error.message);
  }
});

export const updateCartItem = createAsyncThunk("cart/update", async (payload, thunkAPI) => {
  try {
    const { data } = await api.post("/cart/update-cart-item", payload);
    return data.cart;
  } catch (error) {
    return thunkAPI.rejectWithValue(error.response?.data?.message || error.message);
  }
});

export const deleteCartItem = createAsyncThunk("cart/delete", async (foodItemId, thunkAPI) => {
  try {
    const { data } = await api.delete("/cart/delete-cart-item", { data: { foodItemId } });
    return data.cart;
  } catch (error) {
    return thunkAPI.rejectWithValue(error.response?.data?.message || error.message);
  }
});

export const clearCart = createAsyncThunk("cart/clear", async (_, thunkAPI) => {
  try {
    const { data } = await api.delete("/cart/clear-cart");
    return data.cart;
  } catch (error) {
    return thunkAPI.rejectWithValue(error.response?.data?.message || error.message);
  }
});

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchCart.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchCart.fulfilled, (state, action) => {
        state.loading = false;
        state.cart = action.payload;
      })
      .addCase(fetchCart.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(addCartItem.fulfilled, (state, action) => {
        state.cart = action.payload;
      })
      .addCase(addCartItem.rejected, (state, action) => {
        state.error = action.payload;
      })
      .addCase(updateCartItem.fulfilled, (state, action) => {
        state.cart = action.payload;
      })
      .addCase(updateCartItem.rejected, (state, action) => {
        state.error = action.payload;
      })
      .addCase(deleteCartItem.fulfilled, (state, action) => {
        state.cart = action.payload;
      })
      .addCase(deleteCartItem.rejected, (state, action) => {
        state.error = action.payload;
      })
      .addCase(clearCart.fulfilled, (state, action) => {
        state.cart = action.payload;
      })
      .addCase(clearCart.rejected, (state, action) => {
        state.error = action.payload;
      });
  }
});

export default cartSlice.reducer;

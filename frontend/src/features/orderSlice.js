import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import api from "../api/axios";

const initialState = {
  loading: false,
  orders: [],
  order: null,
  paymentUrl: "",
  stripeApiKey: "",
  error: null,
  message: null
};

export const createPaymentSession = createAsyncThunk(
  "orders/createPaymentSession",
  async (_, thunkAPI) => {
    try {
      const { data } = await api.post("/payment/process");
      return data;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.response?.data?.message || error.message);
    }
  }
);

export const getStripeKey = createAsyncThunk("orders/getStripeKey", async (_, thunkAPI) => {
  try {
    const { data } = await api.get("/payment/stripeapi");
    return data.stripeApiKey;
  } catch (error) {
    return thunkAPI.rejectWithValue(error.response?.data?.message || error.message);
  }
});

export const createOrder = createAsyncThunk("orders/create", async (payload, thunkAPI) => {
  try {
    const { data } = await api.post("/orders/new", payload);
    return data.order;
  } catch (error) {
    return thunkAPI.rejectWithValue(error.response?.data?.message || error.message);
  }
});

export const fetchMyOrders = createAsyncThunk("orders/fetchMy", async (_, thunkAPI) => {
  try {
    const { data } = await api.get("/orders/me/myOrders");
    return data.orders;
  } catch (error) {
    return thunkAPI.rejectWithValue(error.response?.data?.message || error.message);
  }
});

export const fetchOrderDetails = createAsyncThunk(
  "orders/fetchOne",
  async (id, thunkAPI) => {
    try {
      const { data } = await api.get(`/orders/${id}`);
      return data.order;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.response?.data?.message || error.message);
    }
  }
);

const orderSlice = createSlice({
  name: "orders",
  initialState,
  reducers: {
    clearOrderMessage: (state) => {
      state.message = null;
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(createPaymentSession.fulfilled, (state, action) => {
        state.paymentUrl = action.payload.url;
      })
      .addCase(createPaymentSession.rejected, (state, action) => {
        state.error = action.payload;
      })
      .addCase(getStripeKey.fulfilled, (state, action) => {
        state.stripeApiKey = action.payload;
      })
      .addCase(createOrder.pending, (state) => {
        state.loading = true;
      })
      .addCase(createOrder.fulfilled, (state, action) => {
        state.loading = false;
        state.order = action.payload;
        state.message = "Order placed successfully";
      })
      .addCase(createOrder.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(fetchMyOrders.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchMyOrders.fulfilled, (state, action) => {
        state.loading = false;
        state.orders = action.payload;
      })
      .addCase(fetchMyOrders.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(fetchOrderDetails.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchOrderDetails.fulfilled, (state, action) => {
        state.loading = false;
        state.order = action.payload;
      })
      .addCase(fetchOrderDetails.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  }
});

export const { clearOrderMessage } = orderSlice.actions;
export default orderSlice.reducer;

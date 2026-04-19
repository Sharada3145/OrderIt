import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import api from "../api/axios";

const initialState = {
  loading: false,
  restaurants: [],
  restaurant: null,
  count: 0,
  error: null
};

export const fetchRestaurants = createAsyncThunk(
  "restaurants/fetchAll",
  async ({ keyword = "", isVeg = "", sort = "", page = 1 } = {}, thunkAPI) => {
    try {
      const params = new URLSearchParams();
      if (keyword) params.append("keyword", keyword);
      if (isVeg !== "") params.append("isVeg", isVeg);
      if (sort) params.append("sort", sort);
      params.append("page", page);
      const { data } = await api.get(`/restaurants?${params.toString()}`);
      return data;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.response?.data?.message || error.message);
    }
  }
);

export const fetchRestaurantDetails = createAsyncThunk(
  "restaurants/fetchOne",
  async (storeId, thunkAPI) => {
    try {
      const { data } = await api.get(`/restaurants/${storeId}`);
      return data.restaurant;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.response?.data?.message || error.message);
    }
  }
);

const restaurantSlice = createSlice({
  name: "restaurants",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchRestaurants.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchRestaurants.fulfilled, (state, action) => {
        state.loading = false;
        state.restaurants = action.payload.restaurants;
        state.count = action.payload.restaurantsCount;
      })
      .addCase(fetchRestaurants.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(fetchRestaurantDetails.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchRestaurantDetails.fulfilled, (state, action) => {
        state.loading = false;
        state.restaurant = action.payload;
      })
      .addCase(fetchRestaurantDetails.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  }
});

export default restaurantSlice.reducer;

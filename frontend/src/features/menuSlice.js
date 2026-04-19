import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import api from "../api/axios";

const initialState = {
  loading: false,
  menu: null,
  error: null
};

export const fetchMenuByStore = createAsyncThunk(
  "menu/fetchByStore",
  async (storeId, thunkAPI) => {
    try {
      const { data } = await api.get(`/menus/${storeId}/menus`);
      return data.menu;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.response?.data?.message || error.message);
    }
  }
);

const menuSlice = createSlice({
  name: "menu",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchMenuByStore.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchMenuByStore.fulfilled, (state, action) => {
        state.loading = false;
        state.menu = action.payload;
      })
      .addCase(fetchMenuByStore.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  }
});

export default menuSlice.reducer;

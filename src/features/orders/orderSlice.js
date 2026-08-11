import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

// Async thunk for placing order
export const placeOrder = createAsyncThunk(
  "orders/placeOrder",
  async ({ userId, totalAmount, items }, { rejectWithValue }) => {
    try {
      const res = await fetch("http://localhost:8080/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userId, totalAmount, items }),
      });
      if (!res.ok) throw new Error("Failed to place order");
      return await res.json();
    } catch (err) {
      return rejectWithValue(err.message);
    }
  }
);

const orderSlice = createSlice({
  name: "orders",
  initialState: { orders: [], loading: false, error: null },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(placeOrder.pending, (state) => { state.loading = true; })
      .addCase(placeOrder.fulfilled, (state, action) => {
        state.loading = false;
        state.orders.unshift(action.payload);
      })
      .addCase(placeOrder.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export default orderSlice.reducer;
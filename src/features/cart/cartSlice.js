import { createSlice } from "@reduxjs/toolkit";

// Load cart from localStorage if available
let savedCart;
try {
  savedCart = JSON.parse(localStorage.getItem("cart"));
} catch {
  savedCart = null;
}

const initialState = savedCart || {
  cartItems: [],
  totalQuantity: 0,
};

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    addToCart: (state, action) => {
      const item = action.payload;
      const existingItem = state.cartItems.find((i) => i.id === item.id);

      if (existingItem) {
        existingItem.quantity += item.quantity;
      } else {
        state.cartItems.push(item);
      }

      // Recalculate total quantity
      state.totalQuantity = state.cartItems.reduce(
        (total, item) => total + item.quantity,
        0
      );

      // Persist cart in localStorage
      localStorage.setItem("cart", JSON.stringify(state));
    },

    removeFromCart: (state, action) => {
      state.cartItems = state.cartItems.filter(
        (item) => item.id !== action.payload
      );

      // Recalculate total quantity
      state.totalQuantity = state.cartItems.reduce(
        (total, item) => total + item.quantity,
        0
      );

      // Persist cart
      localStorage.setItem("cart", JSON.stringify(state));
    },

    updateCartQuantity: (state, action) => {
      const { id, quantity } = action.payload;
      const item = state.cartItems.find((i) => i.id === id);

      if (item) {
        item.quantity = Math.max(1, quantity); // Minimum 1
      }

      // Recalculate total quantity
      state.totalQuantity = state.cartItems.reduce(
        (total, item) => total + item.quantity,
        0
      );

      // Persist cart
      localStorage.setItem("cart", JSON.stringify(state));
    },

    clearCart: (state) => {
      state.cartItems = [];
      state.totalQuantity = 0;

      // Remove cart from localStorage
      localStorage.removeItem("cart");
    },
  },
});

// Export actions
export const { addToCart, removeFromCart, updateCartQuantity, clearCart } =
  cartSlice.actions;

// Export reducer
export default cartSlice.reducer;

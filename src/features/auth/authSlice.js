import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

// ✅ Load user from localStorage
const savedUser = localStorage.getItem("user");

// ✅ LOGIN
export const loginUser = createAsyncThunk(
  "auth/loginUser",
  async (loginData, { rejectWithValue }) => {
    try {
      const res = await fetch("http://localhost:8080/api/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(loginData),
      });

      if (!res.ok) throw new Error("Login failed");

      const data = await res.json();

      if (data.error) throw new Error(data.error);

      return data;
    } catch (err) {
      return rejectWithValue(err.message);
    }
  }
);

const authSlice = createSlice({
  name: "auth",
  initialState: {
    user: savedUser ? JSON.parse(savedUser) : null,
    loading: false,
    error: null,
  },

  reducers: {
    // ✅ FINAL LOGOUT (WORKING)
    logout: (state) => {
      state.user = null;
      state.error = null;
      localStorage.removeItem("user");
    },

    clearAuthError: (state) => {
      state.error = null;
    },
  },

  extraReducers: (builder) => {
    builder
      .addCase(loginUser.pending, (state) => {
        state.loading = true;
        state.error = null;
      })

      .addCase(loginUser.fulfilled, (state, action) => {
        state.loading = false;

        state.user = {
          id: action.payload.id,
          email: action.payload.email,
          token: action.payload.token,
        };

        localStorage.setItem("user", JSON.stringify(state.user));
      })

      .addCase(loginUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const { logout, clearAuthError } = authSlice.actions;
export default authSlice.reducer;
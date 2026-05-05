import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

const baseurl = "http://localhost:8080/api";

// REGISTER
export const registeredUser = createAsyncThunk(
  "auth/register",
  async (userdata, thunkApi) => {
    try {
      const res = await fetch(`${baseurl}/register`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(userdata),
      });

      const data = await res.json();

      if (!res.ok) {
        return thunkApi.rejectWithValue(data.message);
      }

      return data;
    } catch (err) {
      return thunkApi.rejectWithValue(err.message);
    }
  },
);

export const loginuser = createAsyncThunk(
  "auth/login",
  async (userdata, thunkApi) => {
    try {
      const res = await fetch("http://localhost:8080/api/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(userdata),
      });

      const data = await res.json();

      console.log("LOGIN RESPONSE:", data); // 🔥 ADD THIS

      if (!res.ok) {
        return thunkApi.rejectWithValue(data.token);
      }

      // 🔥 STORE TOKEN
      // 🔥 HANDLE ALL CASES
      const token = data.token || data?.data?.token;

      if (!token) {
        console.error("❌ TOKEN NOT FOUND:", data);
        return thunkApi.rejectWithValue("Token missing");
      }

      // ✅ STORE TOKEN
      localStorage.setItem("token", token);

      console.log("✅ TOKEN SAVED =", token);

      return data;
    } catch (err) {
      return thunkApi.rejectWithValue(err.message);
    }
  },
);
// SLICE
const authslice = createSlice({
  name: "auth",
  initialState: {
    user: null,
    loading: false,
    error: null,
  },
  reducers: {
    logout: (state) => {
      state.user = null;
      localStorage.removeItem("token"); // ✅ FIXED
    },
  },
  extraReducers: (builder) => {
    builder
      // REGISTER
      .addCase(registeredUser.pending, (state) => {
        state.loading = true;
      })
      .addCase(registeredUser.fulfilled, (state, action) => {
        state.loading = false;
        state.user = action.payload;
      })
      .addCase(registeredUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // LOGIN
      .addCase(loginuser.pending, (state) => {
        state.loading = true;
      })
      .addCase(loginuser.fulfilled, (state, action) => {
        state.loading = false;
        state.user = action.payload;
      })
      .addCase(loginuser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const { logout } = authslice.actions;
export default authslice.reducer;

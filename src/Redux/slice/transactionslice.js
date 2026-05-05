import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

const baseurl = "http://localhost:8080/api";

// ✅ SAFE TOKEN + HEADER
const getAuthHeaders = () => {
  const token = localStorage.getItem("token");

  if (!token || token === "null" || token === "undefined") {
    console.error("❌ No token found");
    return {};
  }

  return {
    Authorization: `Bearer ${token}`,
    "Content-Type": "application/json",
  };
};

// =======================
// ✅ ADD TRANSACTION
// =======================
export const addTransaction = createAsyncThunk(
  "transaction/add",
  async (userdata, thunkApi) => {
    try {
      const res = await fetch(`${baseurl}/addTransaction`, {
        method: "POST",
        headers: getAuthHeaders(),
        body: JSON.stringify(userdata),
      });

      const data = await res.json();

      if (res.status === 401 || res.status === 403) {
        return thunkApi.rejectWithValue("Unauthorized");
      }

      if (!res.ok) return thunkApi.rejectWithValue(data.message);

      return data;
    } catch (error) {
      return thunkApi.rejectWithValue(error.message);
    }
  }
);

// =======================
// ✅ GET ALL TRANSACTIONS
// =======================
export const getAllTransaction = createAsyncThunk(
  "transaction/getAll",
  async (_, thunkApi) => {
    try {
      const res = await fetch(`${baseurl}/getAllTransaction`, {
        method: "GET",
        headers: getAuthHeaders(),
      });

      const data = await res.json();

      if (res.status === 401 || res.status === 403) {
        return thunkApi.rejectWithValue("Unauthorized");
      }

      if (!res.ok) return thunkApi.rejectWithValue(data.message);

      return data;
    } catch (error) {
      return thunkApi.rejectWithValue(error.message);
    }
  }
);

// =======================
// ✅ DASHBOARD
// =======================
export const getDashboard = createAsyncThunk(
  "transaction/dashboard",
  async (_, thunkApi) => {
    try {
      const res = await fetch(`${baseurl}/dashboard`, {
        method: "GET",
        headers: getAuthHeaders(),
      });

      const data = await res.json();

      if (res.status === 401 || res.status === 403) {
        return thunkApi.rejectWithValue("Unauthorized");
      }

      if (!res.ok) return thunkApi.rejectWithValue(data.message);

      return data;
    } catch (error) {
      return thunkApi.rejectWithValue(error.message);
    }
  }
);

// =======================
// ✅ INITIAL STATE
// =======================
const initialState = {
  transaction: [],
  selectedTransaction: null,
  dashboard: [],
  categories:[],
  loading: false,
  error: null,
  successMessage: null,
};

// =======================
// ✅ SLICE
// =======================
const transactionSlice = createSlice({
  name: "transaction",
  initialState,
  reducers: {
    clearError: (state) => {
      state.error = null;
    },
    clearSuccess: (state) => {
      state.successMessage = null;
    },
    clearSelected: (state) => {
      state.selectedTransaction = null;
    },
  },
  extraReducers: (builder) => {
    builder

      // ================= ADD =================
      .addCase(addTransaction.pending, (state) => {
        state.loading = true;
      })
      .addCase(addTransaction.fulfilled, (state, action) => {
        state.loading = false;
        state.transaction.push(action.payload);
        state.successMessage = "Transaction Added";
      })
      .addCase(addTransaction.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // ================= GET ALL =================
      .addCase(getAllTransaction.pending, (state) => {
        state.loading = true;
      })
      .addCase(getAllTransaction.fulfilled, (state, action) => {
        state.loading = false;
        state.transaction = action.payload;
      })
      .addCase(getAllTransaction.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // ================= DASHBOARD =================
      .addCase(getDashboard.pending, (state) => {
        state.loading = true;
      })
      .addCase(getDashboard.fulfilled, (state, action) => {
        state.loading = false;
        state.dashboard = action.payload;
        state.categories = action.payload.categories || [];
      })
      .addCase(getDashboard.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });     
  },
});

// =======================
// ✅ EXPORTS
// =======================
export const { clearError, clearSuccess, clearSelected } =
  transactionSlice.actions;

export default transactionSlice.reducer;
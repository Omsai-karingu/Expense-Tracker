import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

const baseurl = "http://localhost:8080/api";

// ✅ SAFE HEADER
const getAuthHeaders = () => {
  let token = localStorage.getItem("token");

  if (!token || token === "null" || token === "undefined") {
    return {};
  }

  return {
    Authorization: `Bearer ${token}`,
    "Content-Type": "application/json",
  };
};

// ✅ FETCH FUNCTION (NO REDIRECT HERE)
const fetchWithAuth = async (url, thunkApi) => {
  try {
    const token = localStorage.getItem("token");

    if (!token) {
      return thunkApi.rejectWithValue("No token");
    }

    const res = await fetch(url, {
      method: "GET",
      headers: getAuthHeaders(),
    });

    const text = await res.text();
    const data = text ? JSON.parse(text) : [];

    if (res.status === 401 || res.status === 403) {
      return thunkApi.rejectWithValue("Unauthorized");
    }

    if (!res.ok) {
      return thunkApi.rejectWithValue(data.message || "Error");
    }

    return data;

  } catch (error) {
    return thunkApi.rejectWithValue(error.message);
  }
};

// ✅ THUNKS
export const weeklyReport = createAsyncThunk(
  "report/weekly",
  async (_, thunkApi) => fetchWithAuth(`${baseurl}/weekly`, thunkApi)
);

export const monthlyReport = createAsyncThunk(
  "report/monthly",
  async (_, thunkApi) => fetchWithAuth(`${baseurl}/monthly`, thunkApi)
);

export const yearlyReport = createAsyncThunk(
  "report/yearly",
  async (_, thunkApi) => fetchWithAuth(`${baseurl}/yearly`, thunkApi)
);

// ✅ SLICE
const reportSlice = createSlice({
  name: "report",
  initialState: {
    weekly: [],
    monthly: [],
    yearly: [],
    loading: false,
    error: null,
  },
  reducers: {
    logout: (state) => {
      state.weekly = [];
      state.monthly = [];
      state.yearly = [];
      state.error = null;
      localStorage.removeItem("token");
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(weeklyReport.pending, (s) => { s.loading = true; })
      .addCase(weeklyReport.fulfilled, (s, a) => {
        s.loading = false;
        s.weekly = a.payload;
      })
      .addCase(weeklyReport.rejected, (s, a) => {
        s.loading = false;
        s.error = a.payload;
      })

      .addCase(monthlyReport.pending, (s) => { s.loading = true; })
      .addCase(monthlyReport.fulfilled, (s, a) => {
        s.loading = false;
        s.monthly = a.payload;
      })
      .addCase(monthlyReport.rejected, (s, a) => {
        s.loading = false;
        s.error = a.payload;
      })

      .addCase(yearlyReport.pending, (s) => { s.loading = true; })
      .addCase(yearlyReport.fulfilled, (s, a) => {
        s.loading = false;
        s.yearly = a.payload;
      })
      .addCase(yearlyReport.rejected, (s, a) => {
        s.loading = false;
        s.error = a.payload;
      });
  },
});

export const { logout } = reportSlice.actions;
export default reportSlice.reducer;
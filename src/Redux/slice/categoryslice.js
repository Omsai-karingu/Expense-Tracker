import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

const baseurl = "http://localhost:8080/api";

// ✅ FIX 1: token function
const getToken = () => localStorage.getItem("token");

// CREATE CATEGORY
export const createCategory = createAsyncThunk(
  "category/create",
  async (userdata, thunkApi) => {
    try {
      const res = await fetch(`${baseurl}/createCategory`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${getToken()}`, // ✅ FIXED
        },
        body: JSON.stringify(userdata),
      });

      const data = await res.json();
      if (!res.ok) return thunkApi.rejectWithValue(data.message);
      return data;
    } catch (error) {
      return thunkApi.rejectWithValue(error.message);
    }
  }
);

// GET ALL CATEGORY
export const getAllCategory = createAsyncThunk(
  "category/getAll",
  async (_, thunkApi) => {
    try {
      const token = getToken();

      if (!token) {
        return thunkApi.rejectWithValue("No token found");
      }

      const res = await fetch(`${baseurl}/getAllCategory`, {
        method: "GET",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await res.json();

      if (!res.ok) {
        return thunkApi.rejectWithValue(data.message || "Error");
      }

      // ✅ ALWAYS RETURN ARRAY
      return Array.isArray(data) ? data : [];

    } catch (error) {
      return thunkApi.rejectWithValue(error.message);
    }
  }
);
// const initialState = {
//   categories: [],
//   loading: false,
//   error: null,
//   successMessage: null,
// };

const categorySlice = createSlice({
  name: "category",
  initialState:{
    categories: [],
  loading: false,
  error: null,
  },
  reducers: {
    // clearError: (state) => { state.error = null; },
    // clearSuccess: (state) => { state.successMessage = null; },
  },
  extraReducers: (builder) => {
    builder

      // CREATE
      .addCase(createCategory.pending, (state) => {
        state.loading = true;
      })
      .addCase(createCategory.fulfilled, (state, action) => {
        state.loading = false;
        state.categories.push(action.payload); // ✅ FIXED
        state.successMessage = "Category Added Successfully!";
      })
      .addCase(createCategory.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // GET ALL
     .addCase(getAllCategory.pending, (state) => {
        state.loading = true;
        state.error=null;
      })
      .addCase(getAllCategory.fulfilled, (state, action) => {
        state.loading = false;

        // console.log("🔥 REDUX PAYLOAD =", action.payload);

        // ✅ ALWAYS ARRAY
        state.categories =  action.payload
        // Array.isArray(action.payload)
        //   ? 
        //   action.payload
        //   : [];
      })
      .addCase(getAllCategory.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
        state.categories=[];
      });
  },
});

export const { clearError, clearSuccess } = categorySlice.actions;
export default categorySlice.reducer;
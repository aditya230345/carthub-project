import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

export const fetchProductsAsync = createAsyncThunk(
  'products/fetchProductsAsync',
  async (_, { rejectWithValue }) => {
    try {
      const response = await fetch('http://localhost:8000/api/products'); 
      const data = await response.json();

      if (!response.ok) {
        return rejectWithValue(data.message || 'Failed to fetch products');
      }

      
      return data; 
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

const productSlice = createSlice({
  name: 'products',
  initialState: {
    items: [],
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchProductsAsync.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchProductsAsync.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload.data; 

        console.log("API Response:", action.payload);
      })
      .addCase(fetchProductsAsync.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export default productSlice.reducer;
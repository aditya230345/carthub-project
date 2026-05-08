import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

export const addToCartAsync = createAsyncThunk(
  'cart/addToCartAsync',
  async (productId, { rejectWithValue }) => {
    try {
      const response = await fetch('http://localhost:8000/api/cart/create', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ productId }), 
      });

      const data = await response.json();

      if (!response.ok) {
        return rejectWithValue(data.message || 'Something went wrong');
      }

      return data;

    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

const cartSlice = createSlice({
  name: 'cart',
  initialState: {
    items: [],
    loading: false,
    error: null,
  },
  reducers: {
    clearError: (state) => {
      state.error = null;
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(addToCartAsync.pending, (state) => {
        state.loading = true;
        state.error = null;
      })

      .addCase(addToCartAsync.fulfilled, (state, action) => {
        state.loading = false;

   if (action.payload && action.payload.data) {
    const newItem = action.payload.data;
    
    const isDuplicate = state.items.some(item => item._id === newItem._id);
    
    if (!isDuplicate) {
      state.items.push(newItem);
    }
  }
      })
      .addCase(addToCartAsync.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const { clearError } = cartSlice.actions;

export default cartSlice.reducer;
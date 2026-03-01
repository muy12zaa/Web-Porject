import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

interface Guitar {
  guitar_id: number;
  name: string;
  brand: string;
  price: number;
  description: string;
  stock_quantity: number;
  image_url: string;
}

interface GuitarState {
  guitars: Guitar[];
  status: 'idle' | 'loading' | 'succeeded' | 'failed';
  error: string | null;
}

const initialState: GuitarState = {
  guitars: [],
  status: 'idle',
  error: null
};

export const fetchGuitars = createAsyncThunk(
  'guitars/findAll',
  async () => {
    const response = await axios.get('http://localhost:3000/guitars');
    return response.data;
  }
);

export const addGuitar = createAsyncThunk(
  'guitars/addGuitar',
  async (guitar: Omit<Guitar, 'guitar_id'>) => {
    const response = await axios.post('http://localhost:3000/guitars', guitar);
    return response.data;
  }
);

export const updateGuitar = createAsyncThunk(
  'guitars/updateGuitar',
  async (guitar: Guitar) => {
    const response = await axios.put(`http://localhost:3000/guitars/${guitar.guitar_id}`, guitar);
    return response.data;
  }
);

export const deleteGuitar = createAsyncThunk(
  'guitars/deleteGuitar',
  async (id: number) => {
    await axios.delete(`http://localhost:3000/guitars/${id}`);
    return id;
  }
);

const guitarSlice = createSlice({
  name: 'guitars',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchGuitars.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(fetchGuitars.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.guitars = action.payload;
      })
      .addCase(fetchGuitars.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.error.message || null;
      })
      .addCase(addGuitar.fulfilled, (state, action) => {
        state.guitars.push(action.payload);
      })
      .addCase(updateGuitar.fulfilled, (state, action) => {
        const index = state.guitars.findIndex(guitar => guitar.guitar_id === action.payload.guitar_id);
        if (index !== -1) {
          state.guitars[index] = action.payload;
        }
      })
      .addCase(deleteGuitar.fulfilled, (state, action) => {
        state.guitars = state.guitars.filter(guitar => guitar.guitar_id !== action.payload);
      });
  },
});

export default guitarSlice.reducer;
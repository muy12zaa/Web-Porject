import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

interface User {
  user_id: number;
  username: string;
  email: string;
}

interface LoginCredentials {
  username: string;
  password: string;
}

interface UserState {
  currentUser: User | null;
  status: 'idle' | 'loading' | 'succeeded' | 'failed';
  error: string | null;
}

const savedUser = typeof window !== 'undefined' ? localStorage.getItem('currentUser') : null;
const initialState: UserState = {
  currentUser: savedUser ? JSON.parse(savedUser) as User : null,
  status: 'idle',
  error: null
};

export const login = createAsyncThunk(
  'user/login',
  async (credentials: LoginCredentials) => {
    try {
      const response = await axios.post('http://localhost:3000/users/login', credentials);
      return response.data;
    } catch (error: any) {
      if (error.response) {
        throw new Error(error.response.data.message || 'Invalid username or password');
      }
      throw error;
    }
  }
);

export const logout = createAsyncThunk(
  'user/logout',
  async () => {
    return null;
  }
);

const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    clearError: (state) => {
      state.error = null;
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(login.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(login.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.currentUser = action.payload;
        state.error = null;
        try {
          if (typeof window !== 'undefined') {
            localStorage.setItem('currentUser', JSON.stringify(action.payload));
          }
        } catch (e) {
          // ignore localStorage errors
        }
      })
      .addCase(login.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.error.message || 'Login failed';
      })
      .addCase(logout.fulfilled, (state) => {
        state.currentUser = null;
        state.status = 'idle';
        try {
          if (typeof window !== 'undefined') {
            localStorage.removeItem('currentUser');
          }
        } catch (e) {
          // ignore localStorage errors
        }
      });
  },
});

export const { clearError } = userSlice.actions;
export default userSlice.reducer;
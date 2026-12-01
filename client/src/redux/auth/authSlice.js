import { createSlice } from '@reduxjs/toolkit';
import api from '../../services/axios';
import { makeThunk } from '../makeThunk';

const savedToken = localStorage.getItem('token');

export const loginUser = makeThunk('auth/login', async (body) => {
  const { data } = await api.post('/auth/login', body);
  localStorage.setItem('token', data.token);
  return data;
});

export const registerUser = makeThunk('auth/register', async (body) => {
  const { data } = await api.post('/auth/register', body);
  localStorage.setItem('token', data.token);
  return data;
});

export const fetchMe = makeThunk('auth/me', async () => (await api.get('/auth/me')).data);

export const updateProfile = makeThunk('auth/updateProfile', async (body) => {
  const { data } = await api.put('/auth/profile', body);
  localStorage.setItem('token', data.token);
  return data;
});

const authSlice = createSlice({
  name: 'auth',
  initialState: {
    user: null,
    token: savedToken,
    loading: false,
    initialized: !savedToken,
    error: null,
  },
  reducers: {
    logout(state) {
      state.user = null;
      state.token = null;
      localStorage.removeItem('token');
    },
    clearError(state) {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchMe.fulfilled, (s, a) => {
        s.user = a.payload.user;
        s.initialized = true;
      })
      .addCase(fetchMe.rejected, (s) => {
        s.user = null;
        s.token = null;
        s.initialized = true;
        localStorage.removeItem('token');
      });

    [loginUser, registerUser, updateProfile].forEach((t) => {
      builder
        .addCase(t.pending, (s) => {
          s.loading = true;
          s.error = null;
        })
        .addCase(t.fulfilled, (s, a) => {
          s.loading = false;
          s.user = a.payload.user;
          s.token = a.payload.token;
          s.initialized = true;
        })
        .addCase(t.rejected, (s, a) => {
          s.loading = false;
          s.error = a.payload;
        });
    });
  },
});

export const { logout, clearError } = authSlice.actions;
export default authSlice.reducer;

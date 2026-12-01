import { createAsyncThunk } from '@reduxjs/toolkit';
import { getError } from '../services/axios';

export const makeThunk = (type, fn) =>
  createAsyncThunk(type, async (arg, { rejectWithValue }) => {
    try {
      return await fn(arg);
    } catch (e) {
      return rejectWithValue(getError(e));
    }
  });

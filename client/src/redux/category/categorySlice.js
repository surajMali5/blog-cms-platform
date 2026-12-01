import { createSlice } from '@reduxjs/toolkit';
import api from '../../services/axios';
import { makeThunk } from '../makeThunk';

export const fetchCategories = makeThunk('categories/fetchAll', async () => (await api.get('/categories')).data);
export const fetchCategory = makeThunk('categories/fetchOne', async (id) => (await api.get(`/categories/${id}`)).data);
export const createCategory = makeThunk('categories/create', async (body) => (await api.post('/categories', body)).data);
export const updateCategory = makeThunk('categories/update', async ({ id, body }) => (await api.put(`/categories/${id}`, body)).data);
export const deleteCategory = makeThunk('categories/delete', async (id) => (await api.delete(`/categories/${id}`)).data);

const categorySlice = createSlice({
  name: 'categories',
  initialState: { items: [], current: null, loading: false, error: null },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchCategories.pending, (s) => {
        s.loading = true;
      })
      .addCase(fetchCategories.fulfilled, (s, a) => {
        s.loading = false;
        s.items = a.payload;
      })
      .addCase(fetchCategories.rejected, (s, a) => {
        s.loading = false;
        s.error = a.payload;
      })
      .addCase(fetchCategory.fulfilled, (s, a) => {
        s.current = a.payload;
      })
      .addCase(deleteCategory.fulfilled, (s, a) => {
        s.items = s.items.filter((c) => c._id !== a.meta.arg);
      });
  },
});

export default categorySlice.reducer;

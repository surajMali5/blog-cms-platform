import { createSlice } from '@reduxjs/toolkit';
import api from '../../services/axios';
import { makeThunk } from '../makeThunk';

export const fetchPosts = makeThunk('posts/fetchAll', async (params) => (await api.get('/posts', { params })).data);
export const fetchManagePosts = makeThunk('posts/fetchManage', async (params) => (await api.get('/posts/manage/all', { params })).data);
export const fetchPost = makeThunk('posts/fetchOne', async (slug) => (await api.get(`/posts/${slug}`)).data);
export const fetchPostById = makeThunk('posts/fetchById', async (id) => (await api.get(`/posts/id/${id}`)).data);
export const fetchRelated = makeThunk('posts/fetchRelated', async (slug) => (await api.get(`/posts/${slug}/related`)).data);
export const createPost = makeThunk('posts/create', async (body) => (await api.post('/posts', body)).data);
export const updatePost = makeThunk('posts/update', async ({ id, body }) => (await api.put(`/posts/${id}`, body)).data);
export const deletePost = makeThunk('posts/delete', async (id) => (await api.delete(`/posts/${id}`)).data);
export const fetchStats = makeThunk('posts/stats', async () => (await api.get('/posts/stats/overview')).data);

const postSlice = createSlice({
  name: 'posts',
  initialState: {
    items: [],
    page: 1,
    pages: 1,
    total: 0,
    current: null,
    related: [],
    stats: null,
    loading: false,
    error: null,
  },
  reducers: {
    clearCurrent(state) {
      state.current = null;
      state.related = [];
    },
  },
  extraReducers: (builder) => {
    [fetchPosts, fetchManagePosts].forEach((t) => {
      builder.addCase(t.fulfilled, (s, a) => {
        s.loading = false;
        s.items = a.payload.posts;
        s.page = a.payload.page;
        s.pages = a.payload.pages;
        s.total = a.payload.total;
      });
    });

    [fetchPosts, fetchManagePosts, fetchPost, fetchPostById, fetchStats].forEach((t) => {
      builder
        .addCase(t.pending, (s) => {
          s.loading = true;
          s.error = null;
        })
        .addCase(t.rejected, (s, a) => {
          s.loading = false;
          s.error = a.payload;
        });
    });

    [fetchPost, fetchPostById].forEach((t) => {
      builder.addCase(t.fulfilled, (s, a) => {
        s.loading = false;
        s.current = a.payload;
      });
    });

    builder
      .addCase(fetchRelated.fulfilled, (s, a) => {
        s.related = a.payload;
      })
      .addCase(fetchStats.fulfilled, (s, a) => {
        s.loading = false;
        s.stats = a.payload;
      })
      .addCase(deletePost.fulfilled, (s, a) => {
        s.items = s.items.filter((p) => p._id !== a.meta.arg);
        s.total = Math.max(0, s.total - 1);
      });
  },
});

export const { clearCurrent } = postSlice.actions;
export default postSlice.reducer;

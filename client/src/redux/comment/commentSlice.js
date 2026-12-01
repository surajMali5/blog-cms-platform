import { createSlice } from '@reduxjs/toolkit';
import api from '../../services/axios';
import { makeThunk } from '../makeThunk';

export const fetchPostComments = makeThunk('comments/fetchByPost', async (postId) => (await api.get(`/comments/post/${postId}`)).data);
export const addComment = makeThunk('comments/add', async ({ postId, content }) => (await api.post(`/comments/post/${postId}`, { content })).data);
export const fetchAllComments = makeThunk('comments/fetchAll', async () => (await api.get('/comments')).data);
export const toggleComment = makeThunk('comments/toggle', async (id) => (await api.put(`/comments/${id}/approve`)).data);
export const deleteComment = makeThunk('comments/delete', async (id) => (await api.delete(`/comments/${id}`)).data);

const commentSlice = createSlice({
  name: 'comments',
  initialState: { postComments: [], all: [], loading: false, error: null },
  reducers: {
    clearPostComments(state) {
      state.postComments = [];
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchPostComments.fulfilled, (s, a) => {
        s.postComments = a.payload;
      })
      .addCase(addComment.fulfilled, (s, a) => {
        s.postComments.unshift(a.payload);
      })
      .addCase(fetchAllComments.pending, (s) => {
        s.loading = true;
      })
      .addCase(fetchAllComments.fulfilled, (s, a) => {
        s.loading = false;
        s.all = a.payload;
      })
      .addCase(fetchAllComments.rejected, (s, a) => {
        s.loading = false;
        s.error = a.payload;
      })
      .addCase(toggleComment.fulfilled, (s, a) => {
        const c = s.all.find((x) => x._id === a.payload._id);
        if (c) c.approved = a.payload.approved;
      })
      .addCase(deleteComment.fulfilled, (s, a) => {
        s.all = s.all.filter((c) => c._id !== a.meta.arg);
        s.postComments = s.postComments.filter((c) => c._id !== a.meta.arg);
      });
  },
});

export const { clearPostComments } = commentSlice.actions;
export default commentSlice.reducer;

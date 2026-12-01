import { configureStore } from '@reduxjs/toolkit';
import authReducer from './auth/authSlice';
import postReducer from './post/postSlice';
import categoryReducer from './category/categorySlice';
import commentReducer from './comment/commentSlice';

export const store = configureStore({
  reducer: {
    auth: authReducer,
    posts: postReducer,
    categories: categoryReducer,
    comments: commentReducer,
  },
});

export default store;

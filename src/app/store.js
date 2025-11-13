// src/app/store.js
import { configureStore } from '@reduxjs/toolkit';
import userReducer from '../features/useSlice';
import blogReducer from '../features/blogSlice';

const store = configureStore({
  reducer: {
    user: userReducer,
    blog: blogReducer,
  },
});

export default store;

// src/features/blog/blogSlice.js
import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  blogs: [],
};

const blogSlice = createSlice({
  name: 'blog',
  initialState,
  reducers: {
    setBlogss(state, action) {
      state.blogs = action.payload;
    },
    addBlog(state, action) {
      state.blogs.push(action.payload);
    },
    removeBlog(state, action) {
      state.blogs = state.blogs.filter(blog => blog.id !== action.payload);
    },
  },
});

export const { setBlogss, addBlog, removeBlog } = blogSlice.actions;
export default blogSlice.reducer;

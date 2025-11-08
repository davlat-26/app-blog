import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import api from "../../api/axios";

export const fetchPosts = createAsyncThunk("posts/fetchAll", async () => {
  const res = await api.get("/posts?_sort=id&_order=desc");
  return res.data;
});

export const createPost = createAsyncThunk("posts/create", async (post) => {
  const res = await api.post("/posts", post);
  return res.data;
});

export const likePost = createAsyncThunk("posts/like", async ({ id, likes }) => {
  const res = await api.patch(`/posts/${id}`, { likes: likes + 1 });
  return res.data;
});

const postsSlice = createSlice({
  name: "posts",
  initialState: { items: [], loading: false, error: null },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchPosts.pending, (s) => { s.loading = true; s.error = null; })
      .addCase(fetchPosts.fulfilled, (s, a) => { s.loading = false; s.items = a.payload; })
      .addCase(fetchPosts.rejected, (s, a) => { s.loading = false; s.error = a.error; })
      .addCase(createPost.fulfilled, (s, a) => { s.items.unshift(a.payload); })
      .addCase(likePost.fulfilled, (s, a) => {
        s.items = s.items.map(p => p.id === a.payload.id ? a.payload : p);
      });
  }
});

export default postsSlice.reducer;

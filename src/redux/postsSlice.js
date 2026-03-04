import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

/* Fetch posts from API */
export const getPosts = createAsyncThunk("posts/getPosts", async () => {
  const response = await fetch( "https://jsonplaceholder.typicode.com/posts");
  const data = await response.json();
  return data;
});

const postsSlice = createSlice({
  name: "posts",

  initialState: {
    list: [],
    page: 1,
    loading: true,
  },

  reducers: {
    removePost: (state, action) => {
      state.list = state.list.filter((item) => item.id !== action.payload);
    },

    changePage: (state, action) => {
      state.page = action.payload;
    },
  },

  extraReducers: (builder) => {
    builder.addCase(getPosts.fulfilled, (state, action) => {
      state.list = action.payload;
      state.loading = false;
    });
  },
});

export const { removePost, changePage } = postsSlice.actions;
export default postsSlice.reducer;
